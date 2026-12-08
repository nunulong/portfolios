import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 800,
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/ting-blog': {
        target: 'https://nunulong.github.io',
        changeOrigin: true,
      },
    },
  },
});
