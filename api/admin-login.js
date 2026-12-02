import {
  buildSessionCookie,
  createSessionToken,
  verifyCredentials
} from './_adminAuth.js';

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const result = verifyCredentials(body?.username, body?.password);

    if (!result.ok) {
      if (result.reason === 'not_configured') {
        res.status(503).json({
          error:
            'Admin username and password are not configured yet. Set ADMIN_USERNAME and ADMIN_PASSWORD in Vercel Environment Variables.'
        });
        return;
      }
      res.status(401).json({ error: 'Invalid username or password.' });
      return;
    }

    const token = createSessionToken(result.username, result.secret);
    const proto = req.headers['x-forwarded-proto'] || 'https';
    res.setHeader('Set-Cookie', buildSessionCookie(token, proto === 'https'));
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ authenticated: true, username: result.username });
  } catch {
    res.status(400).json({ error: 'Invalid request body.' });
  }
}
