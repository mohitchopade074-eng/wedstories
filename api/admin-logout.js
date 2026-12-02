import { buildClearSessionCookie } from './_adminAuth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const proto = req.headers['x-forwarded-proto'] || 'https';
  res.setHeader('Set-Cookie', buildClearSessionCookie(proto === 'https'));
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ authenticated: false });
}
