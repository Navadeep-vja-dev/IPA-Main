import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bind to all interfaces so the dev server is reachable on the local network
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
})
