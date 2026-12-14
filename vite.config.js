import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { pathToFileURL } from 'url';

/**
 * Dev-only middleware so /api/admin/metrics and /api/manual-sync
 * execute locally under `npm run dev` identically to Vercel Serverless Functions.
 */
function localVercelApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const syncEnvFromDotenv = () => {
        const env = loadEnv('development', process.cwd(), '');
        Object.entries(env).forEach(([k, v]) => {
          process.env[k] = v;
        });
      };

      syncEnvFromDotenv();

      const apiRoutes = {
        '/api/admin/metrics': './api/admin/metrics.js',
        '/api/manual-sync': './api/manual-sync.js',
        '/api/cron/sync': './api/cron/sync.js'
      };

      server.middlewares.use(async (req, res, next) => {
        const urlObj = new URL(req.url, 'http://localhost');
        const moduleRelPath = apiRoutes[urlObj.pathname];
        if (!moduleRelPath) return next();

        // Reload .env on each API request so edits to .env apply immediately without restarting Vite
        syncEnvFromDotenv();

        try {
          req.query = Object.fromEntries(urlObj.searchParams.entries());

          if (req.method === 'POST' || req.method === 'PUT') {
            const chunks = [];
            for await (const chunk of req) chunks.push(chunk);
            const raw = Buffer.concat(chunks).toString('utf8');
            try {
              req.body = raw ? JSON.parse(raw) : {};
            } catch {
              req.body = {};
            }
          }

          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (payload) => {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(payload));
            return res;
          };

          const absPath = path.resolve(process.cwd(), moduleRelPath);
          const mtime = fs.statSync(absPath).mtimeMs;
          const mod = await import(`${pathToFileURL(absPath).href}?t=${mtime}`);
          await mod.default(req, res);
        } catch (err) {
          console.error('[Local API Middleware] Error:', err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message }));
          }
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localVercelApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    port: 5173,
    host: true
  }
});
