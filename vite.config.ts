import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // GitHub Pages serves the app from this subfolder.
  base: '/AprenderMatematicas/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    // Vitest empties CSS files by default; contrast.test.ts reads the colours from this one.
    css: { include: /src\/index\.css/ },
    include: ['{src,content}/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
});
