/**
 * Vercel Serverless Function: Decap CMS GitHub OAuth Initiation
 * Redirects the CMS admin popup to GitHub's OAuth authorization screen.
 *
 * Required Vercel Environment Variables:
 *   OAUTH_CLIENT_ID      - GitHub OAuth App Client ID
 *   OAUTH_CLIENT_SECRET  - GitHub OAuth App Client Secret (used in /api/callback)
 *   OAUTH_SCOPE          - Optional, defaults to "repo,user"
 */
import crypto from 'node:crypto';

export default function handler(req, res) {
  const clientId = process.env.OAUTH_CLIENT_ID;

  if (!clientId) {
    res.status(500).json({
      error:
        'Missing OAUTH_CLIENT_ID environment variable. Configure your GitHub OAuth App credentials in Vercel Project Settings.'
    });
    return;
  }

  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const protocol = req.headers['x-forwarded-proto'] || 'https';
  const redirectUri = `${protocol}://${host}/api/callback`;
  const scope = process.env.OAUTH_SCOPE || 'repo,user';
  const state = crypto.randomBytes(16).toString('hex');

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope,
    state
  });

  res.setHeader(
    'Set-Cookie',
    `decap_oauth_state=${state}; Path=/api; HttpOnly; SameSite=Lax; Secure; Max-Age=600`
  );
  res.writeHead(302, {
    Location: `https://github.com/login/oauth/authorize?${params.toString()}`
  });
  res.end();
}
