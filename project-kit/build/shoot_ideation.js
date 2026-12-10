/* Screenshots of the ideation page (ideation/index.html): the top, and each of the five styles (tab), full section.
   node shoot_ideation.js <index.html> <out dir> */
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [page, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(page)); await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(out, 'ideation-top.png') });
  const names = ['ten-people', 'living-bar', 'three-doors', 'effort-meter', 'whiteboard-teacher'];
  const secs = await p.$$('.style');
  console.log('style sections', secs.length);
  for (let i = 0; i < secs.length; i++) {
    const head = (await secs[i].innerText()).split('\n').slice(0, 3).join(' | ');
    await secs[i].screenshot({ path: path.join(out, `ideation-${i + 1}-${names[i]}.png`) });
    console.log(i + 1, names[i], '<-', head.slice(0, 90));
  }
  const cmp = await p.$('.compare'); if (cmp) { await cmp.screenshot({ path: path.join(out, 'ideation-compare.png') }); console.log('compare ok'); }
  console.log('errors', errs); await b.close();
})();
