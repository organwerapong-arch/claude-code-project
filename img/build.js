/* Draws the app's icon files from appIcon() in js/brand.js. Needs Playwright. Run: node img/build.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), { chromium } = require('playwright');
const read = f => fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), draw = vm.runInNewContext(read('brand-art.js') + read('brand.js') + ';k => appIcon("", k)', {});
(async () => {
  const b = await chromium.launch();
  for (const [name, size, k] of [['icon-192', 192, 1], ['icon-512', 512, 1], ['icon-mask', 512, .78]]) {   /* Android cuts the last one to a circle */
    const p = await b.newPage({ viewport: { width: size, height: size } }); await p.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${draw(k)}`); await p.screenshot({ path: path.join(__dirname, name + '.png') }); await p.close();
  }
  await b.close();
})();
