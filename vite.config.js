import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base relative : le site fonctionne sur GitHub Pages quel que soit le nom du dépôt.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    chunkSizeWarningLimit: 600,
    // Three.js est volumineux : on le sépare pour que le reste du site s'affiche vite.
    rollupOptions: {
      output: {
        manualChunks: { three: ['three'] }
      }
    }
  },
  test: { environment: 'node' }
})
