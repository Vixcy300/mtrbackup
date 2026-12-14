// Persistent Telemetry Cache & Rate Limiting Service for Chennai Metro Rail
// Enforces:
// 1. Instant 0ms dashboard render from localStorage
// 2. Strict 15-minute client-side caching (no repetitive network calls on page loads)
// 3. Rate-limited Hard API Request with server log acknowledgement and 5-min cooldown lockout

const CACHE_KEY = 'cmrl_telemetry_cache_v2';
const COOLDOWN_KEY = 'cmrl_hard_request_cooldown_v2';
const AUDIT_LOG_KEY = 'cmrl_telemetry_audit_log_v2';

export const FIFTEEN_MINUTES_MS = 15 * 60 * 1000; // 900,000 ms
export const HARD_REQUEST_COOLDOWN_MS = 5 * 60 * 1000; // 300,000 ms (5 minutes lockout)
// Cron starts at :00, :15, :30, :45 and takes ~8-10s to finish writing to Supabase
export const CRON_SETTLE_OFFSET_MS = 15 * 1000; // 15 seconds past each 15-min mark

/**
 * Retrieve cached telemetry payload synchronously from localStorage
 */
export function getCachedTelemetry() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.timestamp || !parsed.data) return null;
    return parsed;
  } catch (err) {
    console.warn('[TelemetryCache] Failed to read cached telemetry:', err);
    return null;
  }
}

/**
 * Save telemetry payload to localStorage with current timestamp
 */
export function saveCachedTelemetry(data) {
  if (!data) return;
  try {
    const record = {
      timestamp: Date.now(),
      lastFetchIso: new Date().toISOString(),
      cacheDurationMs: FIFTEEN_MINUTES_MS,
      data
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(record));
  } catch (err) {
    console.warn('[TelemetryCache] Failed to save telemetry cache:', err);
  }
}

/**
 * Calculate the centralized 15-minute clock grid slot.
 * All users worldwide align to the exact same wall-clock marks:
 * :00, :15, :30, :45 of every hour.
 * 
 * - If User A opens 10 mins before :15 -> 10 mins remaining
 * - If User B opens 5 mins before :15  -> 5 mins remaining
 * - At :15:00 both sync together
 */
export function getCentralizedSyncSlot() {
  const nowMs = Date.now();
  const now = new Date(nowMs);
  const mins = now.getMinutes();

  const currentSlotIndex = Math.floor(mins / 15); // 0 (:00-:15), 1 (:15-:30), 2 (:30-:45), 3 (:45-:00)
  const nextSlotMinutes = (currentSlotIndex + 1) * 15;

  // Most recent :00:15 / :15:15 / :30:15 / :45:15 settle boundary in the past
  const shiftedMs = nowMs - CRON_SETTLE_OFFSET_MS;
  const latestSettleBoundaryMs = Math.floor(shiftedMs / FIFTEEN_MINUTES_MS) * FIFTEEN_MINUTES_MS + CRON_SETTLE_OFFSET_MS;
  const nextTargetMs = latestSettleBoundaryMs + FIFTEEN_MINUTES_MS;

  const elapsedMsInSlot = Math.max(0, nowMs - latestSettleBoundaryMs);
  const remainingMs = Math.max(250, nextTargetMs - nowMs);
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const nextTarget = new Date(nextTargetMs);

  return {
    slotNumber: currentSlotIndex + 1,
    currentSlotName: `:${String(currentSlotIndex * 15).padStart(2, '0')} - :${String((nextSlotMinutes % 60) === 0 ? 0 : nextSlotMinutes).padStart(2, '0')}`,
    latestSettleBoundaryMs,
    remainingMs,
    remainingSeconds,
    formattedTarget: nextTarget.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }),
    elapsedMsInSlot,
    elapsedPercent: Math.min(100, (elapsedMsInSlot / FIFTEEN_MINUTES_MS) * 100)
  };
}

/**
 * Check if cached data was already fetched AFTER the latest :00:15/:15:15/:30:15/:45:15 cron settle mark
 */
export function isCacheFresh(maxAgeMs = FIFTEEN_MINUTES_MS) {
  const cached = getCachedTelemetry();
  if (!cached || !cached.timestamp) return false;
  const { latestSettleBoundaryMs } = getCentralizedSyncSlot();
  return cached.timestamp >= latestSettleBoundaryMs && (Date.now() - cached.timestamp) < maxAgeMs;
}

/**
 * Detailed cache status diagnostic
 */
export function getCacheStatus(maxAgeMs = FIFTEEN_MINUTES_MS) {
  const centralSlot = getCentralizedSyncSlot();
  const cached = getCachedTelemetry();
  if (!cached || !cached.timestamp) {
    return {
      hasCache: false,
      timestamp: null,
      ageMs: 0,
      remainingMs: centralSlot.remainingMs,
      remainingSeconds: centralSlot.remainingSeconds,
      isFresh: false,
      sizeKb: 0,
      formattedTime: 'Synced from Database',
      centralSlot
    };
  }

  const ageMs = Math.max(0, Date.now() - cached.timestamp);
  const remainingMs = centralSlot.remainingMs;
  const isFresh = cached.timestamp >= centralSlot.latestSettleBoundaryMs && ageMs < maxAgeMs;

  let sizeKb = 0;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) sizeKb = Math.round((raw.length * 2) / 1024);
  } catch (e) {
    // Ignore
  }

  return {
    hasCache: true,
    timestamp: cached.timestamp,
    lastFetchIso: cached.lastFetchIso,
    ageMs,
    remainingMs,
    remainingSeconds: centralSlot.remainingSeconds,
    isFresh,
    sizeKb,
    formattedTime: new Date(cached.timestamp).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }),
    centralSlot
  };
}

/**
 * Hard API Request Cooldown status
 */
export function getHardRequestCooldown() {
  try {
    const raw = localStorage.getItem(COOLDOWN_KEY);
    if (!raw) return { isLocked: false, remainingMs: 0, remainingSeconds: 0 };
    const parsed = JSON.parse(raw);
    const lockedUntil = parsed.lockedUntil || 0;
    const remainingMs = Math.max(0, lockedUntil - Date.now());
    const isLocked = remainingMs > 0;
    return {
      isLocked,
      remainingMs,
      remainingSeconds: Math.ceil(remainingMs / 1000)
    };
  } catch (e) {
    return { isLocked: false, remainingMs: 0, remainingSeconds: 0 };
  }
}

/**
 * Apply cooldown lockout for Hard API requests (defaults to 5 minutes)
 */
export function setHardRequestCooldown(durationMs = HARD_REQUEST_COOLDOWN_MS) {
  try {
    const record = {
      lockedUntil: Date.now() + durationMs,
      appliedAt: new Date().toISOString(),
      durationMs
    };
    localStorage.setItem(COOLDOWN_KEY, JSON.stringify(record));
  } catch (e) {
    console.warn('[TelemetryCache] Failed to set cooldown:', e);
  }
}

/**
 * Audit Log helper: records all network hits and cache events
 */
export function addAuditLogEntry({ type, status = 'Success', details = '', recordsCount = null }) {
  try {
    const raw = localStorage.getItem(AUDIT_LOG_KEY);
    const log = raw ? JSON.parse(raw) : [];

    const entry = {
      id: `req_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      timeFormatted: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }),
      type, // '15-Min Auto Sync', 'Hard API Request (User Forced)', 'Instant Cache Mount (0ms)'
      status,
      details,
      recordsCount
    };

    log.unshift(entry);
    // Keep last 40 entries
    if (log.length > 40) log.length = 40;

    localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(log));
    return entry;
  } catch (e) {
    console.warn('[TelemetryCache] Failed to record audit log:', e);
    return null;
  }
}

/**
 * Retrieve the audit log entries
 */
export function getAuditLog() {
  try {
    const raw = localStorage.getItem(AUDIT_LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Clear cached telemetry
 */
export function clearTelemetryCache() {
  try {
    localStorage.removeItem(CACHE_KEY);
    addAuditLogEntry({
      type: 'Cache Purged',
      status: 'Reset',
      details: 'Local telemetry cache cleared by user.'
    });
    return true;
  } catch (e) {
    return false;
  }
}
