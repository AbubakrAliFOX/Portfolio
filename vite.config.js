import { defineConfig } from 'vite'

// https://vitejs.dev/config/
// Static single-page site — no framework. index.html is the entry.
export default defineConfig({
  build: {
    outDir: 'dist',
  },
})
