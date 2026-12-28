import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Versiona los datos públicos solo en la publicación web. La versión portátil conserva archivos sin query.
const versionEventData = (): Plugin => ({
  name: 'version-event-data',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const version = createHash('sha256').update(readFileSync('public/evento.js')).digest('hex').slice(0, 12)
      return html.replace('src="./evento.js"', 'src="./evento.js?v=' + version + '"')
    },
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'portable' ? [] : [versionEventData()])],
  base: './',
  build: mode === 'portable'
    ? { assetsInlineLimit: Number.MAX_SAFE_INTEGER, outDir: 'node_modules/.cache/vero-portable', emptyOutDir: true }
    : {},
}))
