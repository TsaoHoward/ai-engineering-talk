import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import PPTXEmbedFonts from 'pptx-embed-fonts'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'

export async function embedPptxFonts(inputPath, outputPath, fontDir) {
const embed = new PPTXEmbedFonts()
await embed.load(await readFile(inputPath))
for (const name of Object.keys(embed.zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))) {
  let xml = await embed.zip.file(name).async('string')
  xml = xml.replace(/<a:ea\b[^>]*\/>/g, '<a:ea typeface="Noto Sans TC"/>')
    .replace(/typeface="Deck Inter"/g, 'typeface="Inter"')
    .replace(/typeface="Deck Mono"/g, 'typeface="Noto Sans Mono"')
    .replace(/typeface="Arial"/g, 'typeface="Inter"')
  xml = xml.replace(/<a:r>[\s\S]*?<\/a:r>/g, run => /[\u3400-\u9fff]/u.test(run) ? run.replace(/lang="[^"]*"/, 'lang="zh-TW"') : run)
  xml = xml.replace(/<a:r>[\s\S]*?<\/a:r>/g, run => run.includes('↻') ? run.replace(/typeface="Noto Sans Mono"/g, 'typeface="Inter"') : run)
  embed.zip.file(name, xml)
}
for (const [name, file] of [['Noto Sans TC', 'noto-tc'], ['Inter', 'inter'], ['Noto Sans Mono', 'mono']]) {
  for (const [weight, suffix] of [[400, ''], [700, ' [bold]']]) {
    const data = await readFile(path.join(fontDir, `${file}-${weight}.woff`))
    await embed.addFontFromWOFF(name + suffix, data)
  }
}
await embed.updateFiles()
const doc = new DOMParser().parseFromString(await embed.zip.file('ppt/presentation.xml').async('string'), 'text/xml')
const presentation = doc.getElementsByTagName('p:presentation')[0]
presentation.setAttribute('saveSubsetFonts', 'false')
const fonts = Array.from(doc.getElementsByTagName('p:embeddedFont'))
for (const name of ['Noto Sans TC', 'Inter', 'Noto Sans Mono']) {
  const normal = fonts.find(n => n.getElementsByTagName('p:font')[0].getAttribute('typeface') === name)
  const bold = fonts.find(n => n.getElementsByTagName('p:font')[0].getAttribute('typeface') === name + ' [bold]')
  if (!normal || !bold) throw new Error('Missing font pair: ' + name)
  const id = bold.getElementsByTagName('p:regular')[0].getAttribute('r:id')
  const boldNode = doc.createElement('p:bold')
  boldNode.setAttribute('r:id', id)
  normal.appendChild(boldNode)
  bold.parentNode.removeChild(bold)
}
embed.zip.file('ppt/presentation.xml', new XMLSerializer().serializeToString(doc))
await writeFile(outputPath, await embed.zip.generateAsync({type:'nodebuffer', compression:'DEFLATE', compressionOptions:{level:6}}))

}
