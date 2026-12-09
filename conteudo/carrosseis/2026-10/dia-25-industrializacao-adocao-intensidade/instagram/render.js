const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const dir = __dirname, out = process.env.OUT_DIR || path.join(dir, 'posts prontos');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const n of ['01','02','03','04','05','06']) {
    await p.goto('file:///' + path.join(dir, `slide-${n}.html`).split(path.sep).join('/'), { waitUntil: 'networkidle' });
    await p.screenshot({ path: path.join(out, `slide-${n}.png`) });
  }
  await b.close();
})();
