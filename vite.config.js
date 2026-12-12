import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';
import { answerRequest } from './api/ask.js';

export default defineConfig(({ mode }) => {
  return {
    plugins: [react(), {
      name: 'portfolio-assistant-api',
      configureServer(server) {
        server.middlewares.use('/api/ask', async (req, res) => {
          try {
            if (req.method === 'POST') {
              let body = '';
              for await (const chunk of req) {
                body += chunk;
                if (body.length > 4096) {
                  res.writeHead(413).end();
                  return;
                }
              }
              req.body = JSON.parse(body);
            }
            await answerRequest(req, {
              setHeader: (name, value) => res.setHeader(name, value),
              status(code) {
                res.statusCode = code;
                return this;
              },
              json(value) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(value));
              },
            }, loadEnv(mode, process.cwd(), 'OPENROUTER_'));
          } catch {
            res.writeHead(400).end();
          }
        });
      },
    }],
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test-setup.js',
    },
  };
});
