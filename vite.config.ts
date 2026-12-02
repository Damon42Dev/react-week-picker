import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: fileURLToPath(new URL('./demo', import.meta.url)),
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  test: { root: '.', include: ['tests/**/*.test.ts'] },
});
