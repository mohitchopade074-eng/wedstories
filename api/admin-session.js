import { getSessionFromRequest } from './_adminAuth.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const session = getSessionFromRequest(req);
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(session);
}
