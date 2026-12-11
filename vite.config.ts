import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', globals: true },
  // O Three.js passa de 500 kB, mas só é baixado depois que a página aparece.
  build: { chunkSizeWarningLimit: 650 },
})
