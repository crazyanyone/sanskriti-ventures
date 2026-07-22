import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project Pages URL: https://<user>.github.io/sanskriti-ventures/
export default defineConfig({
  plugins: [react()],
  base: '/sanskriti-ventures/',
})
