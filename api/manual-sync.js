import { executeSync, getSupabaseAdmin } from './_lib/syncCore.js';
import { verifyAdminRequest } from './_lib/adminSecurity.js';

export const config = {
  maxDuration: 30
};

const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes server-side shared rate limit

/**
 * Public Manual Sync Endpoint: Triggered from Settings view
 * Needs NO client secrets, but enforces a strict server-side 5-minute shared rate limit.
 */
export default async function handler(req, res) {
  // 1. Restrict CORS to trusted origins
  const allowedOrigins = [
    'https://your-site.example.com',
    'http://localhost:5173',
    'http://localhost:3000'
  ];
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 2. State-changing requests must be POST only (Reject GET to prevent bot/crawler triggers)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Manual synchronization requires POST.' });
  }

  // 3. Require Admin Authorization (timing-safe + brute-force protected)
  const auth = verifyAdminRequest(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  // Restrict dateIndex to 0 (today) or 1 (yesterday)
  const queryDate = (req.query?.date || '').toLowerCase();
  const dateIndex = queryDate === 'yesterday' ? 1 : 0;

  try {
    const supabase = getSupabaseAdmin();

    // 1. Check Server-Side Cooldown Lock
    const { data: lockRow } = await supabase
      .from('cmrl_daily_snapshots')
      .select('ticket_breakdown, created_at')
      .eq('date', '1970-01-01')
      .maybeSingle();

    const lastManualAt = lockRow?.ticket_breakdown?.last_manual_at
      ? new Date(lockRow.ticket_breakdown.last_manual_at).getTime()
      : 0;

    const elapsedMs = Date.now() - lastManualAt;
    if (elapsedMs < COOLDOWN_MS) {
      const remainingSeconds = Math.ceil((COOLDOWN_MS - elapsedMs) / 1000);
      return res.status(429).json({
        error: `Server-side cooldown active. Next manual sync available in ${remainingSeconds}s.`,
        remainingSeconds,
        cooldownMs: COOLDOWN_MS
      });
    }

    // 2. Claim lock immediately before execution
    const nowIso = new Date().toISOString();
    await supabase.from('cmrl_daily_snapshots').upsert({
      date: '1970-01-01',
      total_tickets: 0,
      ticket_breakdown: { last_manual_at: nowIso },
      created_at: lockRow?.created_at || nowIso,
      updated_slot: 'manual_lock'
    }, { onConflict: 'date' });

    // 3. Execute synchronization with upstream CMRL servers
    const syncResult = await executeSync({
      dateIndex,
      slot: 'manual',
      autoHealYesterday: true
    });

    if (!syncResult.ok) {
      return res.status(syncResult.status || 502).json({
        error: syncResult.error || 'Failed to sync with upstream CMRL servers.'
      });
    }

    return res.status(200).json({
      success: true,
      skipped: Boolean(syncResult.skipped),
      reason: syncResult.reason || null,
      message: syncResult.skipped
        ? `Manual sync skipped for ${syncResult.date}: ${syncResult.reason}`
        : `Database successfully synchronized from CMRL production servers for ${syncResult.date}`,
      date: syncResult.date,
      total_tickets: syncResult.total_tickets,
      updated_at: syncResult.updated_at
    });
  } catch (err) {
    console.error('[Manual Sync API] Execution error:', err.message);
    return res.status(500).json({ error: err.message || 'Internal server error during manual sync.' });
  }
}
