import { getSupabaseAdmin, getISTDate } from '../_lib/syncCore.js';
import { verifyAdminRequest, encryptAdminPayload } from '../_lib/adminSecurity.js';

export const config = {
  maxDuration: 20
};

const TICKET_CHANNEL_LABELS = {
  noOfNCMCcard: 'Singara Chennai (NCMC)',
  noOfPaperQR: 'Paper QR',
  noOfONDCQR: 'ONDC QR',
  noOfRapidoQR: 'Rapido QR',
  noOfCumtaQR: 'CUMTA QR',
  noOfWhatsAppQR: 'WhatsApp QR',
  noOfUberQR: 'Uber QR',
  noOfPaytmQR: 'Paytm QR',
  noOfPhonePeQR: 'PhonePe QR',
  noOfStaticQR: 'Static QR',
  noOfMobileQR: 'Mobile QR',
  noOfSVP: 'Store Value Pass (SVP)',
  noOfRedBusQR: 'redBus QR',
  noOfJusPayQR: 'JusPay QR',
  noOfTVM: 'TVM',
  noOfSVC: 'Store Value Card',
  noOfTripcard: 'Trip Card',
  noOfGroupCard: 'Group Ticket',
  noOfTouristCard: 'Tourist Card',
  noOfEventQR: 'Event QR'
};

/**
 * Protected Admin Operations & Metrics Endpoint
 * Exposes all-time & today API request analytics, live transit pulse,
 * full ticketing channel mix, hourly peak, station velocity, parking bottlenecks,
 * crowd report moderation, and storage forecasting.
 */
export default async function handler(req, res) {
  const allowedOrigins = [
    'https://your-site.example.com',
    'http://localhost:5173',
    'http://localhost:3000'
  ];
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. Authentication check (timing-safe SHA-256 + brute-force protection)
  const auth = verifyAdminRequest(req);
  if (!auth.ok) {
    return res.status(auth.status).json({
      error: auth.error,
      requiresAuth: Boolean(auth.requiresAuth)
    });
  }

  const supabase = getSupabaseAdmin();

  // Handle admin moderation actions (deleting a spam crowd report)
  if (req.method === 'DELETE' || (req.method === 'POST' && req.body?.action === 'delete_crowd_report')) {
    const reportId = req.query?.id || req.body?.id;
    if (!reportId) {
      return res.status(400).json({ error: 'Missing crowd report id.' });
    }
    const { error: delError } = await supabase
      .from('cmrl_crowd_reports')
      .delete()
      .eq('id', reportId);

    if (delError) {
      return res.status(500).json({ error: `Failed to delete crowd report: ${delError.message}` });
    }
    return res.status(200).json({ ok: true, deletedId: reportId });
  }

  try {
    const nowIso = new Date().toISOString();
    const todayStr = getISTDate(0);
    const yesterdayStr = getISTDate(1);
    const last24hIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    // 2. Fetch operational & transit telemetry in parallel
    const [
      dailySnapshotsCountRes,
      stationSnapshotsCountRes,
      crowdReportsCountRes,
      allSyncLogsRes,
      recentSnapshotsRes,
      recentCrowdReportsRes,
      oldestStationSnapRes,
      latestStationSnapRes,
      manualLockRes
    ] = await Promise.all([
      supabase.from('cmrl_daily_snapshots').select('*', { count: 'exact', head: true }).neq('date', '1970-01-01'),
      supabase.from('cmrl_station_snapshots').select('*', { count: 'exact', head: true }),
      supabase.from('cmrl_crowd_reports').select('*', { count: 'exact', head: true }),
      supabase.from('cmrl_sync_logs').select('*').order('created_at', { ascending: false }).limit(1000),
      supabase
        .from('cmrl_daily_snapshots')
        .select('date, total_tickets, ncmc_cards, total_qr, ondc_rides, updated_slot, created_at, ticket_breakdown, hourly_data, parking_summary')
        .neq('date', '1970-01-01')
        .order('date', { ascending: false })
        .limit(14),
      supabase
        .from('cmrl_crowd_reports')
        .select('id, station_key, station_name, platform_number, crowd_level, created_at')
        .order('created_at', { ascending: false })
        .limit(30),
      supabase.from('cmrl_station_snapshots').select('ts_ist').order('ts_ist', { ascending: true }).limit(1).maybeSingle(),
      supabase.from('cmrl_station_snapshots').select('ts_ist').order('ts_ist', { ascending: false }).limit(1).maybeSingle(),
      supabase.from('cmrl_daily_snapshots').select('ticket_breakdown').eq('date', '1970-01-01').maybeSingle()
    ]);

    const dailyRowsCount = dailySnapshotsCountRes.count || 0;
    const stationRowsCount = stationSnapshotsCountRes.count || 0;
    const crowdReportsCount = crowdReportsCountRes.count || 0;
    const allSyncLogs = allSyncLogsRes.data || [];
    const recentSyncLogs = allSyncLogs.slice(0, 50);
    const totalSyncLogsCount = allSyncLogs.length;
    const rawRecentSnapshots = recentSnapshotsRes.data || [];
    const recentCrowdReports = recentCrowdReportsRes.data || [];

    // 3. Live Today vs Yesterday Transit Pulse, Ticketing Mix, Hourly Peak & Station Velocity
    const todaySnap = rawRecentSnapshots.find(r => r.date === todayStr) || rawRecentSnapshots[0] || null;
    const yesterdaySnap = rawRecentSnapshots.find(r => r.date === yesterdayStr) || rawRecentSnapshots[1] || null;

    const tb = todaySnap?.ticket_breakdown || {};
    const totalToday = todaySnap?.total_tickets || 0;

    const ticketChannels = Object.entries(TICKET_CHANNEL_LABELS)
      .map(([key, label]) => {
        const count = Number(tb[key] || 0);
        const pct = totalToday > 0 ? +((count / totalToday) * 100).toFixed(1) : 0;
        return { key, label, count, pct };
      })
      .filter(c => c.count > 0)
      .sort((a, b) => b.count - a.count);

    // Hourly Peak Summary
    const hourlyCats = todaySnap?.hourly_data?.categories || [];
    const hourlyVals = todaySnap?.hourly_data?.series?.[0]?.data || [];
    let peakHourLabel = '—';
    let peakHourCount = 0;
    let activeHoursCount = 0;
    let hourlySum = 0;
    hourlyVals.forEach((v, idx) => {
      const n = Number(v || 0);
      if (n > 0) {
        activeHoursCount++;
        hourlySum += n;
      }
      if (n > peakHourCount) {
        peakHourCount = n;
        peakHourLabel = hourlyCats[idx] || `Hour ${idx + 1}`;
      }
    });
    const avgHourlyRiders = activeHoursCount > 0 ? Math.round(hourlySum / activeHoursCount) : 0;

    // Live station velocity sorted by 15-min delta then cumulative count
    const rawDeltas = tb.station_deltas || {};
    const stationVelocity = Object.entries(rawDeltas)
      .map(([key, val]) => ({
        stationKey: key,
        stationName: val.stationName || key,
        currentCount: Number(val.currentCount || 0),
        slotDelta: Number(val.slotDelta || 0),
        ratePerMin: Number(val.ratePerMin || 0),
        hourlyRate: Number(val.hourlyRate || 0)
      }))
      .sort((a, b) => b.slotDelta - a.slotDelta || b.currentCount - a.currentCount);

    // Parking Totals + Vehicle-Class Breakdown + Crowded Lots
    const pSum = todaySnap?.parking_summary || {};
    const parkingAvail = Array.isArray(pSum.availability) ? pSum.availability : [];
    let parkingTotalCap = 0;
    let parkingOccupied = 0;
    let parkingAvailable = 0;
    let twoWCap = 0;
    let twoWOcc = 0;
    let twoWAvail = 0;
    let fourWCap = 0;
    let fourWOcc = 0;
    let fourWAvail = 0;
    let nearFullLotsCount = 0;
    let fullLotsCount = 0;

    const crowdedLots = parkingAvail
      .map(lot => {
        const tCap = Number(lot.twoWheelerCapacity || 0);
        const tOcc = Number(lot.twoWheelerOccupied || 0);
        const tAv = Number(lot.twoWheelerAvailable || 0);
        const fCap = Number(lot.threeNFourWheelerCapacity || 0);
        const fOcc = Number(lot.threeNFourWheelerOccupied || 0);
        const fAv = Number(lot.threeNFourWheelerAvailable || 0);
        const sCap = Number(lot.sixNEightWheelerCapacity || 0);
        const sOcc = Number(lot.sixNEightWheelerOccupied || 0);
        const sAv = Number(lot.sixNEightWheelerAvailable || 0);
        const h2Cap = Number(lot.hTwoWheelerCapacity || 0);
        const h2Occ = Number(lot.hTwoWheelerOccupied || 0);
        const h2Av = Number(lot.hTwoWheelerAvailable || 0);
        const h4Cap = Number(lot.hFourWheelerCapacity || 0);
        const h4Occ = Number(lot.hFourWheelerOccupied || 0);
        const h4Av = Number(lot.hFourWheelerAvailable || 0);

        const cap = tCap + fCap + sCap + h2Cap + h4Cap;
        const occ = tOcc + fOcc + sOcc + h2Occ + h4Occ;
        const avail = tAv + fAv + sAv + h2Av + h4Av;
        const pct = cap > 0 ? +((occ / cap) * 100).toFixed(1) : 0;

        parkingTotalCap += cap;
        parkingOccupied += occ;
        parkingAvailable += avail;
        twoWCap += tCap;
        twoWOcc += tOcc;
        twoWAvail += tAv;
        fourWCap += fCap;
        fourWOcc += fOcc;
        fourWAvail += fAv;

        if (cap > 0 && pct >= 90) nearFullLotsCount++;
        if (cap > 0 && avail === 0) fullLotsCount++;

        return {
          stationName: lot.stationName || lot.stationCode || 'Unknown',
          lotName: lot.parkingAreaName || lot.stationCode || 'Lot',
          cap,
          occ,
          avail,
          pct,
          twoWAvail: tAv,
          fourWAvail: fAv
        };
      })
      .filter(l => l.cap > 0)
      .sort((a, b) => b.pct - a.pct || b.occ - a.occ);

    const transitPulse = {
      todayDate: todaySnap?.date || todayStr,
      todayTotal: totalToday,
      todayNcmc: todaySnap?.ncmc_cards || 0,
      todayQr: todaySnap?.total_qr || 0,
      todayOndc: todaySnap?.ondc_rides || 0,
      todaySlot: todaySnap?.updated_slot || '—',
      todayUpdatedAt: tb._updated_at || todaySnap?.created_at || null,
      yesterdayDate: yesterdaySnap?.date || yesterdayStr,
      yesterdayTotal: yesterdaySnap?.total_tickets || 0,
      yesterdaySlot: yesterdaySnap?.updated_slot || '—',
      peakHourLabel,
      peakHourCount,
      activeHoursCount,
      avgHourlyRiders,
      parkingLotsCount: parkingAvail.length,
      parkingTotalCap,
      parkingOccupied,
      parkingAvailable,
      parkingCheckins: pSum.totalVehicles || pSum.totalTickets || 0,
      parkingVehicles: {
        twoWheeler: pSum.twoWheeler || 0,
        threeWheeler: pSum.threeWheeler || 0,
        fourWheeler: pSum.fourWheeler || 0,
        eTwoWheeler: pSum.eTwoWheeler || 0,
        eFourWheeler: pSum.eFourWheeler || 0,
        hTwoWheeler: pSum.hTwoWheeler || 0,
        hFourWheeler: pSum.hFourWheeler || 0
      },
      parkingByClass: {
        twoWCap,
        twoWOcc,
        twoWAvail,
        fourWCap,
        fourWOcc,
        fourWAvail,
        nearFullLotsCount,
        fullLotsCount
      }
    };

    // Normalize crowd report level names
    const normalizeCrowdLabel = (raw) => {
      const val = String(raw || '').toLowerCase();
      if (val === 'plenty_of_space' || val === 'space') return 'Space';
      if (val === 'normal' || val === 'moderate') return 'Normal';
      if (val === 'crowded' || val === 'busy') return 'Busy';
      if (val === 'packed' || val === 'very_crowded' || val === 'overcrowded') return 'Packed';
      return raw || 'Normal';
    };

    const crowdDistribution = { Space: 0, Normal: 0, Busy: 0, Packed: 0 };
    const normalizedCrowdReports = recentCrowdReports.map(r => {
      const label = normalizeCrowdLabel(r.crowd_level);
      if (crowdDistribution[label] !== undefined) {
        crowdDistribution[label]++;
      }
      return {
        ...r,
        crowd_level: label
      };
    });

    // Strip heavy JSON blobs before returning recentSnapshots
    const recentSnapshots = rawRecentSnapshots.map((r, idx) => {
      const prev = rawRecentSnapshots[idx + 1];
      const deltaPct = prev && prev.total_tickets > 0
        ? +(((r.total_tickets - prev.total_tickets) / prev.total_tickets) * 100).toFixed(1)
        : null;
      const ncmcPct = r.total_tickets > 0 ? +((r.ncmc_cards / r.total_tickets) * 100).toFixed(1) : 0;
      const qrPct = r.total_tickets > 0 ? +((r.total_qr / r.total_tickets) * 100).toFixed(1) : 0;

      return {
        date: r.date,
        total_tickets: r.total_tickets,
        ncmc_cards: r.ncmc_cards,
        total_qr: r.total_qr,
        ondc_rides: r.ondc_rides,
        ncmcPct,
        qrPct,
        deltaPct,
        updated_slot: r.updated_slot,
        created_at: r.created_at,
        updated_at: r.ticket_breakdown?._updated_at || r.created_at
      };
    });

    // 4. Storage Analytics & Calculations
    const avgDailyRowBytes = 38912;
    const dailyStorageBytes = dailyRowsCount * avgDailyRowBytes;
    const timeSeriesStorageBytes = stationRowsCount * 55;
    const crowdStorageBytes = crowdReportsCount * 60;
    const syncLogsStorageBytes = totalSyncLogsCount * 180;
    const totalStorageBytes = dailyStorageBytes + timeSeriesStorageBytes + crowdStorageBytes + syncLogsStorageBytes;
    const totalStorageMB = +(totalStorageBytes / (1024 * 1024)).toFixed(2);

    const freeTierLimitMB = 500;
    const storageUsagePct = +((totalStorageMB / freeTierLimitMB) * 100).toFixed(2);

    const dailyGrowthKB = Math.max(100, Math.round((avgDailyRowBytes + (72 * 51 * 55) + (72 * 180)) / 1024));
    const forecast30DaysMB = +(totalStorageMB + (dailyGrowthKB * 30) / 1024).toFixed(2);
    const forecast90DaysMB = +(totalStorageMB + (dailyGrowthKB * 90) / 1024).toFixed(2);
    const forecast365DaysMB = +(totalStorageMB + (dailyGrowthKB * 365) / 1024).toFixed(2);
    const daysUntilLimit = Math.floor(((freeTierLimitMB - totalStorageMB) * 1024) / dailyGrowthKB);

    // 5. All-Time & 24h CMRL API Request Analytics
    let successfulSyncs = 0;
    let failedSyncs = 0;
    let totalDurationMs = 0;
    let minDurationMs = Infinity;
    let maxDurationMs = 0;
    const durations = [];
    const triggerCounts = { fifteen_min: 0, manual: 0, dayclose: 0 };

    let totalApiRequests = 0;
    let totalApiSuccesses = 0;
    let totalApiFailures = 0;
    let last24hSyncs = 0;
    let last24hApiRequests = 0;
    let todaySyncs = 0;
    let todayApiRequests = 0;

    const endpointHealth = {
      allTicketCount: { ok: 0, failed: 0 },
      hourlybaseddata: { ok: 0, failed: 0 },
      stationData: { ok: 0, failed: 0 },
      PHPDTreport: { ok: 0, failed: 0 },
      parkingTicketCount: { ok: 0, failed: 0 },
      parkingStationData: { ok: 0, failed: 0 },
      parkingAvailability: { ok: 0, failed: 0 }
    };

    allSyncLogs.forEach(log => {
      if (log.status === 'success') successfulSyncs++;
      else failedSyncs++;

      if (triggerCounts[log.trigger_type] !== undefined) {
        triggerCounts[log.trigger_type]++;
      }

      const dur = log.duration_ms || 0;
      totalDurationMs += dur;
      if (dur > 0) durations.push(dur);
      if (dur > 0 && dur < minDurationMs) minDurationMs = dur;
      if (dur > maxDurationMs) maxDurationMs = dur;

      let callsInRun = 0;
      if (log.upstream_calls && typeof log.upstream_calls === 'object') {
        const entries = Object.entries(log.upstream_calls);
        callsInRun = entries.length || 7;
        entries.forEach(([ep, isOk]) => {
          if (isOk) totalApiSuccesses++;
          else totalApiFailures++;
          if (endpointHealth[ep]) {
            if (isOk) endpointHealth[ep].ok++;
            else endpointHealth[ep].failed++;
          }
        });
      } else {
        callsInRun = 7;
        if (log.status === 'success') totalApiSuccesses += 7;
        else totalApiFailures += 7;
      }

      totalApiRequests += callsInRun;
      if (log.created_at && log.created_at >= last24hIso) {
        last24hSyncs++;
        last24hApiRequests += callsInRun;
      }
      if (log.date_target === todayStr) {
        todaySyncs++;
        todayApiRequests += callsInRun;
      }
    });

    durations.sort((a, b) => a - b);
    const p95DurationMs = durations.length > 0 ? durations[Math.min(durations.length - 1, Math.floor(durations.length * 0.95))] : 0;
    const avgDurationMs = totalSyncLogsCount > 0 ? Math.round(totalDurationMs / totalSyncLogsCount) : 0;
    if (minDurationMs === Infinity) minDurationMs = 0;
    const apiSuccessRatePct = totalApiRequests > 0 ? +((totalApiSuccesses / totalApiRequests) * 100).toFixed(2) : 100;

    const latestUpstream = recentSyncLogs[0]?.upstream_calls || null;
    const latestOkEndpoints = latestUpstream ? Object.values(latestUpstream).filter(Boolean).length : 0;
    const latestTotalEndpoints = latestUpstream ? Object.keys(latestUpstream).length : 7;
    const cmrlApiSummary = totalSyncLogsCount === 0
      ? 'Awaiting Sync Logs'
      : latestOkEndpoints === latestTotalEndpoints
        ? '7/7 Endpoints Healthy'
        : `${latestOkEndpoints}/${latestTotalEndpoints} Endpoints OK`;

    // 6. Manual Sync Lock & Cooldown Status
    const COOLDOWN_MS = 5 * 60 * 1000;
    const lastManualAt = manualLockRes?.data?.ticket_breakdown?.last_manual_at
      ? new Date(manualLockRes.data.ticket_breakdown.last_manual_at).getTime()
      : 0;
    const elapsedMs = Date.now() - lastManualAt;
    const manualLockActive = elapsedMs < COOLDOWN_MS;
    const manualRemainingSec = manualLockActive ? Math.ceil((COOLDOWN_MS - elapsedMs) / 1000) : 0;

    const responsePayload = {
      ok: true,
      timestamp: nowIso,
      e2eEncrypted: true,
      diagnostics: {
        syncLogsError: allSyncLogsRes.error?.message || null
      },
      transitPulse,
      ticketChannels,
      crowdedLots: crowdedLots.slice(0, 10),
      stationVelocity,
      timeSeriesCoverage: {
        totalRows: stationRowsCount,
        earliestTs: oldestStationSnapRes?.data?.ts_ist || null,
        latestTs: latestStationSnapRes?.data?.ts_ist || null
      },
      crowdReports: {
        totalCount: crowdReportsCount,
        distribution: crowdDistribution,
        recent: normalizedCrowdReports
      },
      systemHealth: {
        status: totalSyncLogsCount === 0
          ? 'Standby · No Sync Logs'
          : failedSyncs === 0
            ? 'Healthy · 100% Operational'
            : (failedSyncs < 3 ? 'Degraded · Minor Retries' : 'Warning · Upstream Errors'),
        level: totalSyncLogsCount === 0 ? 'standby' : failedSyncs === 0 ? 'healthy' : (failedSyncs < 3 ? 'degraded' : 'error'),
        cmrlApi: cmrlApiSummary,
        supabaseDb: 'Connected (PostgreSQL with RLS)',
        vercelCron: 'Active (23:55 IST Dayclose)',
        supabaseCron: 'Active (15-min Telemetry)'
      },
      storage: {
        totalStorageMB,
        freeTierLimitMB,
        storageUsagePct,
        daysUntilLimit,
        dailyGrowthKB,
        tables: {
          cmrl_daily_snapshots: {
            rows: dailyRowsCount,
            sizeMB: +(dailyStorageBytes / (1024 * 1024)).toFixed(2),
            desc: 'Daily consolidated transit snapshots'
          },
          cmrl_station_snapshots: {
            rows: stationRowsCount,
            sizeMB: +(timeSeriesStorageBytes / (1024 * 1024)).toFixed(2),
            desc: 'Append-only 15-min station crowd time-series'
          },
          cmrl_crowd_reports: {
            rows: crowdReportsCount,
            sizeMB: +(crowdStorageBytes / (1024 * 1024)).toFixed(3),
            desc: 'Anonymous commuter platform ground-truth labels'
          },
          cmrl_sync_logs: {
            rows: totalSyncLogsCount,
            sizeMB: +(syncLogsStorageBytes / (1024 * 1024)).toFixed(3),
            desc: 'Server-side execution audit trail'
          }
        },
        forecast: {
          days30MB: forecast30DaysMB,
          days90MB: forecast90DaysMB,
          days365MB: forecast365DaysMB
        }
      },
      syncOperations: {
        totalLogged: totalSyncLogsCount,
        recentWindowCount: recentSyncLogs.length,
        successful: successfulSyncs,
        failed: failedSyncs,
        totalApiRequests,
        totalApiSuccesses,
        totalApiFailures,
        apiSuccessRatePct,
        last24hSyncs,
        last24hApiRequests,
        todaySyncs,
        todayApiRequests,
        totalComputeSeconds: +(totalDurationMs / 1000).toFixed(1),
        avgDurationMs,
        p95DurationMs,
        minDurationMs,
        maxDurationMs,
        triggerCounts,
        manualSync: {
          lockActive: manualLockActive,
          remainingSeconds: manualRemainingSec,
          cooldownSeconds: 300,
          lastManualAt: lastManualAt ? new Date(lastManualAt).toISOString() : null
        },
        recentLogs: recentSyncLogs,
        recentSnapshots
      },
      endpointHealth
    };

    return res.status(200).json(encryptAdminPayload(responsePayload, auth.matchedSecret));
  } catch (err) {
    console.error('[Admin Metrics API] Error generating operational metrics:', err.message);
    return res.status(500).json({
      error: 'Failed to retrieve administrative metrics.',
      details: err.message
    });
  }
}
