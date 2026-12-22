import { embedPptxFonts } from './embed-pptx-fonts.mjs'
import { mkdtemp, cp, readFile, writeFile, symlink, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

// Export from an isolated copy. The website keeps the approved transform-based layout.
const root = process.cwd()
const output = path.resolve(process.argv[2] || 'presentation.pptx')
const dir = await mkdtemp(path.join(tmpdir(), 'slidev-pptx-'))
try {
  for (const name of ['slides.md', 'styles', 'components', 'examples', 'package.json'])
    await cp(path.join(root, name), path.join(dir, name), { recursive: true })
  await symlink(path.join(root, 'node_modules'), path.join(dir, 'node_modules'), 'dir')

  const cssPath = path.join(dir, 'styles/index.css')
  let css = await readFile(cssPath, 'utf8')
  const original = '  width: 113.636%;\n  height: 113.636%;\n  padding: 42px 56px 38px;\n  position: relative;\n  overflow: hidden;\n  transform: scale(.88);\n  transform-origin: top left;'
  const replacement = '  width: 100%;\n  height: 100%;\n  padding: 42px 56px 38px;\n  position: relative;\n  overflow: hidden;\n  zoom: .88;'
  if (!css.includes(original)) throw new Error('Expected original slide scaling was not found')
  css = css.replace(original, replacement)
  // Measure the export with the same complete fonts embedded in the PPTX.
  const faces = [
    ['Inter', 'inter'], ['Noto Sans TC', 'noto-tc'], ['Noto Sans Mono', 'mono'],
  ]
  for (const [family, file] of faces)
    for (const weight of [400, 700])
      css += `\n@font-face { font-family: "${family}"; src: url("./pptx-fonts/${file}-${weight}.woff") format("woff"); font-weight: ${weight}; font-style: normal; font-display: block; }\n`
  css = css.replaceAll("'Deck Inter', 'Deck TC', 'Deck Symbols', sans-serif", "'Inter', 'Noto Sans TC', 'Deck Symbols', sans-serif")
    .replaceAll("'Deck Mono', 'Deck Symbols',", "'Noto Sans Mono', 'Noto Sans TC', 'Deck Symbols',")
  // These three layouts deliberately used a shorter unscaled canvas.
  css += '\n.hero, .question, .ending { height: 88%; }\n.question h1 { margin-top: 12px; }\n.question .answer.good { padding-right: 64px; }\n.query-box .note { font-size: 12px; }\n'
  // An actual element can be exported; generated pseudo-element lines are omitted.
  css = css.replace('.road::before {', '.road-line {')
  await writeFile(cssPath, css)

  const slidesPath = path.join(dir, 'slides.md')
  let slides = await readFile(slidesPath, 'utf8')
  const anchor = '<div class="road-step"><div class="road-dot"></div><strong>Workflow</strong><span>工作如何組合</span></div>'
  if (!slides.includes(anchor)) throw new Error('Expected slide 2 road was not found')
  slides = slides.replace(anchor, anchor + '\n    <div class="road-line"></div>')
  await writeFile(slidesPath, slides)

  const rawOutput = path.join(dir, 'raw.pptx')
  const proc = spawnSync(path.join(root, 'node_modules/.bin/slidev'),
    ['export', '--format', 'pptx-editable', '--with-clicks', 'false', '--output', rawOutput],
    { cwd: dir, stdio: 'inherit' })
  if (proc.error) throw proc.error
  if (proc.status !== 0) throw new Error(`Slidev export failed with exit code ${proc.status}`)
  await embedPptxFonts(rawOutput, output, path.join(root, 'styles/pptx-fonts'))
} finally {
  await rm(dir, { recursive: true, force: true })
}
