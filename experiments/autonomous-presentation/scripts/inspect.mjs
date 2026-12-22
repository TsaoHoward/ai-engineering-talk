import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import readline from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { chromium } from 'playwright-chromium'
import { findActiveSlide } from './active-slide.mjs'

const args = process.argv.slice(2)
const valueAfter = flag => {
  const index = args.indexOf(flag)
  return index >= 0 ? args[index + 1] : undefined
}
const baseUrl = (valueAfter('--url') || process.env.SLIDEV_URL || 'http://127.0.0.1:3030').replace(/\/$/, '')
const initialSlide = Number(valueAfter('--slide') || 1)
const debugDir = '/tmp/slidev-debug'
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

async function activeSlideState() {
  const url = new URL(page.url())
  const routeNumber = url.pathname.match(/\/(\d+)\/?$/)?.[1] || url.hash.match(/\/(\d+)\/?$/)?.[1]
  if (!routeNumber) throw new Error(`Could not determine the requested slide from ${page.url()}.`)
  const expected = Number(routeNumber)
  const deadline = Date.now() + 15000
  let result
  do {
    result = await page.evaluate(findActiveSlide, expected)
    if (result.ok) return result
    await page.waitForTimeout(75)
  } while (Date.now() < deadline)
  throw new Error(result.error || `Could not resolve the active slide ${expected}.`)
}

async function currentSlide() {
  return (await activeSlideState()).activeSlide
}

async function activeSlide() {
  const state = await activeSlideState()
  return page.locator('.slide').nth(state.activeIndex)
}

async function goToSlide(slide) {
  if (!Number.isInteger(slide) || slide < 1) throw new Error('Slide number must be a positive integer.')
  await page.goto(`${baseUrl}/${slide}`, { waitUntil: 'domcontentloaded' })
  const deadline = Date.now() + 15000
  let result
  do {
    result = await page.evaluate(findActiveSlide, slide)
    if (result.ok) break
    await page.waitForTimeout(75)
  } while (Date.now() < deadline)
  if (!result?.ok) throw new Error(result?.error || `Could not resolve active slide ${slide}.`)
  await page.evaluate(() => document.fonts.ready.then(() => true))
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
  const index = (await activeSlideState()).activeIndex
  const slideNodeId = nodeIds[index]
  if (!slideNodeId) throw new Error(`Could not resolve the active slide node for slide ${await currentSlide()}.`)
  let nodeId = slideNodeId
  if (selector !== '.slide') nodeId = (await cdp.send('DOM.querySelector', { nodeId: slideNodeId, selector })).nodeId
  if (!nodeId) throw new Error(`No element matched ${selector} on slide ${await currentSlide()}.`)
  const matched = await cdp.send('CSS.getMatchedStylesForNode', { nodeId })
  const sheetIds = [...new Set((matched.matchedCSSRules || []).map(({ rule }) => rule.styleSheetId).filter(Boolean))]
  const sheetSources = new Map(await Promise.all(sheetIds.map(async styleSheetId => {
    const header = styleSheets.get(styleSheetId)
    if (header?.sourceURL) return [styleSheetId, header.sourceURL]
    if (header?.ownerNode) {
      try {
        const { node } = await cdp.send('DOM.describeNode', { backendNodeId: header.ownerNode })
        const attributes = Object.fromEntries(Array.from({ length: (node.attributes || []).length / 2 }, (_, index) => [
          node.attributes[index * 2],
          node.attributes[index * 2 + 1],
        ]))
        if (attributes['data-vite-dev-id']) return [styleSheetId, attributes['data-vite-dev-id']]
        if (attributes.href) return [styleSheetId, attributes.href]
      }
      catch {}
    }
    return [styleSheetId, styleSheetId]
  })))
  const rules = (matched.matchedCSSRules || []).map(({ rule, matchingSelectors = [] }, cascadeIndex) => {
    const selectors = rule.selectorList?.selectors || []
    const header = styleSheets.get(rule.styleSheetId)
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
      source: sheetSources.get(rule.styleSheetId) || header?.sourceURL || rule.styleSheetId || rule.origin,
      line: rule.selectorList?.range ? rule.selectorList.range.startLine + 1 : undefined,
      declarations: uniqueDeclarations,
    }
  }).filter(rule => rule.declarations.length)
  console.log(JSON.stringify({ slide: await currentSlide(), selector, rules, inlineStyle: matched.inlineStyle?.cssProperties || [] }, null, 2))
}

function help() {
  console.log(`Slidev visual inspector — one persistent Chromium page connected to ${baseUrl}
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
  await context.close()
  await browser.close()
}
