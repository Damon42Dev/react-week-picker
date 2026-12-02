import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'demo',
  plugins: [react()],
  server: { port: 5173 },
  test: { root: '.', include: ['tests/**/*.test.ts'] },
});
