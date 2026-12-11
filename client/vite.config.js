import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // In local dev, /api calls go to the Node server.
    proxy: { '/api': process.env.API_PROXY || 'http://localhost:5001' },
  },
  preview: {
    proxy: { '/api': process.env.API_PROXY || 'http://localhost:5001' },
  },
})
