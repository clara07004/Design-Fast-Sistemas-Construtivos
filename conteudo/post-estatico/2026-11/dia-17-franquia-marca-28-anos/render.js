const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const dir = __dirname;
  const out = path.join(dir, 'posts prontos');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file:///' + path.join(dir, 'post-01.html').replace(/\\/g, '/'), { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(out, 'post-01.png') });
  await b.close();
  console.log('ok post-01');
})().catch(e => { console.error(e); process.exit(1); });
