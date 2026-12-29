import { fileURLToPath } from 'node:url';
import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';
import portfolio from './scripts/vite-plugin-portfolio.js';

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  // Preview like GitHub Pages: a folder's index.html, and a 404 for anything unknown.
  appType: isPreview ? 'mpa' : 'spa',
  // Code imports from "react" as usual; this swaps in Preact, which is much smaller.
  plugins: [preact(), portfolio()],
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
