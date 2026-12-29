import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import portfolio from './scripts/vite-plugin-portfolio.js';

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  // Preview like GitHub Pages: a folder's index.html, and a 404 for anything unknown.
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), portfolio()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: 'dist',
    // Read by scripts/prerender.js to preload each page's own chunk.
    manifest: !isSsrBuild,
    // The SSR bundle is only used at build time, so it doesn't need public/.
    copyPublicDir: !isSsrBuild,
    assetsDir: 'build',
    chunkSizeWarningLimit: 600,
  },
}));
