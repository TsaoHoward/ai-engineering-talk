import { mkdir, readFile } from 'node:fs/promises'
import { watch } from 'node:fs'
import { dirname, join } from 'node:path'
import readline from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { chromium } from 'playwright-chromium'
import postcss from 'postcss'

const args = process.argv.slice(2)
const valueAfter = flag => {
  const index = args.indexOf(flag)
  return index >= 0 ? args[index + 1] : undefined
}
const baseUrl = (valueAfter('--url') || process.env.SLIDEV_URL || 'http://127.0.0.1:3030').replace(/\/$/, '')
const initialSlide = Number(valueAfter('--slide') || 1)
const debugDir = '/tmp/slidev-debug'
const sourceStyleId = 'codex-slidev-source-styles'
const useSourceStyleShim = !args.includes('--no-style-shim')
let sourceRuleLines = new Map()
const ruleProperties = new Set([
  'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'color',
  'display', 'position', 'width', 'height', 'min-width', 'max-width', 'top', 'right',
  'bottom', 'left', 'margin', 'padding', 'gap', 'overflow', 'transform', 'transform-origin',
  'z-index', 'background', 'background-color', 'opacity', 'border',
])
const computedProperties = [
  ...ruleProperties,
  'box-sizing', 'white-space', 'text-align',
]

function specificity(selector) {
  const normalized = selector
    .replace(/:where\([^)]*\)/g, '')
    .replace(/::[\w-]+/g, ' TYPEPSEUDO ')
  const ids = (normalized.match(/#[\w-]+/g) || []).length
  const classes = (normalized.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+(?:\([^)]*\))?/g) || []).length
  const types = (normalized.match(/(?:^|[\s>+~,(])([a-zA-Z][\w-]*|TYPEPSEUDO)(?=$|[\s>+~.#:[,)])/g) || []).length
  return [ids, classes, types]
}

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
const styleSheets = new Map()
cdp.on('CSS.styleSheetAdded', ({ header }) => styleSheets.set(header.styleSheetId, header))
await cdp.send('DOM.enable')
await cdp.send('CSS.enable')

function splitSelectors(selectorText) {
  const selectors = []
  let current = ''
  let depth = 0
  let quote
  for (const character of selectorText) {
    if (quote) {
      current += character
      if (character === quote) quote = undefined
    } else if (character === '"' || character === "'") {
      quote = character
      current += character
    } else if (character === '(' || character === '[') {
      depth++
      current += character
    } else if (character === ')' || character === ']') {
      depth--
      current += character
    } else if (character === ',' && depth === 0) {
      selectors.push(current.trim())
      current = ''
    } else {
      current += character
    }
  }
  if (current.trim()) selectors.push(current.trim())
  return selectors
}

function inspectorCss(source) {
  const match = source.match(/<style global>\s*([\s\S]*?)\s*<\/style>/)
  if (!match) throw new Error('Could not find the deck <style global> block in slides.md.')
  const sourceStart = source.slice(0, source.indexOf(match[1])).split('\n').length
  const root = postcss.parse(match[1], { from: 'slides.md <style global>' })
  const globalSelectors = new Set(['html.dark', 'section.slidev-page', '.slidev-page', '.slidev-layout', '.slidev-slide-content'])
  sourceRuleLines = new Map()
  root.walkRules(rule => {
    const sourceLine = sourceStart + (rule.source?.start.line || 1) - 1
    rule.selectors = splitSelectors(rule.selector).map(selector => {
      const scoped = selector === ':root' || globalSelectors.has(selector) ? selector : `.slidev-layout ${selector}`
      sourceRuleLines.set(scoped, sourceLine)
      return scoped
    })
  })
  return `${root.toString()}\n/*# sourceURL=slides.md?inspector */`
}

async function refreshInspectorStyles() {
  const source = await readFile('slides.md', 'utf8')
  const css = inspectorCss(source)
  await page.evaluate(({ id, text }) => {
    document.getElementById(id)?.remove()
    const style = document.createElement('style')
    style.id = id
    style.dataset.source = 'slides.md <style global> (development inspector)'
    style.textContent = text
    document.head.insertBefore(style, document.head.firstChild)
  }, { id: sourceStyleId, text: css })
  console.log('Refreshed the inspector copy of slides.md styles.')
}

let styleRefreshTimer
const sourceWatcher = useSourceStyleShim ? watch('.', (event, filename) => {
  if (String(filename) !== 'slides.md') return
  clearTimeout(styleRefreshTimer)
  styleRefreshTimer = setTimeout(() => {
    refreshInspectorStyles().catch(error => console.error(`Style refresh failed: ${error.message}`))
  }, 150)
}) : undefined

async function currentSlide() {
  const url = new URL(page.url())
  const routeNumber = url.pathname.match(/\/(\d+)\/?$/)?.[1] || url.hash.match(/\/(\d+)\/?$/)?.[1]
  if (routeNumber) return Number(routeNumber)
  return page.locator('.slide').evaluateAll(elements => {
    const active = elements.find(element => {
      const rect = element.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0
    })
    return Number(active?.querySelector('.page')?.textContent.match(/\d+/)?.[0] || 1)
  })
}

async function activeSlideIndex() {
  const slideNumber = await currentSlide()
  return page.locator('.slide').evaluateAll((elements, number) => elements.findIndex(element => {
    const pageLabel = element.querySelector('.page')?.textContent || ''
    const renderedNumber = Number(pageLabel.match(/\d+/)?.[0])
    const rect = element.getBoundingClientRect()
    return renderedNumber === number && rect.width > 0 && rect.height > 0
  }), slideNumber)
}

async function activeSlide() {
  const index = await activeSlideIndex()
  if (index < 0) throw new Error(`Slide ${await currentSlide()} is not visible at the current route.`)
  return page.locator('.slide').nth(index)
}

async function goToSlide(slide) {
  if (!Number.isInteger(slide) || slide < 1) throw new Error('Slide number must be a positive integer.')
  await page.goto(`${baseUrl}/${slide}`, { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(number => [...document.querySelectorAll('.slide')].some(element => {
    const pageLabel = element.querySelector('.page')?.textContent || ''
    const rect = element.getBoundingClientRect()
    return Number(pageLabel.match(/\d+/)?.[0]) === number && rect.width > 0 && rect.height > 0
  }), slide, { timeout: 15000 })
  if (useSourceStyleShim) await refreshInspectorStyles()
  await page.locator('.slide').nth(await activeSlideIndex()).evaluate(element => element.getBoundingClientRect().width)
  console.log(`Opened slide ${slide}: ${page.url()}`)
}

async function screenshot(path) {
  const target = path || join(debugDir, `slide-${await currentSlide()}.png`)
  await mkdir(dirname(target), { recursive: true })
  await page.screenshot({ path: target })
  console.log(`Screenshot: ${target}`)
}

async function canvas() {
  const root = await activeSlide()
  const result = await root.evaluate(element => {
    const target = element.closest('.slidev-page') || element.closest('.slidev-slide-content') || element.closest('.slidev-layout')
    if (!target) return { error: 'Slidev canvas ancestor was not found.' }
    const rect = target.getBoundingClientRect()
    const style = getComputedStyle(target)
    return {
      tag: target.tagName.toLowerCase(),
      class: target.className,
      rect: { x: rect.x, y: rect.y, top: rect.top, right: rect.right, bottom: rect.bottom, left: rect.left, width: rect.width, height: rect.height },
      computed: { position: style.position, width: style.width, height: style.height, transform: style.transform, overflow: style.overflow },
    }
  })
  console.log(JSON.stringify({ slide: await currentSlide(), canvas: result }, null, 2))
}

async function boxes(selector) {
  const root = await activeSlide()
  const result = await root.evaluate((element, query) => {
    const matches = [element.matches(query) ? element : null, ...element.querySelectorAll(query)].filter(Boolean)
    return matches.map(target => {
      const rect = target.getBoundingClientRect()
      let lineSegment
      if (target.classList.contains('dep-line')) {
        const map = target.closest('.dep-map')
        const mapRect = map.getBoundingClientRect()
        const mapScaleX = mapRect.width / map.offsetWidth
        const mapScaleY = mapRect.height / map.offsetHeight
        const style = getComputedStyle(target)
        const origin = style.transformOrigin.split(' ').map(parseFloat)
        const matrix = style.transform === 'none' ? new DOMMatrixReadOnly() : new DOMMatrixReadOnly(style.transform)
        const left = parseFloat(style.left) || 0
        const top = parseFloat(style.top) || 0
        const width = parseFloat(style.width)
        const height = parseFloat(style.height)
        const point = (x, y) => {
          const localX = x - origin[0]
          const localY = y - origin[1]
          const transformedX = matrix.a * localX + matrix.c * localY + matrix.e + origin[0] + left
          const transformedY = matrix.b * localX + matrix.d * localY + matrix.f + origin[1] + top
          return { x: mapRect.left + transformedX * mapScaleX, y: mapRect.top + transformedY * mapScaleY }
        }
        lineSegment = {
          start: height > width ? point(width / 2, 0) : point(0, height / 2),
          end: height > width ? point(width / 2, height) : point(width, height / 2),
          local: { left, top, width, height, transform: style.transform, transformOrigin: style.transformOrigin },
        }
      }
      return {
        tag: target.tagName.toLowerCase(),
        id: target.id || undefined,
        class: typeof target.className === 'string' ? target.className : undefined,
        text: (target.innerText || target.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 180),
        rect: { x: rect.x, y: rect.y, top: rect.top, right: rect.right, bottom: rect.bottom, left: rect.left, width: rect.width, height: rect.height },
        ...(lineSegment ? { lineSegment } : {}),
      }
    })
  }, selector)
  console.log(JSON.stringify({ slide: await currentSlide(), selector, count: result.length, boxes: result }, null, 2))
}

async function computedStyles(selector, requested = []) {
  const root = await activeSlide()
  const names = requested.length ? requested : computedProperties
  const result = await root.evaluate((element, { query, names }) => {
    const matches = [element.matches(query) ? element : null, ...element.querySelectorAll(query)].filter(Boolean)
    return matches.map(target => {
      const style = getComputedStyle(target)
      const rect = target.getBoundingClientRect()
      return {
        text: (target.innerText || target.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 180),
        rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
        computed: Object.fromEntries(names.map(name => [name, style.getPropertyValue(name)])),
      }
    })
  }, { query: selector, names })
  console.log(JSON.stringify({ slide: await currentSlide(), selector, count: result.length, elements: result }, null, 2))
}

async function textLines(selector) {
  const root = await activeSlide()
  const result = await root.evaluate((element, query) => {
    const matches = [element.matches(query) ? element : null, ...element.querySelectorAll(query)].filter(Boolean)
    return matches.map(target => {
      const grouped = []
      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT)
      const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
      let node
      while ((node = walker.nextNode())) {
        for (const segment of segmenter.segment(node.data)) {
          const range = document.createRange()
          range.setStart(node, segment.index)
          range.setEnd(node, segment.index + segment.segment.length)
          const rect = range.getBoundingClientRect()
          if (!rect.height) continue
          let line = grouped.find(item => Math.abs(item.y - rect.y) < 1.5)
          if (!line) {
            line = { y: rect.y, x: rect.x, right: rect.right, bottom: rect.bottom, text: '' }
            grouped.push(line)
          }
          line.x = Math.min(line.x, rect.x)
          line.y = Math.min(line.y, rect.y)
          line.right = Math.max(line.right, rect.right)
          line.bottom = Math.max(line.bottom, rect.bottom)
          line.text += segment.segment
        }
      }
      return grouped.sort((a, b) => a.y - b.y).map(({ x, y, right, bottom, text }) => ({
        text, rect: { x, y, top: y, right, bottom, left: x, width: right - x, height: bottom - y },
      }))
    })
  }, selector)
  console.log(JSON.stringify({ slide: await currentSlide(), selector, lines: result }, null, 2))
}

async function matchedRules(selector) {
  const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: true })
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.slide' })
  const index = await activeSlideIndex()
  const slideNodeId = nodeIds[index]
  if (!slideNodeId) throw new Error(`Could not resolve the active slide node for slide ${await currentSlide()}.`)
  let nodeId = slideNodeId
  if (selector !== '.slide') nodeId = (await cdp.send('DOM.querySelector', { nodeId: slideNodeId, selector })).nodeId
  if (!nodeId) throw new Error(`No element matched ${selector} on slide ${await currentSlide()}.`)
  const matched = await cdp.send('CSS.getMatchedStylesForNode', { nodeId })
  const sheetIds = [...new Set((matched.matchedCSSRules || []).map(({ rule }) => rule.styleSheetId).filter(Boolean))]
  const inspectorSheetIds = new Set()
  await Promise.all(sheetIds.map(async styleSheetId => {
    try {
      const { text } = await cdp.send('CSS.getStyleSheetText', { styleSheetId })
      if (text.includes('sourceURL=slides.md?inspector')) inspectorSheetIds.add(styleSheetId)
    } catch {}
  }))
  const rules = (matched.matchedCSSRules || []).map(({ rule, matchingSelectors = [] }, cascadeIndex) => {
    const selectors = rule.selectorList?.selectors || []
    const header = styleSheets.get(rule.styleSheetId)
    const fromInspector = inspectorSheetIds.has(rule.styleSheetId) || header?.sourceURL?.includes('slides.md?inspector')
    const declarations = (rule.style?.cssProperties || [])
      .filter(property => property.name && (ruleProperties.has(property.name) || property.important))
      .map(property => ({ name: property.name, value: property.value, important: Boolean(property.important), active: property.active }))
      .filter(property => property.value !== '')
    const uniqueDeclarations = [...new Map(declarations.map(property => [
      `${property.name}\u0000${property.value}\u0000${property.important}`,
      property,
    ])).values()]
    return {
      cascadeIndex,
      selector: rule.selectorList?.text,
      matchingSelectors: matchingSelectors.map(index => {
        const text = selectors[index]?.text || rule.selectorList?.text
        return { text, specificity: specificity(text) }
      }),
      origin: rule.origin,
      source: fromInspector
        ? 'slides.md <style global> (development inspector)'
        : (header?.sourceURL || rule.styleSheetId || rule.origin),
      line: fromInspector
        ? (sourceRuleLines.get(selectors[matchingSelectors[0]]?.text) || undefined)
        : (rule.selectorList?.range ? rule.selectorList.range.startLine + 1 : undefined),
      declarations: uniqueDeclarations,
    }
  }).filter(rule => rule.declarations.length)
  console.log(JSON.stringify({ slide: await currentSlide(), selector, rules, inlineStyle: matched.inlineStyle?.cssProperties || [] }, null, 2))
}

function help() {
  console.log(`Slidev visual inspector — one persistent Chromium page connected to ${baseUrl}
Launch option: --no-style-shim for a built preview that already includes deck CSS.
Commands:
  slide N                  open a slide by number in this browser session
  shot [path]              capture the current 1920×1080 viewport (default /tmp/slidev-debug/slide-N.png)
  canvas                   measure the active Slidev canvas boundary
  box <selector>           list viewport-relative bounds on the active slide
  style <selector> [-- prop1,prop2] query computed styles and optional CSS properties
  lines <selector>         measure rendered text lines with DOM Range geometry
  rules <selector>         list matched CSS rules, specificity, declarations and source
  url                      show current URL and slide number
  help                     show these commands
  quit                     close the browser session
Examples:
  slide 19
  shot
  lines h1
  style h1 -- font-size,line-height,font-family
  rules .divider h1
  slide 22
  canvas
  box .slide, .dep-map, .dep-node, .dep-line, .dep-caption, .verdict, .footer`)
}

try {
  await goToSlide(initialSlide)
  help()
  const rl = readline.createInterface({ input: stdin, output: stdout, terminal: Boolean(stdin.isTTY) })
  for await (const raw of rl) {
    const line = raw.trim()
    if (!line) continue
    const [command, ...rest] = line.split(/\s+/)
    const argument = rest.join(' ')
    try {
      if (command === 'quit' || command === 'exit') break
      if (command === 'help') help()
      else if (command === 'slide') await goToSlide(Number(rest[0]))
      else if (command === 'shot') await screenshot(argument || undefined)
      else if (command === 'canvas') await canvas()
      else if (command === 'box') await boxes(argument)
      else if (command === 'style') {
        const [selector, propertyList = ''] = argument.split(/\s+--\s+/)
        await computedStyles(selector.trim(), propertyList ? propertyList.split(',').map(item => item.trim()) : [])
      }
      else if (command === 'lines') await textLines(argument)
      else if (command === 'rules') await matchedRules(argument)
      else if (command === 'url') console.log(JSON.stringify({ url: page.url(), slide: await currentSlide() }))
      else console.log('Unknown command. Type help.')
    } catch (error) {
      console.error(error.message)
    }
  }
  rl.close()
} finally {
  sourceWatcher?.close()
  clearTimeout(styleRefreshTimer)
  await context.close()
  await browser.close()
}
