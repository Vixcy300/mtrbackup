import { createClient } from '@supabase/supabase-js';
import { OFFICIAL_PARKING_AREAS_FALLBACK } from '../data/officialParkingAvailability';

let liveDataAvailable = true;

export function resetLiveDataStatus() {
  liveDataAvailable = true;
}

export function isLiveDataAvailable() {
  return liveDataAvailable;
}

function markLiveDataUnavailable() {
  liveDataAvailable = false;
}

// Initialize Client-Side Supabase via environment variables (no hardcoded credentials)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'your-publishable-key';
const isSupabaseConfigured =
  Boolean(import.meta.env.VITE_SUPABASE_URL) &&
  Boolean(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) &&
  !supabaseUrl.includes('your-project.supabase.co');

export const supabase = createClient(supabaseUrl, supabaseKey);

function getISTHourMinute(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(date);
    const h = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10) % 24;
    const m = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);
    return { h, m, totalMin: h * 60 + m };
  } catch {
    return { h: 12, m: 0, totalMin: 720 };
  }
}

/**
 * Check whether current IST wall-clock time is inside the post-midnight
 * overnight counter reset window (00:00 to 04:29 IST, before 04:30 IST).
 */
export function isOvernightResetWindow(date = new Date()) {
  const { totalMin } = getISTHourMinute(date);
  return totalMin >= 0 && totalMin < (4 * 60 + 30);
}

/**
 * Check whether current IST wall-clock time is inside the midnight close &
 * overnight animation window (11:55 PM / 23:55 IST until 04:30 AM IST).
 */
export function isOvernightAnimationWindow(date = new Date()) {
  const { totalMin } = getISTHourMinute(date);
  return totalMin >= (23 * 60 + 55) || totalMin < (4 * 60 + 30);
}

/**
 * Returns the overnight cycle identifier (YYYY-MM-DD in IST of the upcoming/new service day),
 * so 23:55-23:59 tonight and 00:00-04:29 tomorrow share the exact same cycle key.
 */
export function getOvernightCycleKey(date = new Date()) {
  const { totalMin } = getISTHourMinute(date);
  if (totalMin >= (23 * 60 + 55)) {
    const tomorrow = new Date(date.getTime() + 24 * 60 * 60 * 1000);
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(tomorrow);
    } catch {
      return tomorrow.toISOString().split('T')[0];
    }
  }
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(date);
  } catch {
    return date.toISOString().split('T')[0];
  }
}

export function getZeroedOvernightTelemetry() {
  const emptyHourly = getFallbackHourly();
  const zeroHourly = {
    categories: emptyHourly.categories,
    series: emptyHourly.series.map(s => ({ ...s, data: s.data.map(() => 0) }))
  };
  const zeroStations = getFallbackStationData().map(line => ({
    ...line,
    series: line.series.map(s => ({ ...s, data: s.data.map(() => 0) }))
  }));
  return {
    isOvernightReset: true,
    ticketData: {
      totalTickets: 0,
      noOfSVC: 0,
      noOfNCMCcard: 0,
      noOfMobileQR: 0,
      noOfStaticQR: 0,
      noOfPaperQR: 0,
      noOfPaytmQR: 0,
      noOfWhatsAppQR: 0,
      noOfPhonePeQR: 0,
      noOfTotal_QR: 0,
      totalCards: 0,
      noOfRedBusQR: 0,
      noOfRapidoQR: 0,
      noOfJusPayQR: 0,
      noOfONDCQR: 0,
      noOfSVP: 0,
      noOfEventQR: 0,
      noOfUberQR: 0,
      noOfCumtaQR: 0,
      noOfMilesKilometer: 0,
      noOfUTPQR: 0,
      noOfTVM: 0,
      noOfPromotionalRideQR: 0
    },
    hourlyData: zeroHourly,
    stationData: zeroStations,
    stationDeltas: null,
    phpdtData: { saPtoSWDViewModel: [], swDtoSAPViewModel: [] }
  };
}

/**
 * Query Centralized Supabase Database for the 15-Minute Telemetry Snapshot
 * Ultra-fast (<200ms) query that serves all users identically
 */
export async function fetchCentralizedDBSnapshot(dateIndex = 0) {
  if (!isSupabaseConfigured) return null;
  try {
    const targetDate = getISTDate(dateIndex);
    const overnightReset = dateIndex === 0 && isOvernightResetWindow();
    let { data, error } = await supabase
      .from('cmrl_daily_snapshots')
      .select('*')
      .eq('date', targetDate)
      .maybeSingle();

    // During 00:00–04:40 IST, do NOT fall back to yesterday's traffic for "Today"
    if (!data && dateIndex === 0 && overnightReset) {
      const zeroed = getZeroedOvernightTelemetry();
      return {
        date: targetDate,
        ...zeroed,
        parkingSummary: getFallbackParkingSummary(),
        parkingStations: getFallbackParkingStations(),
        parkingAvailability: OFFICIAL_PARKING_AREAS_FALLBACK,
        created_at: null,
        updated_at: null,
        updated_slot: 'overnight_reset',
        source: 'Overnight Reset Window (00:00–04:40 IST)'
      };
    }

    // Outside the overnight reset window, fallback to latest available snapshot if today hasn't synced yet
    if (!data && dateIndex === 0) {
      const fallbackQuery = await supabase
        .from('cmrl_daily_snapshots')
        .select('*')
        .gt('date', '2020-01-01')
        .order('date', { ascending: false })
        .limit(1)
        .maybeSingle();
      data = fallbackQuery.data;
    }

    if (error || !data) {
      return null;
    }

    const updatedAt = data.updated_at || data.ticket_breakdown?._updated_at || data.created_at;
    const liveParkingAvailability =
      data.parking_summary?.availability ||
      data.parking_stations?.availability ||
      null;

    return {
      date: data.date,
      ticketData: data.ticket_breakdown || {
        totalTickets: data.total_tickets,
        noOfNCMCcard: data.ncmc_cards,
        noOfTotal_QR: data.total_qr,
        noOfONDCQR: data.ondc_rides
      },
      hourlyData: data.hourly_data,
      stationData: data.station_data,
      stationDeltas: data.station_deltas || data.ticket_breakdown?.station_deltas || null,
      parkingSummary: data.parking_summary,
      parkingStations: data.parking_stations,
      parkingAvailability: liveParkingAvailability,
      phpdtData: data.phpdt_data,
      created_at: data.created_at,
      updated_at: updatedAt,
      updated_slot: data.updated_slot || 'fifteen_min',
      source: 'Centralized Supabase Database'
    };
  } catch (err) {
    console.warn('[Supabase Sync] Failed to fetch centralized snapshot:', err);
    return null;
  }
}

/**
 * Submit an anonymous platform crowd report (Phase 5 ground truth collection)
 * Strictly rate-limited to 1 report per device per station per platform per 10 minutes
 */
export async function submitCrowdReport({ stationKey, stationName, platformNumber, crowdLevel }) {
  if (!stationKey || !platformNumber || !crowdLevel) {
    return { ok: false, error: 'Missing required report fields' };
  }

  // Operating hours check (ignore reports between 11:30 PM and 5:00 AM IST)
  const hour = new Date().getHours();
  if (hour >= 23 || hour < 5) {
    return { ok: false, outOfHours: true, error: 'Reports accepted during operating hours (5:00 AM - 11:00 PM).' };
  }

  // Enforce 10-minute rate limit per platform via localStorage
  const cooldownKey = `cmrl_report_${stationKey}_p${platformNumber}`;
  const lastReportTime = Number(localStorage.getItem(cooldownKey) || 0);
  const now = Date.now();
  const tenMinutes = 10 * 60 * 1000;

  if (now - lastReportTime < tenMinutes) {
    const remainingMins = Math.ceil((tenMinutes - (now - lastReportTime)) / 60000);
    return {
      ok: false,
      cooldown: true,
      remainingMins,
      error: `Report already received. You can report again in ${remainingMins} min.`
    };
  }

  const ALLOWED_LEVELS = new Set(['plenty_of_space', 'normal', 'crowded', 'packed']);
  const platNum = Number(platformNumber);
  const cleanKey = String(stationKey || '').trim().slice(0, 80);
  const cleanName = String(stationName || cleanKey).trim().slice(0, 100);

  if (!cleanKey || !ALLOWED_LEVELS.has(crowdLevel) || !Number.isInteger(platNum) || platNum < 1 || platNum > 4) {
    return { ok: false, error: 'Invalid crowd report input.' };
  }

  try {
    const { error } = await supabase.from('cmrl_crowd_reports').insert([
      {
        station_key: cleanKey,
        station_name: cleanName,
        platform_number: platNum,
        crowd_level: crowdLevel
      }
    ]);

    if (error) {
      console.warn('[CrowdReport] Supabase insert note:', error.message);
      return { ok: false, error: 'Could not save report right now. Please try again.' };
    }

    localStorage.setItem(cooldownKey, String(now));
    return { ok: true, report: { station_key: cleanKey, platform_number: platNum, crowd_level: crowdLevel, created_at: new Date(now).toISOString() } };
  } catch (err) {
    console.warn('[CrowdReport] Failed to submit report:', err.message);
    return { ok: false, error: 'Network error while submitting crowd report.' };
  }
}

/**
 * Fetch recent anonymous platform crowd reports for a station (last N minutes)
 */
export async function fetchRecentCrowdReports(stationKey, windowMinutes = 60) {
  if (!stationKey) return [];
  try {
    const cutoffIso = new Date(Date.now() - windowMinutes * 60 * 1000).toISOString();
    const { data, error } = await supabase
      .from('cmrl_crowd_reports')
      .select('id, station_key, platform_number, crowd_level, created_at')
      .eq('station_key', stationKey)
      .gte('created_at', cutoffIso)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.warn('[CrowdReport] Fetch error:', error.message);
      return [];
    }
    return data || [];
  } catch (err) {
    console.warn('[CrowdReport] Failed to fetch reports:', err.message);
    return [];
  }
}

export const STATION_CODE_MAP = {
  // Line 01 (Blue Line)
  'SAP': 'Airport',
  'SME': 'Meenambakkam',
  'SOT': 'Nanganallur Rd',
  'SAL1': 'Alandur',
  'SAL2': 'Alandur',
  'SAL_C1': 'Alandur',
  'SGU': 'Guindy',
  'SLM': 'Little Mount',
  'SSA': 'Saidapet',
  'SCR': 'Nandanam',
  'STE': 'Teynampet',
  'SGM': 'AG-DMS',
  'STL': 'Thousand Lights',
  'SLI': 'LIC',
  'SGE': 'Govt Estate',
  'SCC1': 'Central',
  'SCC2': 'Central',
  'SCC_C1': 'Central',
  'SHC': 'High Court',
  'SMA': 'Mannadi',
  'SWA': 'Washermanpet',
  'STC': 'Theagaraya College',
  'STR': 'Tondiarpet',
  'SNW': 'New Washermanpet',
  'STG': 'Tollgate',
  'SKP': 'Kaladipet',
  'STT': 'Thiruvottiyur Theradi',
  'STV': 'Thiruvottiyur',
  'SWN': 'Wimco Nagar',
  'SWD': 'Wimco Depot',

  // Line 02 (Green Line)
  'SMM': 'St. Thomas Mount',
  'SSI': 'Ekkattuthangal',
  'SAN': 'Ashok Nagar',
  'SVA': 'Vadapalani',
  'SVA4': 'Vadapalani',
  'SAR': 'Arumbakkam',
  'SCM': 'CMBT',
  'SKO': 'Koyambedu',
  'STI': 'Thirumangalam',
  'SAT': 'Anna Nagar Tower',
  'SAE': 'Anna Nagar East',
  'SSN': 'Shenoy Nagar',
  'SPC': 'Pachaiyappa College',
  'SKM': 'Kilpauk',
  'SNP': 'Nehru Park',
  'SEG': 'Egmore',

  // Corridor 04 (Yellow Line / Poonamallee Corridor)
  'POB': 'Poonamallee Bypass',
  'POO': 'Poonamallee',
  'MUL': 'Mullaithottam',
  'KAC': 'Karayanchavadi',
  'KUC': 'Kumananchavadi',
  'KPM': 'Kattupakkam',
  'IYP': 'Iyyappanthangal',
  'THL': 'Thelliyaragaram',
  'PBP': 'Porur Bypass',
  'PRJ': 'Porur Junction'
};

export function formatSegmentFriendly(key) {
  const parts = key.split('_');
  if (parts.length === 2) {
    let p1 = parts[0].toUpperCase();
    let p2 = parts[1].toUpperCase();
    const name1 = STATION_CODE_MAP[p1] || p1;
    const name2 = STATION_CODE_MAP[p2] || p2;
    return `${name1} → ${name2}`;
  }
  return key;
}

export function formatSegmentCode(key) {
  const parts = key.split('_');
  if (parts.length === 2) {
    let p1 = parts[0].toUpperCase();
    let p2 = parts[1].toUpperCase();
    return `${p1} - ${p2}`;
  }
  return key.toUpperCase();
}

// Baseline Demo Data Providers (upstream scraper endpoints removed)
export async function fetchTicketCounts(dateIndex = 0) {
  return dateIndex === 0 ? getFallbackTicketCountsToday() : getFallbackTicketCountsYesterday();
}

export async function fetchHourlyData() {
  return getFallbackHourly();
}

export async function fetchStationData() {
  return getFallbackStationData();
}

export async function fetchPHPDTData() {
  return getFallbackPHPDT();
}

export async function fetchParkingSummary() {
  return getFallbackParkingSummary();
}

export async function fetchParkingStations() {
  return getFallbackParkingStations();
}

export async function fetchParkingHourly() {
  return getFallbackParkingHourly();
}

export async function fetchParkingAvailability() {
  return OFFICIAL_PARKING_AREAS_FALLBACK;
}

// Get IST date string (YYYY-MM-DD)
export function getISTDate(daysOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysOffset);
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);
  } catch (e) {
    return d.toISOString().split('T')[0];
  }
}

export function getLocalDailyArchive() {
  try {
    return JSON.parse(localStorage.getItem('cmrl_daily_archive') || '[]');
  } catch (e) {
    return [];
  }
}

export function saveToLocalStorageSnapshot(dateIndex, data) {
  if (!data || (!data.totalTickets && !data.total_tickets)) return;
  try {
    const dateStr = getISTDate(dateIndex);
    const existing = getLocalDailyArchive();
    const idx = existing.findIndex(e => e.date === dateStr);

    const total = data.totalTickets || data.total_tickets || 0;
    const ncmc = data.noOfNCMCcard || data.ncmc_cards || 0;
    const qr = data.noOfTotal_QR || data.total_qr || 0;
    const ondc = data.noOfONDCQR || data.ondc_rides || 0;

    const entry = {
      date: dateStr,
      dateIndex,
      isAvailable: true,
      total_tickets: total,
      totalTickets: total,
      ncmc_cards: ncmc,
      noOfNCMCcard: ncmc,
      total_qr: qr,
      noOfTotal_QR: qr,
      ondc_rides: ondc,
      noOfONDCQR: ondc,
      paper_qr: data.noOfPaperQR || 0,
      mobile_qr: data.noOfMobileQR || 0,
      whatsapp_qr: data.noOfWhatsAppQR || 0,
      paytm_qr: data.noOfPaytmQR || 0,
      phonepe_qr: data.noOfPhonePeQR || 0,
      rapido_qr: data.noOfRapidoQR || 0,
      uber_qr: data.noOfUberQR || 0,
      cumta_qr: data.noOfCumtaQR || 0,
      tvm_counter: data.noOfTVM || 0,
      source: dateIndex === 0 ? 'Live Inflow Telemetry' : 'Verified 24h Archive',
      updated_at: new Date().toISOString()
    };

    if (idx >= 0) {
      existing[idx] = { ...existing[idx], ...entry };
    } else {
      existing.push(entry);
    }

    localStorage.setItem('cmrl_daily_archive', JSON.stringify(existing));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
}

// Multi-Day History API: Query Supabase & localStorage without any direct CMRL calls
export async function fetchHistoricalData(days = 7) {
  // 1. Read stored archive from localStorage
  const storedArchive = getLocalDailyArchive();

  // 2. Query centralized Supabase records (ultra fast <200ms, filter out lock record)
  try {
    const clampedDays = Math.min(Math.max(1, Number(days) || 7), 365);
    const { data, error } = await supabase
      .from('cmrl_daily_snapshots')
      .select('date, total_tickets, ncmc_cards, total_qr, ondc_rides, parking_summary, updated_slot, created_at')
      .gt('date', '2020-01-01')
      .order('date', { ascending: false })
      .limit(clampedDays);

    if (!error && data && data.length > 0) {
      data.forEach(row => {
        const idx = storedArchive.findIndex(e => e.date === row.date);
        const authoritativeRow = {
          ...row,
          totalTickets: row.total_tickets,
          noOfNCMCcard: row.ncmc_cards,
          noOfTotal_QR: row.total_qr,
          noOfONDCQR: row.ondc_rides,
          isAvailable: true
        };
        if (idx < 0) {
          storedArchive.push(authoritativeRow);
        } else {
          // Authoritative Supabase row always supersedes stale localStorage cache
          storedArchive[idx] = { ...storedArchive[idx], ...authoritativeRow };
        }
      });
    }
  } catch (err) {
    // silent fallback to local archive
  }

  // 4. Construct complete continuous window from (days - 1) days ago up to Today (0)
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const dateStr = getISTDate(i);
    const found = storedArchive.find(item => item.date === dateStr);

    if (found && (found.total_tickets > 0 || found.totalTickets > 0)) {
      result.push({
        ...found,
        isAvailable: true,
        daysAgo: i,
        label: i === 0 ? 'Today' : i === 1 ? 'Yesterday' : i === 2 ? 'Day before Yesterday' : `${i}d ago`,
        status: i === 0 ? 'Live Feed (Today)' : (found.updated_slot === 'dayclose' ? 'Verified Dayclose' : (i === 1 ? 'Verified (Yesterday)' : 'Archived'))
      });
    } else {
      // Prior days that have not been captured yet
      result.push({
        date: dateStr,
        daysAgo: i,
        isAvailable: false,
        status: 'Not Available',
        label: i === 0 ? 'Today' : i === 1 ? 'Yesterday' : i === 2 ? 'Day before Yesterday' : `${i}d ago`,
        total_tickets: null,
        totalTickets: null,
        ncmc_cards: null,
        noOfNCMCcard: null,
        total_qr: null,
        noOfTotal_QR: null,
        ondc_rides: null,
        noOfONDCQR: null,
        reason: 'No snapshot stored for this date'
      });
    }
  }

  return result;
}

/**
 * Fetch multi-day historical archive for an explicit custom IST date range [fromDateStr, toDateStr]
 */
export async function fetchHistoricalDateRange(fromDateStr, toDateStr) {
  if (!fromDateStr || !toDateStr) return [];
  const startStr = fromDateStr <= toDateStr ? fromDateStr : toDateStr;
  const endStr = fromDateStr <= toDateStr ? toDateStr : fromDateStr;
  const todayStr = getISTDate(0);

  const storedArchive = getLocalDailyArchive();

  try {
    const { data, error } = await supabase
      .from('cmrl_daily_snapshots')
      .select('date, total_tickets, ncmc_cards, total_qr, ondc_rides, parking_summary, updated_slot, created_at')
      .gte('date', startStr)
      .lte('date', endStr)
      .order('date', { ascending: true })
      .limit(366);

    if (!error && Array.isArray(data)) {
      data.forEach(row => {
        const idx = storedArchive.findIndex(e => e.date === row.date);
        const authoritativeRow = {
          ...row,
          totalTickets: row.total_tickets,
          noOfNCMCcard: row.ncmc_cards,
          noOfTotal_QR: row.total_qr,
          noOfONDCQR: row.ondc_rides,
          isAvailable: true
        };
        if (idx < 0) {
          storedArchive.push(authoritativeRow);
        } else {
          storedArchive[idx] = { ...storedArchive[idx], ...authoritativeRow };
        }
      });
    }
  } catch (err) {
    // fallback to local archive
  }

  const result = [];
  const cursor = new Date(`${startStr}T00:00:00Z`);
  const endDt = new Date(`${endStr}T00:00:00Z`);
  const todayDt = new Date(`${todayStr}T00:00:00Z`);
  let guard = 0;

  while (cursor <= endDt && guard < 366) {
    guard++;
    const dateStr = cursor.toISOString().slice(0, 10);
    const daysAgo = Math.round((todayDt - cursor) / (24 * 60 * 60 * 1000));
    const found = storedArchive.find(item => item.date === dateStr);
    const label =
      daysAgo === 0
        ? 'Today'
        : daysAgo === 1
        ? 'Yesterday'
        : daysAgo === 2
        ? 'Day before Yesterday'
        : daysAgo > 0
        ? `${daysAgo}d ago`
        : dateStr;

    if (found && (found.total_tickets > 0 || found.totalTickets > 0)) {
      result.push({
        ...found,
        isAvailable: true,
        daysAgo,
        label,
        status:
          daysAgo === 0
            ? 'Live Feed (Today)'
            : found.updated_slot === 'dayclose'
            ? 'Verified Dayclose'
            : daysAgo === 1
            ? 'Verified (Yesterday)'
            : 'Archived'
      });
    } else {
      result.push({
        date: dateStr,
        daysAgo,
        isAvailable: false,
        status: 'Not Available',
        label,
        total_tickets: null,
        totalTickets: null,
        ncmc_cards: null,
        noOfNCMCcard: null,
        total_qr: null,
        noOfTotal_QR: null,
        ondc_rides: null,
        noOfONDCQR: null,
        reason: 'No snapshot stored for this date'
      });
    }

    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return result;
}

/**
 * Fetch complete telemetry snapshot for a single specific date (for Inspect Popup & Date Picker)
 */
export async function fetchSnapshotByDate(dateStr) {
  if (!dateStr || dateStr <= '2020-01-01') return null;
  try {
    const { data, error } = await supabase
      .from('cmrl_daily_snapshots')
      .select('date, total_tickets, ncmc_cards, total_qr, ondc_rides, ticket_breakdown, hourly_data, station_data, parking_summary, updated_slot, created_at')
      .eq('date', dateStr)
      .maybeSingle();

    if (error || !data) return null;
    return data;
  } catch (err) {
    console.warn('[Supabase Sync] Failed to fetch snapshot for date:', dateStr, err);
    return null;
  }
}

/**
 * Baseline telemetry payload for instant 0ms mount on fresh/incognito browsers
 */
export function getInitialBaselineTelemetry(dateIndex = 0) {
  if (dateIndex === 0 && isOvernightResetWindow()) {
    const zeroed = getZeroedOvernightTelemetry();
    return {
      ...zeroed,
      parkingSummary: getFallbackParkingSummary(),
      parkingStations: getFallbackParkingStations(),
      parkingHourly: getFallbackParkingHourly(),
      parkingAvailability: OFFICIAL_PARKING_AREAS_FALLBACK,
      historyData: []
    };
  }
  return {
    ticketData: dateIndex === 0 ? getFallbackTicketCountsToday() : getFallbackTicketCountsYesterday(),
    hourlyData: getFallbackHourly(),
    stationData: getFallbackStationData(),
    phpdtData: getFallbackPHPDT(),
    parkingSummary: getFallbackParkingSummary(),
    parkingStations: getFallbackParkingStations(),
    parkingHourly: getFallbackParkingHourly(),
    parkingAvailability: OFFICIAL_PARKING_AREAS_FALLBACK,
    historyData: []
  };
}

// Fallback Parking Data
function getFallbackParkingSummary() {
  return {
    totalVehicles: 20077,
    twoWheeler: 17717,
    threeWheeler: 1601,
    fourWheeler: 1600,
    sixWheeler: 5,
    eightWheeler: 0,
    eTwoWheeler: 638,
    eFourWheeler: 54,
    hTwoWheeler: 58,
    hFourWheeler: 4
  };
}

function getFallbackParkingStations() {
  return [
    {
      line: "01",
      categories: [
        'Wimco Nagar Depot Metro', 'Wimco Nagar Metro', 'Thiruvotriyur Metro',
        'Kaladipet Metro', 'Tollgate Metro', 'New Washermenpet Metro',
        'Sir Theagaraya College Metro', 'Washermanpet Metro', 'Mannadi Metro',
        'High Court Metro', 'Puratchi Thalaivar Dr. M.G. Ramachandran Central',
        'Government Estate Metro', 'LIC Metro', 'Thousand Light Metro',
        'AG-DMS Metro', 'Teynampet Metro', 'Nandanam Metro', 'Saidapet Metro',
        'Little Mount Metro', 'Guindy Metro', 'Alandur Metro', 'Meenambakkam Metro',
        'Chennai International Airport Metro'
      ],
      series: [
        { name: "Bike", data: [785, 148, 106, 197, 257, 74, 237, 375, 246, 726, 151, 89, 220, 91, 70, 150, 22, 103, 228, 1003, 800, 778, 950] },
        { name: "Car", data: [45, 12, 8, 14, 18, 5, 22, 35, 19, 95, 24, 11, 48, 15, 8, 22, 4, 18, 32, 185, 140, 165, 320] },
        { name: "e-Two Wheeler", data: [18, 4, 2, 6, 8, 2, 8, 14, 6, 28, 5, 2, 9, 3, 2, 5, 1, 3, 7, 34, 28, 25, 40] },
        { name: "e-Four Wheeler", data: [2, 0, 0, 1, 1, 0, 1, 3, 1, 6, 2, 0, 3, 1, 0, 1, 0, 1, 2, 9, 7, 6, 15] },
        { name: "Total Vehicles", data: [850, 164, 116, 218, 284, 81, 268, 427, 272, 855, 182, 102, 280, 110, 80, 178, 27, 125, 269, 1231, 975, 974, 1325] }
      ]
    },
    {
      line: "02",
      categories: [
        'Puratchi Thalaivar Dr. M.G. Ramachandran Central', 'Nehru Park Metro',
        'Kilpauk Metro', 'Pachaiyappas College Metro', 'Shenoy Nagar Metro',
        'Anna Nagar East Metro', 'Anna Nagar Tower Metro', 'Thirumangalam Metro',
        'Koyambedu Metro', 'CMBT Metro', 'Arumbakkam Metro', 'Vadapalani Metro',
        'Ashok Nagar Metro', 'Ekkattuthangal Metro', 'Alandur Metro', 'St. Thomas Mount Metro'
      ],
      series: [
        { name: "Bike", data: [726, 85, 120, 145, 310, 420, 680, 950, 1120, 1340, 210, 890, 620, 340, 800, 910] },
        { name: "Car", data: [95, 14, 22, 28, 65, 88, 140, 210, 240, 290, 35, 180, 110, 62, 140, 175] },
        { name: "e-Two Wheeler", data: [28, 3, 4, 5, 11, 15, 24, 38, 42, 55, 7, 32, 21, 12, 28, 35] },
        { name: "e-Four Wheeler", data: [6, 1, 1, 2, 4, 5, 8, 12, 15, 18, 2, 10, 7, 3, 7, 9] },
        { name: "Total Vehicles", data: [855, 103, 147, 180, 390, 528, 852, 1210, 1417, 1703, 254, 1112, 758, 417, 975, 1129] }
      ]
    },
    {
      line: "04",
      categories: [
        'Poonamallee Bypass Metro',
        'Poonamallee Government Hospital Metro',
        'Karayanchavadi Metro',
        'Kumananchavadi Metro',
        'Kattupakkam Metro',
        'Iyyapanthangal Metro',
        'Thelliyaragaram Metro',
        'Porur Junction Metro'
      ],
      series: [
        { name: "Bike", data: [415, 91, 96, 87, 138, 150, 35, 183] },
        { name: "Car", data: [43, 0, 0, 0, 20, 0, 13, 0] },
        { name: "e-Two Wheeler", data: [13, 4, 0, 5, 5, 2, 4, 5] },
        { name: "e-Four Wheeler", data: [1, 0, 0, 0, 0, 0, 0, 0] },
        { name: "Total Vehicles", data: [474, 95, 96, 92, 163, 153, 52, 188] }
      ]
    }
  ];
}

function getFallbackParkingHourly() {
  const cats = ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
  const total = [210, 180, 150, 140, 220, 540, 1280, 3120, 5840, 8200, 9400, 9950, 10200, 9800, 9600, 10100, 11400, 12100, 10900, 7400, 3800];
  return {
    categories: cats,
    series: [
      { name: 'Total Vehicles', data: total },
      { name: 'Bike', data: total.map(v => Math.round(v * 0.88)) },
      { name: 'Car', data: total.map(v => Math.round(v * 0.08)) }
    ]
  };
}

function getFallbackTicketCountsToday() {
  return {
    totalTickets: 184520,
    noOfSVC: 0,
    noOfNCMCcard: 98450,
    noOfMobileQR: 3120,
    noOfStaticQR: 3200,
    noOfPaperQR: 28400,
    noOfPaytmQR: 5100,
    noOfWhatsAppQR: 5240,
    noOfPhonePeQR: 3180,
    noOfTotal_QR: 81200,
    totalCards: 0,
    noOfRedBusQR: 512,
    noOfRapidoQR: 14200,
    noOfJusPayQR: 110,
    noOfONDCQR: 22400,
    noOfSVP: 2850,
    noOfEventQR: 0,
    noOfUberQR: 7578,
    noOfCumtaQR: 7200,
    noOfMilesKilometer: 0,
    noOfUTPQR: 0,
    noOfTVM: 145,
    noOfPromotionalRideQR: 0
  };
}

function getFallbackTicketCountsYesterday() {
  return {
    totalTickets: 376750,
    noOfSVC: 0,
    noOfNCMCcard: 210065,
    noOfMobileQR: 5891,
    noOfStaticQR: 6196,
    noOfPaperQR: 61085,
    noOfPaytmQR: 10200,
    noOfWhatsAppQR: 13371,
    noOfPhonePeQR: 6707,
    noOfTotal_QR: 166685,
    totalCards: 0,
    noOfRedBusQR: 1072,
    noOfRapidoQR: 29273,
    noOfJusPayQR: 174,
    noOfONDCQR: 42882,
    noOfSVP: 6081,
    noOfEventQR: 0,
    noOfUberQR: 12363,
    noOfCumtaQR: 14166,
    noOfMilesKilometer: 0,
    noOfUTPQR: 0,
    noOfTVM: 106,
    noOfPromotionalRideQR: 0
  };
}

function getFallbackHourly() {
  const cats = [];
  const total = [42, 12, 11, 2, 569, 2163, 5367, 10645, 25569, 44194, 28771, 15028, 14070, 16217, 24500, 36800, 34200, 22100];
  for (let h = 0; h < total.length; h++) {
    cats.push(`2026-11-19T${String(h + 5).padStart(2, '0')}:00:00.000Z`);
  }
  return {
    categories: cats,
    series: [
      { name: 'Total', data: total },
      { name: 'Singara Chennai Card', data: total.map(v => Math.round(v * 0.55)) },
      { name: 'Paper QR', data: total.map(v => Math.round(v * 0.16)) },
      { name: 'ONDC QR', data: total.map(v => Math.round(v * 0.12)) }
    ]
  };
}

function getFallbackStationData() {
  return [
    {
      line: "01",
      categories: [
        'Wimco Nagar Depot', 'Wimco Nagar', 'Thiruvottiyur', 'Thiruvottiyur Theradi',
        'Kaladipet', 'Tollgate', 'New Washermanpet', 'Tondiarpet', 'Sir Theagaraya College',
        'Washermanpet', 'Mannadi', 'High Court', 'Puratchi Thalaivar Dr. M.G. Ramachandran Central',
        'Government Estate', 'LIC', 'Thousand Lights', 'AG-DMS', 'Teynampet', 'Nandanam',
        'Saidapet', 'Little Mount', 'Guindy', 'Alandur', 'OTA - Nanganallur Road',
        'Meenambakkam', 'Chennai International Airport'
      ],
      series: [
        {
          name: "Total",
          data: [1769, 1968, 1278, 1588, 1407, 760, 1336, 2160, 1929, 2903, 2947, 7391, 14532, 4974, 6915, 10798, 5609, 5547, 1799, 3013, 4219, 7151, 9149, 1878, 2315, 6836]
        }
      ]
    },
    {
      line: "02",
      categories: ['Chennai Central', 'Egmore', 'Nehru Park', 'Kilpauk', 'Pachaiyappa College', 'Shenoy Nagar', 'Anna Nagar East', 'Anna Nagar Tower', 'Thirumangalam', 'Koyambedu', 'CMBT', 'Arumbakkam', 'Vadapalani', 'Ashok Nagar', 'Ekkattuthangal', 'Alandur', 'St. Thomas Mount'],
      series: [
        {
          name: "Total",
          data: [12400, 8100, 2100, 3400, 2900, 4100, 5200, 6100, 9200, 7800, 11400, 3200, 8900, 5400, 4800, 8600, 7100]
        }
      ]
    },
    {
      line: "04",
      categories: [
        'Poonamallee Bypass',
        'Poonamallee Bus Stand',
        'Poonamallee Government Hospital',
        'Karayanchavadi',
        'Kumananchavadi',
        'Kattupakkam',
        'Iyappanthangal',
        'Thelliyaragaram',
        'Porur Bypass',
        'Porur Junction',
        'Vadapalani'
      ],
      series: [
        {
          name: "Total",
          data: [1401, 731, 203, 323, 384, 222, 393, 522, 208, 946, 916]
        }
      ]
    }
  ];
}

function getFallbackPHPDT() {
  return {
    saPtoSWDViewModel: [{
      transfromdate: "2026-11-18T19:00:00",
      transtodate: "2026-11-18T20:00:00",
      saP_SME: 617, smE_SOT: 882, soT_SAL1: 946, saL1_SGU: 1938, sgU_SLM: 2964,
      slM_SSA: 3503, ssA_SCR: 3689, scR_STE: 5611, stE_SGM: 5825, sgM_STL: 5946,
      stL_SLI: 6888, slI_SGE: 7017, sgE_SCC1: 6634, scC1_SHC: 7681, shC_SMA: 8039,
      smA_SWA: 7886, swA_STC: 6948, stC_STR: 6109, stR_SNW: 5253, snW_STG: 4605,
      stG_SKP: 4256, skP_STT: 3415, stT_STV: 2436, stV_SWN: 1734, swN_SWD: 783
    }],
    swDtoSAPViewModel: [{
      transfromdate: "2026-11-18T09:00:00",
      transtodate: "2026-11-18T10:00:00",
      swD_SWN: 1492, swN_STV: 2314, stV_STT: 3051, stT_SKP: 4002, skP_STG: 4923,
      stG_SNW: 5375, snW_STR: 6114, stR_STC: 7122, stC_SWA: 7875, swA_SMA: 9353,
      smA_SHC: 9575, shC_SCC1: 8952, scC1_SGE: 14135, sgE_SLI: 13804, slI_STL: 12407,
      stL_SGM: 9512, sgM_STE: 8667, stE_SCR: 7166, scR_SSA: 6639, ssA_SLM: 6190,
      slM_SGU: 5075, sgU_SAL1: 3727, saL1_SOT: 3763, soT_SME: 1612, smE_SAP: 1145
    }],
    scCtoSMMViewModel: [{
      transfromdate: "2026-11-18T09:00:00",
      transtodate: "2026-11-18T10:00:00",
      scC2_SEG: 3481, seG_SNP: 3712, snP_SKM: 3760, skM_SPC: 4018, spC_SSN: 3880,
      ssN_SAE: 3832, saE_SAT: 3855, saT_STI: 3818, stI_SKO: 2527, skO_SCM: 2194,
      scM_SAR: 2214, saR_SVA: 2147, svA_SAN: 2690, saN_SSI: 2682, ssI_SAL2: 3264,
      saL2_SMM: 1328
    }],
    smMtoSCCViewModel: [{
      transfromdate: "2026-11-18T09:00:00",
      transtodate: "2026-11-18T10:00:00",
      smM_SAL2: 1328, saL2_SSI: 3264, ssI_SAN: 2682, saN_SVA: 2690, svA_SAR: 2147,
      saR_SCM: 2214, scM_SKO: 2194, skO_STI: 2527, stI_SAT: 3818, saT_SAE: 3855,
      saE_SSN: 3832, ssN_SPC: 3880, spC_SKM: 4018, skM_SNP: 3760, snP_SEG: 3712,
      seG_SCC2: 3481
    }],
    poBtoSVAViewModel: [{
      transfromdate: "2026-11-18T09:00:00",
      transtodate: "2026-11-18T10:00:00",
      poB_POO: 406, poO_MUL: 601, muL_KAC: 721, kaC_KUC: 865, kuC_KPM: 990,
      kpM_IYP: 1099, iyP_THL: 1237, thL_PBP: 1236, pbP_PRJ: 1249, prJ_SVA4: 1343
    }],
    svAtoPOBViewModel: [{
      transfromdate: "2026-11-18T19:00:00",
      transtodate: "2026-11-18T20:00:00",
      svA4_PRJ: 1343, prJ_PBP: 1249, pbP_THL: 1236, thL_IYP: 1237, iyP_KPM: 1099,
      kpM_KUC: 990, kuC_KAC: 865, kaC_MUL: 721, muL_POO: 601, poO_POB: 406
    }]
  };
}
