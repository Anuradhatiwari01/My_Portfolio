import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    // Baked in at build time, not computed at page load — a "last
    // updated" that changes on every visit isn't actually telling you
    // when it was last updated. See src/vite-env.d.ts for the type decl,
    // and components/layout/Footer.tsx for where it's read.
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
});
