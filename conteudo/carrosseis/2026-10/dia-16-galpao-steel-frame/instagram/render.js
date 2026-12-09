// uso: NODE_PATH=<npx cache>/node_modules node render.js [01 02 ...]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const dir = __dirname;
  const out = path.join(dir, 'posts prontos');
  fs.mkdirSync(out, { recursive: true });
  const nums = process.argv.slice(2).length ? process.argv.slice(2) : ['01','02','03','04','05','06'];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const n of nums) {
    await page.goto('file:///' + path.join(dir, `slide-${n}.html`).replace(/\\/g, '/'), { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(out, `slide-${n}.png`) });
    console.log('ok slide-' + n);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
