import { createHash } from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const [inputPath, outputPath, reportPath] = process.argv.slice(2)

if (!inputPath || !outputPath || !reportPath) {
  throw new Error(
    'usage: node render-minimal-svg.mjs <input.svg> <output.png> <report.json>',
  )
}

const root = path.dirname(new URL(import.meta.url).pathname)
const englishFont = path.join(root, 'fonts', 'DejaVuSans.ttf')
const cjkFont = path.join(root, 'fonts', 'NotoSansSC-Regular.ttf')
const svg = await fs.readFile(inputPath)
const startedAt = performance.now()
const resvg = new Resvg(svg, {
  fitTo: { mode: 'original' },
  font: {
    loadSystemFonts: false,
    fontFiles: [englishFont, cjkFont],
    sansSerifFamily: 'Noto Sans SC',
    defaultFontFamily: 'Noto Sans SC',
  },
})
const rendered = resvg.render()
const png = rendered.asPng()
await fs.writeFile(outputPath, png)

const sha256 = (value) => createHash('sha256').update(value).digest('hex')
const report = {
  renderer: '@resvg/resvg-js',
  rendererVersion: '2.6.2',
  nodeVersion: process.version,
  input: path.basename(inputPath),
  inputSha256: sha256(svg),
  output: path.basename(outputPath),
  outputSha256: sha256(png),
  svgSize: { width: resvg.width, height: resvg.height },
  pngSize: { width: rendered.width, height: rendered.height },
  fonts: [
    {
      file: path.basename(englishFont),
      sha256: sha256(await fs.readFile(englishFont)),
    },
    {
      file: path.basename(cjkFont),
      sha256: sha256(await fs.readFile(cjkFont)),
    },
  ],
  elapsedMs: Number((performance.now() - startedAt).toFixed(3)),
}
await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`)
console.log(JSON.stringify(report))
