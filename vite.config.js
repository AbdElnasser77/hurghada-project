import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative paths so the build works at a domain root or in a subfolder (GitHub Pages).
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
