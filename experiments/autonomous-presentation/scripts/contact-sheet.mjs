import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-chromium'

const root = fileURLToPath(new URL('..', import.meta.url))
const images = await Promise.all(Array.from({ length: 32 }, async (_, index) => {
  const number = index + 1
  const data = (await readFile(join(root, `dist/rendered/${number}.png`))).toString('base64')
  return `<figure><img src="data:image/png;base64,${data}"><figcaption>${String(number).padStart(2, '0')}</figcaption></figure>`
}))

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1360, height: 1700 }, deviceScaleFactor: 1 })
await page.setContent(`<!doctype html><style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 28px; background: #0b1015; color: #a9b1bd; font: 14px system-ui, sans-serif; }
  h1 { margin: 0 0 20px; color: #f3f0e8; font-size: 22px; }
  main { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  figure { margin: 0; position: relative; }
  img { display: block; width: 100%; border: 1px solid #2b3744; }
  figcaption { position: absolute; top: 7px; right: 8px; padding: 2px 6px; background: #10151cdd; color: #80e1c0; font: 12px monospace; }
</style><h1>從寫 Code 到設計工作 · autonomous presentation · 32 slides</h1><main>${images.join('')}</main>`)
await page.screenshot({ path: join(root, 'dist/contact-sheet.png'), fullPage: true })
await browser.close()
console.log(`Contact sheet written to ${join(root, 'dist/contact-sheet.png')}`)
