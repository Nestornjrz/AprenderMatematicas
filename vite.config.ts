import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // GitHub Pages serves the app from this subfolder.
  base: '/AprenderMatematicas/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['{src,content}/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
});
