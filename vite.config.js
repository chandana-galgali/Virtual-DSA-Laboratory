import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the built site work from any folder,
// e.g. https://<username>.github.io/Virtual-DSA-Laboratory/
export default defineConfig({
  plugins: [react()],
  base: './',
});
