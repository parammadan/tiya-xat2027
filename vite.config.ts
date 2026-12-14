import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production builds are served from https://parammadan.github.io/tiya-xat2027/ (GitHub Pages project site).
// Build and preview use the /tiya-xat2027/ base; the dev server runs at /.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/tiya-xat2027/' : '/',
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: false, chunkSizeWarningLimit: 900 },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
}));
