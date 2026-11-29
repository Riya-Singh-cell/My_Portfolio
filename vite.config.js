import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    // Use esbuild for CSS minification to avoid lightningcss native module issue
    cssMinify: 'esbuild',
  },
})
