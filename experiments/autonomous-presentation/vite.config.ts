import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

const markdown = readFileSync(new URL('./slides.md', import.meta.url), 'utf8')
const customCss = markdown.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? ''

export default defineConfig({
  plugins: [{
    name: 'autonomous-presentation-global-css',
    transformIndexHtml(html) {
      return html.replace('</head>', `<style data-autonomous-presentation>${customCss}</style></head>`)
    },
  }],
  server: {
    fs: {
      allow: [fileURLToPath(new URL('../..', import.meta.url))],
    },
  },
})
