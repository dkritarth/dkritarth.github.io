import path from 'path';
import { execSync } from 'child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function getLastUpdated(): string {
  try {
    return execSync('git log -1 --format=%cI').toString().trim();
  } catch {
    return new Date().toISOString();
  }
}

export default defineConfig(() => {
    return {
      base: '/',
      server: {
        port: 3000,
        host: '0.0.0.0',
        // The Ask widget needs the Worker: run `npm run dev:worker` next to `npm run dev`.
        proxy: { '/api': 'http://127.0.0.1:8787' },
      },
      plugins: [react()],
      define: {
        __LAST_UPDATED__: JSON.stringify(getLastUpdated()),
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
