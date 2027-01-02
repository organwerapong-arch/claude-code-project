/* Prints the page made by page.py, each sheet on one A4 landscape page. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1069, height: 741 } });
  await p.goto('file://' + process.argv[2]); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => document.querySelectorAll('section').forEach(s => { let z = .86; do s.style.zoom = z; while (s.getBoundingClientRect().height > 715 && (z -= .02) > .4); }));
  await p.pdf({ path: process.argv[3], preferCSSPageSize: true, printBackground: true }); await b.close();
})();
