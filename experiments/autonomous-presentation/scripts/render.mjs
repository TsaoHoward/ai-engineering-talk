import { spawn } from 'node:child_process'
import { mkdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import { chromium } from 'playwright-chromium'

const root = fileURLToPath(new URL('..', import.meta.url))
const output = join(root, 'dist/rendered')
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const port = 4178
const origin = `http://127.0.0.1:${port}`

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })

const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
  cwd: root,
  stdio: ['ignore', 'pipe', 'pipe'],
})

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      if ((await fetch(origin)).ok) return
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  throw new Error('Vite preview did not start')
}

try {
  await waitForServer()
  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
  for (let slide = 1; slide <= 32; slide += 1) {
    await page.goto(`${origin}/${slide}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(100)
    await page.screenshot({ path: join(output, `${slide}.png`) })
  }
  await browser.close()
  console.log(`Rendered 32 slides to ${output}`)
} finally {
  server.kill('SIGTERM')
}
