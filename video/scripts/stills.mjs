// Usage: node scripts/stills.mjs <comp> <outdir> <sec,sec,...>
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [comp, outDir, list] = process.argv.slice(2);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell';
const composition = await selectComposition({serveUrl, id: comp, browserExecutable});
for (const s of list.split(',')) {
  const frame = Math.round(parseFloat(s) * 30);
  await renderStill({composition, serveUrl, frame, output: path.join(outDir, `${comp}-${String(Math.round(parseFloat(s)*10)).padStart(4, '0')}.jpg`), browserExecutable, imageFormat: 'jpeg', jpegQuality: 80});
  console.log('done', s);
}
