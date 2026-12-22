import { readFile, writeFile } from 'node:fs/promises'
import PPTXEmbedFonts from 'pptx-embed-fonts'

const embed = new PPTXEmbedFonts()
await embed.load(await readFile('/tmp/experiment.pptx'))
for (const name of Object.keys(embed.zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))) {
  let xml = await embed.zip.file(name).async('string')
  xml = xml.replace(/<a:ea\s+typeface="[^"]*"/g, '<a:ea typeface="Noto Sans TC"')
    .replace(/typeface="Deck Inter"/g, 'typeface="Inter"')
    .replace(/typeface="Deck Mono"/g, 'typeface="Noto Sans Mono"')
  embed.zip.file(name, xml)
}
for (const [name, file] of [['Noto Sans TC', '/tmp/noto-tc.ttf'], ['Inter', '/tmp/inter.ttf'], ['Noto Sans Mono', '/tmp/mono.ttf']]) {
  const data = await readFile(file)
  await embed.addFontFromTTF(name, data)
}
await writeFile('/tmp/embedded.pptx', await embed.save())
