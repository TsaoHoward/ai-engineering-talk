import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-chromium'

const root = fileURLToPath(new URL('..', import.meta.url))
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const port = 4178
const origin = `http://127.0.0.1:${port}`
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
  const failures = []

  for (let slide = 1; slide <= 32; slide += 1) {
    await page.goto(`${origin}/${slide}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(80)
    const result = await page.evaluate(() => {
      const root = document.querySelector('.slide')
      const footer = root?.querySelector('.footer')
      if (!root || !footer) return { error: 'missing slide or footer' }
      const footerRect = footer.getBoundingClientRect()
      const viewport = { width: window.innerWidth, height: window.innerHeight }
      const overflowing = [...root.children]
        .filter(element => !element.classList.contains('footer'))
        .map(element => ({
          className: element.className,
          rect: element.getBoundingClientRect().toJSON(),
        }))
        .filter(({ rect }) => rect.height > 0 && (rect.bottom > footerRect.top - 8 || rect.left < 0 || rect.right > viewport.width))
      return {
        footerTop: Math.round(footerRect.top),
        contentBottom: Math.round(Math.max(...[...root.children].map(element => element.getBoundingClientRect().bottom))),
        overflowing,
      }
    })
    if (result.error || result.overflowing.length > 0) failures.push({ slide, ...result })
  }

  await browser.close()
  if (failures.length > 0) {
    console.error(JSON.stringify(failures, null, 2))
    process.exitCode = 1
  } else {
    console.log('QA passed: 32/32 slides stayed within the footer and viewport bounds at 1920×1080.')
  }
} finally {
  server.kill('SIGTERM')
}
