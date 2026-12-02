/**
 * Vercel Serverless Function: Decap CMS GitHub OAuth Callback
 * Exchanges the GitHub authorization code for an access token and passes it
 * back to the Decap CMS opener window via postMessage.
 */
function parseCookies(cookieHeader = '') {
  return cookieHeader.split(';').reduce((acc, part) => {
    const [key, ...rest] = part.trim().split('=');
    if (key) {
      acc[key] = decodeURIComponent(rest.join('='));
    }
    return acc;
  }, {});
}

function renderAuthResponse(provider, status, payload) {
  const safePayload = JSON.stringify(payload);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Authenticating...</title>
  </head>
  <body>
    <p>Completing authentication. You may close this window if it does not close automatically.</p>
    <script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(
            'authorization:${provider}:${status}:' + ${JSON.stringify(safePayload)},
            e.origin
          );
          window.removeEventListener('message', receiveMessage, false);
        }
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:${provider}', '*');
      })();
    </script>
  </body>
</html>`;
}

export default async function handler(req, res) {
  const { code, state, error, error_description: errorDescription } = req.query || {};

  if (error) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(400).send(
      renderAuthResponse('github', 'error', {
        error,
        message: errorDescription || 'GitHub authorization failed.'
      })
    );
    return;
  }

  const clientId = process.env.OAUTH_CLIENT_ID;
  const clientSecret = process.env.OAUTH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    res.status(500).send('Server OAuth configuration is incomplete.');
    return;
  }

  const cookies = parseCookies(req.headers.cookie);
  if (!state || !cookies.decap_oauth_state || cookies.decap_oauth_state !== state) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(403).send(
      renderAuthResponse('github', 'error', {
        error: 'invalid_state',
        message: 'OAuth state mismatch. Please retry signing in.'
      })
    );
    return;
  }

  if (!code) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(400).send(
      renderAuthResponse('github', 'error', {
        error: 'missing_code',
        message: 'Authorization code was not returned by GitHub.'
      })
    );
    return;
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code
      })
    });

    const data = await tokenRes.json();

    if (!tokenRes.ok || data.error || !data.access_token) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.status(401).send(
        renderAuthResponse('github', 'error', {
          error: data.error || 'token_exchange_failed',
          message: data.error_description || 'Could not retrieve access token.'
        })
      );
      return;
    }

    res.setHeader(
      'Set-Cookie',
      'decap_oauth_state=; Path=/api; HttpOnly; SameSite=Lax; Secure; Max-Age=0'
    );
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(
      renderAuthResponse('github', 'success', {
        token: data.access_token,
        provider: 'github'
      })
    );
  } catch (err) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(500).send(
      renderAuthResponse('github', 'error', {
        error: 'server_error',
        message: err.message || 'Unexpected error during token exchange.'
      })
    );
  }
}
