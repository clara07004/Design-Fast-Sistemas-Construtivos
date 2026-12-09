const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = __dirname;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const url = 'file:///' + path.join(dir, 'post-01.html').split(String.fromCharCode(92)).join('/');
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.screenshot({ path: path.join(dir, 'posts prontos', 'post-01.png') });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
