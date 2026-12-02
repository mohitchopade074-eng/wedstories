import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  buildClearSessionCookie,
  buildSessionCookie,
  createSessionToken,
  getSessionFromRequest,
  verifyCredentials
} from './api/_adminAuth.js';
import { handleLocalCmsAction } from './api/_localCms.js';

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

function adminAndAuthPlugin(env) {
  const handleMiddleware = async (req, res, next) => {
    const rawUrl = req.url || '';
    const [pathname, query] = rawUrl.split('?');

    if (pathname === '/api/admin-session' && req.method === 'GET') {
      sendJson(res, 200, getSessionFromRequest(req, env));
      return;
    }

    if (pathname === '/api/admin-login' && req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        const result = verifyCredentials(body?.username, body?.password, env);
        if (!result.ok) {
          if (result.reason === 'not_configured') {
            sendJson(res, 503, {
              error:
                'Admin credentials are not configured. Set ADMIN_USERNAME and ADMIN_PASSWORD in .env.local (local) or Vercel Environment Variables (production).'
            });
            return;
          }
          sendJson(res, 401, { error: 'Invalid username or password.' });
          return;
        }
        const token = createSessionToken(result.username, result.secret);
        sendJson(
          res,
          200,
          { authenticated: true, username: result.username },
          { 'Set-Cookie': buildSessionCookie(token, false) }
        );
      } catch {
        sendJson(res, 400, { error: 'Invalid request body.' });
      }
      return;
    }

    if (pathname === '/api/admin-logout' && req.method === 'POST') {
      sendJson(
        res,
        200,
        { authenticated: false },
        { 'Set-Cookie': buildClearSessionCookie(false) }
      );
      return;
    }

    if (pathname === '/api/cms' && req.method === 'POST') {
      const session = getSessionFromRequest(req, env);
      if (!session.configured || !session.authenticated) {
        sendJson(res, 401, {
          error: 'Authentication required. Please sign in at /admin/.'
        });
        return;
      }
      try {
        const body = await readJsonBody(req);
        const data = await handleLocalCmsAction(process.cwd(), body);
        sendJson(res, 200, data);
      } catch (err) {
        sendJson(res, err.status || 500, {
          error: err.message || 'Local CMS error.'
        });
      }
      return;
    }

    if (pathname === '/admin') {
      res.writeHead(302, {
        Location: `/admin/${query ? `?${query}` : ''}`
      });
      res.end();
      return;
    }

    if (pathname === '/admin/') {
      req.url = `/admin/index.html${query ? `?${query}` : ''}`;
    }

    next();
  };

  return {
    name: 'admin-and-auth',
    configureServer(server) {
      server.middlewares.use(handleMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleMiddleware);
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') };

  return {
    plugins: [adminAndAuthPlugin(env), react(), tailwindcss()],
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
            icons: ['lucide-react']
          }
        }
      }
    }
  };
});
