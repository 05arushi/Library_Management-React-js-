// import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

 // https://vite.dev/config/

import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',  
        changeOrigin: true,
        secure: false,  // Use 'true' if using HTTPS on the backend
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
