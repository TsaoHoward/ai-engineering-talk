import { readFile } from 'node:fs/promises'
import PPTXEmbedFonts from 'pptx-embed-fonts'
import { DOMParser } from '@xmldom/xmldom'

const file = process.argv[2]
if (!file) throw new Error('Usage: node scripts/verify-pptx-fonts.mjs presentation.pptx')
const pptx = new PPTXEmbedFonts()
await pptx.load(await readFile(file))
const read = async p => {
  const f = pptx.zip.file(p)
  if (!f) throw new Error('Missing PPTX member: ' + p)
  return f.async('string')
}
const parse = s => new DOMParser().parseFromString(s, 'text/xml')
const presentation = parse(await read('ppt/presentation.xml'))
const rels = parse(await read('ppt/_rels/presentation.xml.rels'))
const relations = new Map(Array.from(rels.getElementsByTagName('Relationship'), n => [n.getAttribute('Id'), n.getAttribute('Target')]))
const entries = Array.from(presentation.getElementsByTagName('p:embeddedFont'))
for (const family of ['Noto Sans TC', 'Inter', 'Noto Sans Mono']) {
  const matches = entries.filter(n => n.getElementsByTagName('p:font')[0]?.getAttribute('typeface') === family)
  if (matches.length !== 1) throw new Error('Missing or duplicate family: ' + family)
  for (const weight of ['regular', 'bold']) {
    const node = matches[0].getElementsByTagName('p:' + weight)[0]
    const target = node && relations.get(node.getAttribute('r:id'))
    if (!target) throw new Error('Missing font relationship: ' + family + ' ' + weight)
    const font = pptx.zip.file('ppt/' + target)
    if (!font) throw new Error('Missing embedded font: ' + target)
    const data = await font.async('nodebuffer')
    if (data.length < 1000 || data.readUInt32LE(0) !== data.length) throw new Error('Invalid EOT data: ' + target)
  }
}
const slides = Object.keys(pptx.zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))
if (!slides.length) throw new Error('No slides')
for (const slide of slides) {
  const xml = await read(slide)
  if (!xml.includes('<a:t>') && !xml.includes('<a:t ')) throw new Error('No editable text: ' + slide)
  if (/typeface="Deck (?:Inter|Mono)"/.test(xml)) throw new Error('Unresolved font alias: ' + slide)
}
console.log(`Verified ${slides.length} slides with editable text and six embedded font faces`)
