import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Determine the API key process.env value for the build
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  }
});