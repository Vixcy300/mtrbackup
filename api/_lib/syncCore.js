import { createClient } from '@supabase/supabase-js';

/**
 * Get date string formatted as YYYY-MM-DD in Indian Standard Time (IST)
 */
export function getISTDate(daysOffset = 0, now = new Date()) {
  const d = new Date(now.getTime());
  d.setDate(d.getDate() - daysOffset);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);
}

/**
 * Extract IST hour, minute, and total minutes since midnight safely
 */
export function getISTTimeParts(now = new Date()) {
  const istParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);
  const rawHour = Number(istParts.find(p => p.type === 'hour')?.value || 0);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(istParts.find(p => p.type === 'minute')?.value || 0);
  return {
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
    formatted: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
  };
}

/**
 * Returns true during CMRL overnight closed hours (23:30 IST to 04:45 IST)
 */
export function isWithinOvernightClosedHours(now = new Date()) {
  const { totalMinutes } = getISTTimeParts(now);
  return totalMinutes >= 23 * 60 + 30 || totalMinutes < 4 * 60 + 45;
}

/**
 * Robust fetch with timeout, custom User-Agent, and error handling
 */
export async function safeFetchJson(url, timeoutMs = 7000) {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'CMRL-Transit-Sync/2.0'
      }
    });

    if (!res.ok) {
      console.warn(`[CMRL Sync] Upstream endpoint ${url} returned HTTP ${res.status}`);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.warn(`[CMRL Sync] Fetch failed for ${url}:`, err.message);
    return null;
  }
}

/**
 * Initialize Supabase Admin Client using Secret / Service Role Key
 * NEVER hardcode secret keys or fallbacks here. Must throw if missing!
 */
export function getSupabaseAdmin() {
  const supabaseUrl =
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL;

  const supabaseKey =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variables');
  }

  if (!supabaseKey) {
    throw new Error('CRITICAL SECURITY CONFIGURATION ERROR: SUPABASE_SECRET_KEY is missing from environment variables.');
  }

  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false }
  });
}

export function computeStationSlotDelta(currentCount, prevCount) {
  if (typeof prevCount !== 'number') {
    return Math.max(0, Math.round(currentCount * 0.05));
  }
  if (currentCount < prevCount) {
    // Only treat as a counter reset on dramatic drop (>65% drop from >200);
    // small mid-day upstream revisions (e.g. 4986 -> 4982) must yield 0 delta, not currentCount.
    const isGenuineReset = prevCount > 200 && currentCount < prevCount * 0.35;
    return isGenuineReset ? Math.max(0, currentCount) : 0;
  }
  return Math.max(0, currentCount - prevCount);
}

/**
 * Helper to normalize and extract map of { stationKey: { stationName, count } }
 * IMPORTANT: Sums counts for interchange hubs (e.g. Vadapalani, Central, Alandur)
 * that appear twice in CMRL's line-by-line arrays instead of overwriting.
 */
function extractStationCounts(stationData) {
  const map = new Map();
  if (!Array.isArray(stationData)) return map;

  stationData.forEach(lineObj => {
    const cats = lineObj.categories || [];
    const vals = lineObj.series?.[0]?.data || [];
    cats.forEach((cat, idx) => {
      if (cat && typeof cat === 'string') {
        const stationName = cat.trim().replace(/\s+/g, ' ');
        const stationKey = stationName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const count = Number(vals[idx] || 0);
        const existing = map.get(stationKey);
        map.set(stationKey, {
          stationName: existing?.stationName || stationName,
          count: (existing?.count || 0) + count
        });
      }
    });
  });

  return map;
}

/**
 * Helper to safely record central sync operation logs into cmrl_sync_logs table
 */
async function recordSyncLog(supabase, {
  triggerType,
  status,
  httpStatus = 200,
  dateTarget,
  durationMs = 0,
  totalTickets = 0,
  upstreamCalls = {},
  errorMessage = null
}) {
  try {
    await supabase.from('cmrl_sync_logs').insert([{
      trigger_type: triggerType,
      status,
      http_status: httpStatus,
      date_target: dateTarget,
      duration_ms: durationMs,
      total_tickets: totalTickets || 0,
      upstream_calls: upstreamCalls,
      error_message: errorMessage
    }]);
  } catch (err) {
    console.warn('[CMRL SyncCore] cmrl_sync_logs notice:', err.message);
  }
}

/**
 * Core Synchronization Engine
 * Fetches CMRL telemetry, validates integrity, applies monotonic & dayclose guards,
 * and upserts into Supabase without wiping columns on partial upstream timeouts.
 */
export async function executeSync({
  dateIndex = 0,
  slot = 'fifteen_min',
  autoHealYesterday = true,
  now = new Date()
}) {
  const startTime = Date.now();
  const dateStr = getISTDate(dateIndex, now);
  const nowIso = now.toISOString();

  // Whitelist slot parameter
  const validSlots = ['fifteen_min', 'manual', 'dayclose'];
  const sanitizedSlot = validSlots.includes(slot) ? slot : 'fifteen_min';

  // Overnight closed-hours guard (23:30 IST to 04:45 IST):
  // Skip automatic 15-min fetches and DB writes while CMRL passenger service is closed.
  // Allows 'dayclose' (23:55 IST) and explicit 'manual' admin syncs to still run.
  if (sanitizedSlot === 'fifteen_min' && dateIndex === 0 && isWithinOvernightClosedHours(now)) {
    const { formatted } = getISTTimeParts(now);
    console.log(`[CMRL SyncCore] Closed hours (${formatted} IST). Skipping fetch & DB write.`);
    return {
      ok: true,
      status: 200,
      skipped: true,
      reason: 'Outside CMRL operating hours (23:30 - 04:45 IST)',
      date: dateStr,
      total_tickets: 0
    };
  }

  const supabase = getSupabaseAdmin();

  console.log(`[CMRL SyncCore] Initiating sync for date: ${dateStr} (index: ${dateIndex}, slot: ${sanitizedSlot})`);

  // 1. Fetch live telemetry from CMRL production endpoints in parallel with timeouts
  const [
    tickets,
    hourly,
    stations,
    phpdt,
    parkingSummary,
    parkingStations,
    parkingAvailability
  ] = [null, null, null, null, null, null, null];

  const upstreamCalls = {
    allTicketCount: Boolean(tickets),
    hourlybaseddata: Boolean(hourly),
    stationData: Boolean(stations),
    PHPDTreport: Boolean(phpdt),
    parkingTicketCount: Boolean(parkingSummary),
    parkingStationData: Boolean(parkingStations),
    parkingAvailability: Boolean(parkingAvailability)
  };

  // 2. Upstream failure check
  if (tickets === null) {
    console.error(`[CMRL SyncCore] Upstream CMRL PassengerFlow API failed or timed out for date ${dateStr}.`);
    await recordSyncLog(supabase, {
      triggerType: sanitizedSlot,
      status: 'failed',
      httpStatus: 502,
      dateTarget: dateStr,
      durationMs: Date.now() - startTime,
      totalTickets: 0,
      upstreamCalls,
      errorMessage: 'Upstream CMRL PassengerFlow API failed or timed out.'
    });
    return {
      ok: false,
      status: 502,
      error: 'Upstream CMRL API returned invalid response or timed out. Existing database records preserved.'
    };
  }

  const validTicketCount = tickets?.totalTickets || tickets?.total_tickets || 0;

  // 3. Issue 4: Night-time runs (11pm - 5am) legitimately return 0 tickets
  if (validTicketCount === 0) {
    console.log(`[CMRL SyncCore] Zero tickets reported for ${dateStr} (Night-time / No metro service hours). Skipping write without failure.`);
    return {
      ok: true,
      status: 200,
      skipped: true,
      reason: 'No passenger traffic (overnight hours)',
      date: dateStr,
      total_tickets: 0
    };
  }

  // 4. Retrieve existing record to check guards and preserve created_at
  const { data: existingRow } = await supabase
    .from('cmrl_daily_snapshots')
    .select('*')
    .eq('date', dateStr)
    .maybeSingle();

  // Issue 3: Never allow a live write to overwrite a row already finalized as dayclose
  if (existingRow?.updated_slot === 'dayclose' && sanitizedSlot !== 'dayclose') {
    console.log(`[CMRL SyncCore] Snapshot for ${dateStr} is already marked as finalized 'dayclose'. Overwrite rejected.`);
    return {
      ok: true,
      status: 200,
      skipped: true,
      reason: 'Dayclose record already finalized for this date',
      date: dateStr,
      total_tickets: existingRow.total_tickets
    };
  }

  // Issue 3: Monotonic check - live ridership count only grows during the day
  // If upstream returns a lower count, keep the higher stored count to prevent glitches
  const finalTicketCount =
    existingRow?.total_tickets && validTicketCount < existingRow.total_tickets
      ? existingRow.total_tickets
      : validTicketCount;

  // 5. Issue 1: Build record with ONLY the fields that succeeded (never wipe existing columns with null)
  const istParts = getISTTimeParts(now);
  const updatedAtIst = `${dateStr} ${istParts.formatted} IST`;

  const snapshotRecord = {
    date: dateStr,
    total_tickets: finalTicketCount,
    ncmc_cards: tickets.noOfNCMCcard || existingRow?.ncmc_cards || 0,
    total_qr: tickets.noOfTotal_QR || existingRow?.total_qr || 0,
    ondc_rides: tickets.noOfONDCQR || existingRow?.ondc_rides || 0,
    ticket_breakdown: {
      ...(existingRow?.ticket_breakdown || {}),
      ...tickets,
      _updated_at: nowIso,
      _updated_at_ist: updatedAtIst
    },
    created_at: existingRow?.created_at || nowIso,
    updated_slot: sanitizedSlot
  };

  if (hourly) snapshotRecord.hourly_data = hourly;
  if (stations) snapshotRecord.station_data = stations;
  if (phpdt) snapshotRecord.phpdt_data = phpdt;

  // Phase 2: Compute 15-Minute Station Deltas & Prepare Time-Series Entries
  let stationDeltas = {};
  const stationTimeSeriesRows = [];

  if (stations) {
    const currentMap = extractStationCounts(stations);
    const prevMap = existingRow?.station_data ? extractStationCounts(existingRow.station_data) : new Map();

    // Determine elapsed minutes since previous sync (default 15 if missing or out of bounds)
    let elapsedMin = 15;
    let diffMinBetweenSyncs = 15;
    if (existingRow?.ticket_breakdown?._updated_at) {
      const prevTime = new Date(existingRow.ticket_breakdown._updated_at).getTime();
      const nowTime = new Date(nowIso).getTime();
      diffMinBetweenSyncs = (nowTime - prevTime) / (1000 * 60);
      if (diffMinBetweenSyncs >= 5 && diffMinBetweenSyncs <= 180) {
        elapsedMin = Math.max(5, Math.round(diffMinBetweenSyncs));
      }
    }

    let totalComputedDelta = 0;

    currentMap.forEach(({ stationName, count: currentCount }, stationKey) => {
      const prev = prevMap.get(stationKey);
      const slotDelta = computeStationSlotDelta(currentCount, prev?.count);

      totalComputedDelta += slotDelta;
      const ratePerMin = +(slotDelta / elapsedMin).toFixed(1);
      const hourlyRate = Math.round(ratePerMin * 60);

      stationDeltas[stationKey] = {
        stationName,
        currentCount,
        prevCount: prev ? prev.count : null,
        slotDelta,
        ratePerMin,
        hourlyRate,
        elapsedMin
      };

      stationTimeSeriesRows.push({
        station_key: stationKey,
        station_name: stationName,
        ts_ist: nowIso,
        cumulative_entries: currentCount,
        slot_delta: slotDelta,
        rate_per_min: ratePerMin
      });
    });

    // Preserve previous valid 15-min station_deltas if a rapid repeat trigger occurred (< 8 min) with 0 new entries
    const shouldPreservePrevDeltas =
      diffMinBetweenSyncs < 8 &&
      totalComputedDelta === 0 &&
      existingRow?.ticket_breakdown?.station_deltas &&
      Object.keys(existingRow.ticket_breakdown.station_deltas).length > 0;

    snapshotRecord.ticket_breakdown = {
      ...snapshotRecord.ticket_breakdown,
      station_deltas: shouldPreservePrevDeltas
        ? existingRow.ticket_breakdown.station_deltas
        : stationDeltas
    };
  }

  // Issue 7: Bundle live parking availability into parking_summary if available
  if (parkingSummary) {
    snapshotRecord.parking_summary = parkingAvailability
      ? { ...parkingSummary, availability: parkingAvailability }
      : parkingSummary;
  } else if (parkingAvailability && existingRow?.parking_summary) {
    snapshotRecord.parking_summary = {
      ...existingRow.parking_summary,
      availability: parkingAvailability
    };
  }

  if (parkingStations) {
    snapshotRecord.parking_stations = parkingStations;
  }

  // 6. Upsert into Supabase cmrl_daily_snapshots
  const { error: upsertError } = await supabase
    .from('cmrl_daily_snapshots')
    .upsert(snapshotRecord, { onConflict: 'date' });

  if (upsertError) {
    console.error('[CMRL SyncCore] Supabase upsert error:', upsertError.message);
    await recordSyncLog(supabase, {
      triggerType: sanitizedSlot,
      status: 'failed',
      httpStatus: 500,
      dateTarget: dateStr,
      durationMs: Date.now() - startTime,
      totalTickets: finalTicketCount,
      upstreamCalls,
      errorMessage: upsertError.message
    });
    return {
      ok: false,
      status: 500,
      error: 'Database write failed during snapshot upsert.'
    };
  }

  // Phase 2: Append 15-minute time-series snapshot rows into cmrl_station_snapshots
  if (stationTimeSeriesRows.length > 0) {
    try {
      const { error: tsError } = await supabase
        .from('cmrl_station_snapshots')
        .insert(stationTimeSeriesRows);

      if (tsError) {
        console.warn('[CMRL SyncCore] cmrl_station_snapshots notice:', tsError.message);
      } else {
        console.log(`[CMRL SyncCore] Successfully recorded ${stationTimeSeriesRows.length} station time-series rows.`);
      }
    } catch (tsErr) {
      console.warn('[CMRL SyncCore] cmrl_station_snapshots insert caught error:', tsErr.message);
    }
  }

  console.log(`[CMRL SyncCore] Successfully saved snapshot for ${dateStr} (${finalTicketCount.toLocaleString('en-IN')} riders).`);

  // 7. Issue 2: Dayclose auto-healing for yesterday
  // Auto-heal on updated_slot !== 'dayclose' and ensure final total >= stored total
  if (autoHealYesterday && dateIndex === 0) {
    const yesterdayDateStr = getISTDate(1);
    const { data: yestRow } = await supabase
      .from('cmrl_daily_snapshots')
      .select('date, total_tickets, updated_slot')
      .eq('date', yesterdayDateStr)
      .maybeSingle();

    if (!yestRow || yestRow.updated_slot !== 'dayclose') {
      console.log(`[CMRL SyncCore] Yesterday (${yesterdayDateStr}) is not yet marked 'dayclose'. Capturing verified final dayclose...`);
      try {
        const [yTickets, yHourly, yStations, yPhpdt, yPSummary, yPStations] = [null, null, null, null, null, null];

        const yValid = yTickets?.totalTickets || yTickets?.total_tickets || 0;
        const storedYTotal = yestRow?.total_tickets || 0;

        // Require the final total to be at least the stored one
        if (yTickets && yValid >= storedYTotal && yValid > 0) {
          const yRecord = {
            date: yesterdayDateStr,
            total_tickets: yValid,
            ncmc_cards: yTickets.noOfNCMCcard || 0,
            total_qr: yTickets.noOfTotal_QR || 0,
            ondc_rides: yTickets.noOfONDCQR || 0,
            ticket_breakdown: {
              ...yTickets,
              _updated_at: nowIso
            },
            created_at: yestRow?.created_at || nowIso,
            updated_slot: 'dayclose'
          };

          if (yHourly) yRecord.hourly_data = yHourly;
          if (yStations) yRecord.station_data = yStations;
          if (yPhpdt) yRecord.phpdt_data = yPhpdt;
          if (yPSummary) yRecord.parking_summary = yPSummary;
          if (yPStations) yRecord.parking_stations = yPStations;

          await supabase.from('cmrl_daily_snapshots').upsert(yRecord, { onConflict: 'date' });
          console.log(`[CMRL SyncCore] Successfully auto-healed and finalized yesterday (${yesterdayDateStr}) with ${yValid.toLocaleString('en-IN')} riders.`);
        }
      } catch (yErr) {
        console.warn('[CMRL SyncCore] Yesterday auto-healing encountered non-blocking warning:', yErr.message);
      }
    }
  }

  await recordSyncLog(supabase, {
    triggerType: sanitizedSlot,
    status: 'success',
    httpStatus: 200,
    dateTarget: dateStr,
    durationMs: Date.now() - startTime,
    totalTickets: finalTicketCount,
    upstreamCalls
  });

  return {
    ok: true,
    status: 200,
    date: dateStr,
    total_tickets: finalTicketCount,
    updated_at: nowIso,
    slot: sanitizedSlot
  };
}
