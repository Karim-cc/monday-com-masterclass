import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // This is CRITICAL for GitHub Pages. 
  // It matches your repo name: https://karim-cc.github.io/Moday.Dev/
  base: '/Moday.Dev/', 
});