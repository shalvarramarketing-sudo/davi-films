import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' deixa o site funcionar em qualquer endereço (Vercel, subpasta, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
