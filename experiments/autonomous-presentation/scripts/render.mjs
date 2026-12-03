import { spawn } from 'node:child_process'
import { mkdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import { chromium } from 'playwright-chromium'

const root = fileURLToPath(new URL('..', import.meta.url))
const output = join(root, 'dist/rendered')
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })

const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', '0', '--strictPort'], {
  cwd: root,
  stdio: ['ignore', 'pipe', 'pipe'],
})

async function waitForServer() {
  return new Promise((resolve, reject) => {
    let output = ''
    const timeout = setTimeout(() => reject(new Error(`Vite preview did not start. Output: ${output}`)), 10000)
    const inspectOutput = chunk => {
      output += chunk.toString()
      const port = output.match(/Local:\s+http:\/\/127\.0\.0\.1:(\d+)\//)?.[1]
      if (!port) return
      clearTimeout(timeout)
      resolve(`http://127.0.0.1:${port}`)
    }
    server.stdout.on('data', inspectOutput)
    server.stderr.on('data', inspectOutput)
    server.once('error', error => {
      clearTimeout(timeout)
      reject(error)
    })
    server.once('exit', code => {
      clearTimeout(timeout)
      reject(new Error(`Vite preview exited before starting (code ${code}). Output: ${output}`))
    })
  })
}

try {
  const origin = await waitForServer()
  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
  for (let slide = 1; slide <= 32; slide += 1) {
    await page.goto(`${origin}/${slide}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready.then(() => true))
    await page.waitForTimeout(100)
    await page.screenshot({ path: join(output, `${slide}.png`) })
  }
  await browser.close()
  console.log(`Rendered 32 slides to ${output}`)
} finally {
  server.kill('SIGTERM')
}
