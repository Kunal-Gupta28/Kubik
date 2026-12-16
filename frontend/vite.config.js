import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,          // build ke baad browser me automatically khulega
      filename: 'dist/stats.html',
      gzipSize: true,      // actual download size dikhega
      brotliSize: true,    // compressed size bhi
    }),
  ],
})
