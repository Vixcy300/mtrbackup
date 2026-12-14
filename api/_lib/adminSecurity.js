import crypto from 'crypto';

// In-memory brute-force protection for failed admin auth attempts (per IP)
const failedAttempts = new Map();
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function getConfiguredSecrets() {
  return [process.env.ADMIN_KEY, process.env.CRON_SECRET]
    .map(s => (s || '').trim())
    .filter(Boolean);
}

/**
 * Constant-time comparison of SHA-256 digests so secret length/prefix cannot leak via timing.
 */
function timingSafeMatch(candidate, target) {
  const h1 = crypto.createHash('sha256').update(candidate, 'utf8').digest();
  const h2 = crypto.createHash('sha256').update(target, 'utf8').digest();
  return crypto.timingSafeEqual(h1, h2);
}

/**
 * Verifies Admin Authorization header with brute-force lockout & timing-safe comparison.
 * Returns { ok: true, matchedSecret } or { ok: false, status, error }.
 */
export function verifyAdminRequest(req) {
  const secrets = getConfiguredSecrets();
  if (secrets.length === 0) {
    return {
      ok: false,
      status: 500,
      error: 'Server security configuration error: ADMIN_KEY or CRON_SECRET must be set.'
    };
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const record = failedAttempts.get(ip);

  if (record && record.count >= MAX_FAILED_ATTEMPTS && now - record.firstAt < LOCKOUT_WINDOW_MS) {
    const retrySec = Math.ceil((LOCKOUT_WINDOW_MS - (now - record.firstAt)) / 1000);
    return {
      ok: false,
      status: 429,
      error: `Too many failed login attempts. Try again in ${retrySec}s.`
    };
  }

  const authHeader = (req.headers['authorization'] || '').trim();
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (token) {
    for (const secret of secrets) {
      if (timingSafeMatch(token, secret)) {
        failedAttempts.delete(ip);
        return { ok: true, matchedSecret: secret };
      }
    }
  }

  // Record failed attempt
  if (!record || now - record.firstAt >= LOCKOUT_WINDOW_MS) {
    failedAttempts.set(ip, { count: 1, firstAt: now });
  } else {
    record.count += 1;
  }

  return {
    ok: false,
    status: 401,
    error: 'Unauthorized: Invalid or missing administrator passkey.',
    requiresAuth: true
  };
}

/**
 * End-to-End AES-256-GCM encryption using a 256-bit key derived from SHA-256(secret).
 * Produces { encrypted: true, alg: 'AES-256-GCM', iv, tag, ciphertext } in base64.
 */
export function encryptAdminPayload(payload, secret) {
  const key256 = crypto.createHash('sha256').update(secret, 'utf8').digest();
  const iv = crypto.randomBytes(12); // 96-bit NIST-recommended IV for GCM
  const cipher = crypto.createCipheriv('aes-256-gcm', key256, iv);

  const plaintext = JSON.stringify(payload);
  const encryptedBuf = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    encrypted: true,
    alg: 'AES-256-GCM',
    iv: iv.toString('base64'),
    tag: authTag.toString('base64'),
    ciphertext: encryptedBuf.toString('base64')
  };
}
