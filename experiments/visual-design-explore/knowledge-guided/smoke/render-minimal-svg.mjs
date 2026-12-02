import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const [, , inputArg, outputArg, reportArg] = process.argv;
if (!inputArg || !outputArg || !reportArg) {
  throw new Error('usage: node render-minimal-svg.mjs <input.svg> <output.png> <report.json>');
}

const inputPath = resolve(inputArg);
const outputPath = resolve(outputArg);
const reportPath = resolve(reportArg);
const started = performance.now();
const svg = await readFile(inputPath, 'utf8');
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || chromium.executablePath(),
});
const context = await browser.newContext({
  viewport: { width: 1600, height: 900 },
  deviceScaleFactor: 1,
  colorScheme: 'light',
});
const page = await context.newPage();
await page.goto(`file://${inputPath}`);
await page.screenshot({ path: outputPath, type: 'png' });

const domObservation = await page.evaluate(() => {
  const svgElement = document.querySelector('svg');
  const rect = svgElement?.getBoundingClientRect();
  return {
    svg: svgElement
      ? {
          width: svgElement.getAttribute('width'),
          height: svgElement.getAttribute('height'),
          viewBox: svgElement.getAttribute('viewBox'),
          renderedWidth: rect?.width,
          renderedHeight: rect?.height,
        }
      : null,
    documentFontsStatus: document.fonts.status,
    dejavuSansAvailable: document.fonts.check('16px "DejaVu Sans"'),
    text: document.body?.innerText ?? document.documentElement.textContent,
  };
});

const png = await readFile(outputPath);
const pngDimensions = {
  width: png.readUInt32BE(16),
  height: png.readUInt32BE(20),
};
const report = {
  renderer: 'Playwright Chromium',
  playwrightVersion: '1.59.0 (repo package)',
  browserVersion: await browser.version(),
  executablePath: chromium.executablePath(),
  viewport: { width: 1600, height: 900 },
  deviceScaleFactor: 1,
  input: inputPath,
  inputSha256: createHash('sha256').update(svg).digest('hex'),
  output: outputPath,
  outputSha256: createHash('sha256').update(png).digest('hex'),
  outputBytes: png.byteLength,
  pngDimensions,
  domObservation,
  elapsedMs: Math.round(performance.now() - started),
};
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
await browser.close();
console.log(JSON.stringify(report, null, 2));
