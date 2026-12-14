import { executeSync } from '../_lib/syncCore.js';

export const config = {
  maxDuration: 30
};

/**
 * Private Cron Endpoint: Triggered by scheduled background automation
 * Strictly secured: Requires Authorization: Bearer <CRON_SECRET> header.
 * No CORS headers. Rejects arbitrary dates.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 1. Strict Authorization check - Secret must be set in environment variables
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    console.error('[Cron API] CRON_SECRET is not configured in environment variables.');
    return res.status(500).json({ error: 'Server configuration error: CRON_SECRET is not set.' });
  }

  const authHeader = (req.headers['authorization'] || '').trim();
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : authHeader;
  if (!token || token !== cronSecret) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or missing authorization header.' });
  }

  // 2. Restrict date to today or yesterday only (prevent arbitrary dates)
  const queryDate = (req.query?.date || '').toLowerCase();
  let dateIndex = 0;

  if (queryDate === 'yesterday') {
    dateIndex = 1;
  } else if (queryDate && queryDate !== 'today' && queryDate !== 'live') {
    return res.status(400).json({ error: 'Invalid date parameter. Only "today" or "yesterday" are permitted.' });
  }

  try {
    const result = await executeSync({
      dateIndex,
      slot: req.query?.slot || 'fifteen_min',
      autoHealYesterday: dateIndex === 0
    });

    return res.status(result.status).json(result);
  } catch (err) {
    console.error('[Cron API] Unexpected execution error:', err.message);
    return res.status(500).json({ error: 'Internal server error during scheduled sync.' });
  }
}
