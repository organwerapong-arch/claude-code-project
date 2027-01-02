/* Draws the app's icon files from appIcon() in js/brand.js. Needs Playwright. Run: node img/build.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), { chromium } = require('playwright');
const read = f => fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), svg = vm.runInNewContext(read('brand-art.js') + read('brand.js') + ';appIcon()', {});
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 192, height: 192 } });
  await p.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`); await p.screenshot({ path: path.join(__dirname, 'icon-192.png') }); await b.close();
})();
