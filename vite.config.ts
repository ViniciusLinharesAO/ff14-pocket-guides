/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps assets working under a GitHub Pages project subpath
// (https://<user>.github.io/ff14-pocket-guides/) and in local previews.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    include: ['src/**/*.test.ts'],
  },
});
