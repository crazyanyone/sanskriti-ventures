import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel serves from domain root. Override with VITE_BASE_PATH=/sanskriti-ventures/ for GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
})
