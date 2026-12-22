import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-chromium'
import { findActiveSlide } from './active-slide.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const injectOverflowProbe = process.argv.includes('--probe-overflow')
const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', '0', '--strictPort'], {
  cwd: root,
  stdio: ['ignore', 'pipe', 'pipe'],
})

function waitForServer() {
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
  const failures = []
  const checkedSlides = []

  await page.goto(`${origin}/1`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready.then(() => true))
  await page.waitForTimeout(80)
  const firstSlide = await page.evaluate(findActiveSlide, 1)
  const totalSlides = firstSlide.pageTotal
  if (!firstSlide.ok) failures.push({ slide: 1, error: firstSlide.error, candidates: firstSlide.candidates })
  if (!Number.isInteger(totalSlides) || totalSlides < 1) {
    failures.push({ slide: 1, error: 'Could not get a valid slide count from Slidev navigation or the visible page marker.' })
  }

  if (Number.isInteger(totalSlides) && totalSlides > 0) {
    for (let slide = 1; slide <= totalSlides; slide += 1) {
      await page.goto(`${origin}/${slide}`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready.then(() => true))
      await page.waitForTimeout(80)
      const active = await page.evaluate(findActiveSlide, slide)
      if (!active.ok) {
        failures.push({ slide, error: active.error, candidates: active.candidates })
        continue
      }

      const result = await page.evaluate(({ index, addProbe }) => {
        const root = document.querySelectorAll('.slide')[index]
        if (!root) return { error: `Active slide root at index ${index} was not found.` }
        const footer = root.querySelector('.footer')
        if (!footer) return { error: 'Missing footer on the active slide.' }
        const canvas = root.closest('.slidev-page') || root.closest('.slidev-slide-content') || root.closest('.slidev-layout')
        if (!canvas) return { error: 'Slidev canvas ancestor was not found.' }

        const canvasRect = canvas.getBoundingClientRect()
        const footerRect = footer.getBoundingClientRect()
        const validRect = rect => Number.isFinite(rect.width) && Number.isFinite(rect.height) && rect.width > 0 && rect.height > 0
        if (!validRect(canvasRect)) return { error: 'Active Slidev canvas has zero or invalid geometry.' }
        if (!validRect(footerRect)) return { error: 'Active slide footer has zero or invalid geometry.' }

        if (addProbe) {
          const probe = document.createElement('div')
          probe.className = 'qa-overflow-probe'
          probe.setAttribute('aria-hidden', 'true')
          probe.style.cssText = 'position:absolute;left:130%;top:12px;width:24px;height:24px;'
          root.append(probe)
        }

        const children = [...root.children]
          .filter(element => !element.classList.contains('footer'))
          .map(element => {
            const rect = element.getBoundingClientRect()
            const issues = []
            if (rect.bottom > footerRect.top - 8) issues.push('footer overlap')
            if (rect.top < canvasRect.top - 1) issues.push('canvas top overflow')
            if (rect.bottom > canvasRect.bottom + 1) issues.push('canvas bottom overflow')
            if (rect.left < canvasRect.left - 1) issues.push('canvas left overflow')
            if (rect.right > canvasRect.right + 1) issues.push('canvas right overflow')
            return {
              className: typeof element.className === 'string' ? element.className : '',
              rect: rect.toJSON(),
              issues,
            }
          })
          .filter(item => item.rect.width > 0 && item.rect.height > 0 && item.issues.length > 0)

        return {
          canvas: { x: canvasRect.x, y: canvasRect.y, right: canvasRect.right, bottom: canvasRect.bottom, width: canvasRect.width, height: canvasRect.height },
          footer: { top: footerRect.top, bottom: footerRect.bottom, width: footerRect.width, height: footerRect.height },
          overflowing: children,
        }
      }, { index: active.activeIndex, addProbe: injectOverflowProbe && slide === 1 })

      if (result.error) {
        failures.push({ slide, actualSlide: active.activeSlide, error: result.error })
        continue
      }
      checkedSlides.push(active.activeSlide)
      if (result.overflowing.length) failures.push({ slide, actualSlide: active.activeSlide, ...result })
    }
  }

  const expectedSlides = Number.isInteger(totalSlides) && totalSlides > 0
    ? Array.from({ length: totalSlides }, (_, index) => index + 1)
    : []
  const missingSlides = expectedSlides.filter(slide => !checkedSlides.includes(slide))
  if (missingSlides.length) failures.push({ error: 'Not every requested slide had a valid active root and non-zero canvas.', missingSlides })

  await browser.close()
  if (failures.length > 0) {
    console.error(JSON.stringify({
      result: 'FAIL',
      checked: checkedSlides.length,
      totalSlides,
      pageTotalSource: firstSlide.pageTotalSource,
      checkedSlides,
      injectedOverflowProbe: injectOverflowProbe,
      failures,
    }, null, 2))
    process.exitCode = 1
  }
  else {
    console.log(`QA passed: ${checkedSlides.length}/${totalSlides} active slides had non-zero canvas geometry and stayed within the footer and Slidev canvas at 1920×1080.`)
  }
}
finally {
  server.kill('SIGTERM')
}
