import { execSync } from 'node:child_process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  // O carimbo do rodapé mostra de qual commit e de que dia é o site publicado.
  define: {
    __REV__: JSON.stringify(execSync('git rev-parse --short HEAD').toString().trim()),
    __DATA__: JSON.stringify(new Date().toISOString()),
  },
  test: { environment: 'jsdom', globals: true },
  // O Three.js passa de 500 kB, mas só é baixado depois que a página aparece.
  build: { chunkSizeWarningLimit: 650 },
})
