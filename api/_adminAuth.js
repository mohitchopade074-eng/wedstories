import crypto from 'node:crypto';

export const SESSION_COOKIE_NAME = 'wedstories_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function sha256Buffer(value) {
  return crypto.createHash('sha256').update(String(value || '')).digest();
}

function safeEqualString(a, b) {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

export function getAdminConfig(env = process.env) {
  const username = (env.ADMIN_USERNAME || '').trim();
  const password = env.ADMIN_PASSWORD || '';
  const secret =
    (env.ADMIN_SESSION_SECRET || '').trim() ||
    (username && password
      ? crypto
          .createHash('sha256')
          .update(`ws-session:${username}:${password}`)
          .digest('hex')
      : '');

  return {
    configured: Boolean(username && password && secret),
    username,
    password,
    secret
  };
}

export function parseCookies(cookieHeader = '') {
  return String(cookieHeader)
    .split(';')
    .reduce((acc, part) => {
      const idx = part.indexOf('=');
      if (idx === -1) return acc;
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      if (key) {
        try {
          acc[key] = decodeURIComponent(val);
        } catch {
          acc[key] = val;
        }
      }
      return acc;
    }, {});
}

export function createSessionToken(username, secret) {
  const payload = Buffer.from(
    JSON.stringify({
      user: username,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

export function verifySessionToken(token, secret) {
  if (!token || !secret || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url');

  if (!safeEqualString(sigB64, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    );
    if (!parsed?.user || !parsed?.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function verifyCredentials(inputUser, inputPass, env = process.env) {
  const cfg = getAdminConfig(env);
  if (!cfg.configured) {
    return { ok: false, reason: 'not_configured' };
  }

  const userOk = safeEqualString(String(inputUser || '').trim(), cfg.username);
  const passOk = safeEqualString(String(inputPass || ''), cfg.password);

  if (!userOk || !passOk) {
    return { ok: false, reason: 'invalid_credentials' };
  }

  return { ok: true, username: cfg.username, secret: cfg.secret };
}

export function getSessionFromRequest(req, env = process.env) {
  const cfg = getAdminConfig(env);
  if (!cfg.configured) {
    return { configured: false, authenticated: false, username: null };
  }
  const cookies = parseCookies(req.headers?.cookie);
  const token = cookies[SESSION_COOKIE_NAME];
  const session = verifySessionToken(token, cfg.secret);

  return {
    configured: true,
    authenticated: Boolean(session),
    username: session?.user || null
  };
}

export function buildSessionCookie(token, isHttps = true) {
  const secureFlag = isHttps ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(
    token
  )}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`;
}

export function buildClearSessionCookie(isHttps = true) {
  const secureFlag = isHttps ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`;
}
