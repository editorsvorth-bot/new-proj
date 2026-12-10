/* Renders the style sheets for the project PDF from the FINAL player build (same engine + kit as the MP4).
   node render_sheets.js <player.html> <out dir> */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [page, outDir] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(page)); await p.waitForTimeout(1500);
  const sheets = await p.evaluate(() => {
    const W = 1920, H = 1080, out = {};
    const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      g.fillStyle = PAL.cream; g.fillRect(0, 0, W, H); dotGrid(g, { x: 0, y: 0, z: 1, r: 0 }); return [c, g]; };
    const lbl = (g, s, x, y, size = 26, col = PAL.ink, face = 'label') => { g.save(); g.font = font(face, size); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); g.restore(); };
    const fitSize = (g, s, size, maxW, face = 'label') => { g.save(); let z = size; g.font = font(face, z); while (g.measureText(s).width > maxW && z > 16) { z--; g.font = font(face, z); } g.restore(); return z; };
    const title = (g, s, sub, sub2) => { headline(g, s, 70, 110, 1, { size: 64, red: [0] });
      if (sub) subline(g, sub, 72, 160, 1, 0, { size: fitSize(g, sub, 30, W - 150), color: PAL.gray, face: 'label' });
      if (sub2) subline(g, sub2, 72, 200, 1, 0, { size: fitSize(g, sub2, 26, W - 150, 'body'), color: PAL.gray, face: 'body' }); };
    const wrapLbl = (g, s, x, y, size, col, face, maxW, lh) => { g.save(); g.font = font(face, size); const lines = []; let cur = '';
      s.split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); lines.push(cur); g.restore();
      lines.forEach((l, i) => lbl(g, l, x, y + i * lh, size, col, face)); return lines.length; };
    const line = (g, y, x0 = 40, x1 = W - 40) => { g.save(); g.strokeStyle = PAL.ink; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.restore(); };
    NOW = 1.5;
    // ---------- poses ----------
    { const [c, g] = mk(); title(g, 'POSES', 'Engine rig: angles from straight down; every figure in a scene shares one scale');
      const ks = Object.keys(POSES); line(g, 820);
      ks.forEach((k, i) => { const x = 130 + i * 207; drawStickman(g, { x, y: 820, s: .95, pose: POSES[k], facing: 1, color: PAL.ink, expr: 'neutral' }); lbl(g, k, x, 880, 32); });
      lbl(g, 'Rig (scale 1): head r 36 · neck 12 · torso 112 · upper arm 60 · forearm 56 · thigh 70 · shin 68 · foot 16 · stroke 13 · walkPose(phase) for walking', W / 2, 990, 26, PAL.gray, 'body');
      out.poses = c.toDataURL('image/png'); }
    // ---------- expressions ----------
    { const [c, g] = mk(); title(g, 'EXPRESSIONS', 'Faces carry the script\'s feelings and change on the spoken word; blinks every ~3.4-5 s');
      const ex = ['neutral', 'happy', 'sad', 'confused', 'surprised', 'angry', 'closed']; line(g, 860);
      ex.forEach((e, i) => { const x = 170 + i * 265; drawStickman(g, { x, y: 860, s: 1.25, pose: POSES.stand, facing: 1, color: i % 2 ? PAL.red : PAL.ink, expr: e }); lbl(g, e, x, 920, 34); });
      out.expressions = c.toDataURL('image/png'); }
    // ---------- cast ----------
    { const [c, g] = mk(); title(g, 'THE CAST', 'Looks and actions come from how the script describes each group; kinds are shown only after they are named');
      const G1 = 505, G2 = 930; line(g, G1); line(g, G2);
      const S = .8;
      const row1 = [
        ['Before named', 'neutral ink, no accessories', x => person(g, { x, y: G1, s: S, pose: POSES.stand, color: PAL.ink, expr: 'neutral', seed: 3 })],
        ['NEVER BUY', 'named: red · bucket hat · arms crossed', x => { person(g, { x, y: G1, s: S, pose: POSES.cross, color: PAL.red, expr: 'neutral', wear: 'bucket', seed: 1 }); }],
        ['NEVER BUY', 'its partner: backwards cap · gray when inactive', x => person(g, { x, y: G1, s: S, pose: POSES.cross, color: rgba(PAL.gray, .9), expr: 'neutral', wear: 'capBack', seed: 4 })],
        ['NEVER BUY', '"can\'t pay": empty wallet tipped over', x => { const r = person(g, { x, y: G1, s: S, pose: POSES.reach, facing: 1, color: PAL.red, expr: 'sad', wear: 'bucket', seed: 1 }); emptyWallet(g, r.handF[0], r.handF[1], .9, 1, 1); }],
        ['SALES', 'ink · red tie · briefcase', x => { salesman(g, { x, y: G1, s: S, pose: POSES.stand, facing: 1, expr: 'happy', seed: 2 }); briefcase(g, x + 95, G1, .8, 1); }],
        ['SALES', 'effort wasted: slumps, sad', x => salesman(g, { x, y: G1, s: S, pose: POSES.slump, facing: -1, expr: 'sad', seed: 2 })],
      ];
      const row2 = [
        ['DEFINITELY BUY', 'named: red · specs · ticked phone', x => sureBuyer(g, { x, y: G2, s: S, pose: POSES.stand, facing: 1, color: PAL.red, expr: 'happy', wear: 'specs', seed: 3 }, 1)],
        ['DEFINITELY BUY', 'after buying: shopping bag', x => { const r = person(g, { x, y: G2, s: S, pose: POSES.stand, facing: 1, color: PAL.red, expr: 'happy', wear: 'specs', seed: 3 }); shopBag(g, r.handF[0], r.handF[1], .8, 1); }],
        ['DEFINITELY BUY', 'later scenes: gray · specs · phone', x => sureBuyer(g, { x, y: G2, s: S, pose: POSES.stand, facing: 1, color: rgba(PAL.gray, .9), expr: 'neutral', wear: 'specs', seed: 5 }, 1)],
        ['CONFUSED', 'red · beanie · shrug', x => person(g, { x, y: G2, s: S, pose: POSES.shrug, facing: 1, color: PAL.red, expr: 'confused', wear: 'beanie', seed: 6 })],
        ['CONFUSED', 'red · hair bun · head-scratch', x => person(g, { x, y: G2, s: S, pose: POSES.think, facing: -1, color: PAL.red, expr: 'confused', wear: 'bun', seed: 7 })],
        ['CONFUSED', 'red · cap · shrug', x => person(g, { x, y: G2, s: S, pose: POSES.shrug, facing: 1, color: PAL.red, expr: 'confused', wear: 'cap', seed: 8 })],
      ];
      [[row1, G1], [row2, G2]].forEach(([row, gy]) => row.forEach(([a, bb, fn], i) => { const x = 170 + i * 315; fn(x); lbl(g, a, x, gy + 42, 26); wrapLbl(g, bb, x, gy + 74, 21, PAL.gray, 'body', 290, 26); }));
      out.cast = c.toDataURL('image/png'); }
    // ---------- wearables ----------
    { const [c, g] = mk(); title(g, 'WEARABLES', 'Drawn in code: ink on red figures, gray/cream on ink figures', 'Crowd slots, left to right (WEAR): bucket · capBack · specs · specs · beanie · bun · cap · none · bun · beanie');
      const kinds = ['cap', 'capBack', 'beanie', 'bucket', 'bun', 'specs', 'none']; const GY1 = 590, GY2 = 975; line(g, GY1); line(g, GY2);
      kinds.forEach((k, i) => { const x = 170 + i * 265; person(g, { x, y: GY1, s: 1.0, pose: POSES.stand, facing: 1, color: PAL.red, expr: 'neutral', wear: k === 'none' ? null : k, seed: 3 }); lbl(g, k, x, GY1 + 42, 30); });
      const k2 = [['cap', PAL.ink], ['specs', PAL.ink], ['beanie', PAL.ink]];
      k2.forEach(([k, col], i) => { const x = 170 + i * 265; person(g, { x, y: GY2, s: .9, pose: POSES.stand, facing: 1, color: col, expr: 'neutral', wear: k, seed: 3 }); lbl(g, k + ' on ink', x, GY2 + 40, 26); });
      salesman(g, { x: 1040, y: GY2, s: .9, pose: POSES.point, facing: 1, expr: 'happy', seed: 2 }); lbl(g, 'red tie · follow-through sway', 1040, GY2 + 40, 26);
      briefcase(g, 1370, GY2, 1.2, 1); lbl(g, 'briefcase', 1370, GY2 + 40, 26);
      const r = person(g, { x: 1650, y: GY2, s: .9, pose: POSES.stand, facing: 1, color: PAL.red, expr: 'happy', wear: 'specs', seed: 3 }); shopBag(g, r.handF[0], r.handF[1], 1, 1); lbl(g, 'shopping bag', 1650, GY2 + 40, 26);
      out.wearables = c.toDataURL('image/png'); }
    // ---------- props A ----------
    { const [c, g] = mk(); title(g, 'PROPS: WINDOWS, CHECKLISTS, OBJECTS', 'Concrete script ideas drawn as objects (palette only, rounded corners, ink outlines)');
      browserWin(g, 70, 220, 600, 430, 'AMAZON', 1, (x, y) => ['WANT IT', 'SEE PRODUCT', 'SEARCH', 'DESCRIPTION', 'DETAILS', 'FEATURES'].forEach((s, i) => checkRow(g, s, x + 40, y + 46 + i * 60, i < 4 ? 1 : 0.3, { size: 32 })));
      browserWin(g, 740, 220, 520, 380, 'OUR WEBSITE', 1, (x, y) => ['ABOUT US', 'WHAT WE SELL', 'DECIDED'].forEach((s, i) => checkRow(g, s, x + 40, y + 70 + i * 80, 1)));
      lbl(g, 'browserWin + checkRow (ticks on the spoken word)', 370, 700, 24, PAL.gray, 'body'); lbl(g, 'the same window morphs AMAZON → OUR WEBSITE', 1000, 650, 24, PAL.gray, 'body');
      cart(g, 1460, 560, 1, 1); crossMark(g, 1460, 500, 80, 1, 16); tag(g, 'NOT JUST CART', 1460, 640, 1, { size: 28 }); lbl(g, 'cart (crossed out)', 1460, 700, 24, PAL.gray, 'body');
      featureScroll(g, 1760, 250, 300); lbl(g, 'FEATURES scroll', 1760, 600, 24, PAL.gray, 'body');
      emptyWallet(g, 160, 900, 1.2, 1, 0); lbl(g, 'empty wallet (open)', 160, 990, 24, PAL.gray, 'body');
      emptyWallet(g, 400, 900, 1.2, 1, 1); lbl(g, 'tipped upside down', 400, 990, 24, PAL.gray, 'body');
      shopBag(g, 620, 820, 1.2, 1); lbl(g, 'shopping bag', 620, 990, 24, PAL.gray, 'body');
      briefcase(g, 840, 950, 1.3, 1); lbl(g, 'briefcase', 840, 990, 24, PAL.gray, 'body');
      fillPoly(g, rrectPoly(1010, 870, 72, 60, 8), PAL.ink); fillPoly(g, rrectPoly(1038, 870, 16, 60, 3), PAL.red); lbl(g, 'product box', 1046, 990, 24, PAL.gray, 'body');
      sureBuyer(g, { x: 1260, y: 960, s: .7, pose: POSES.stand, facing: 1, color: PAL.red, expr: 'happy', wear: 'specs', seed: 3 }, 1); lbl(g, 'ticked phone', 1260, 990, 24, PAL.gray, 'body');
      tag(g, 'LEAD', 1500, 900, 1, { bg: PAL.red, size: 38 }); lbl(g, 'LEAD ticket (handed over in an arc)', 1560, 990, 24, PAL.gray, 'body');
      out.propsA = c.toDataURL('image/png'); }
    // ---------- props B ----------
    { const [c, g] = mk(); title(g, 'PROPS: BUBBLES, TAGS, MARKS', 'Speech and thought bubbles, question bubbles with pictures, pills, ticks and the stamp X');
      const Q = [['Do I need it?', 'need'], ['Buy it from whom?', 'whom'], ['Will I use it?', 'use'], ['Now or later?', 'when'], ['Or something else?', 'else']];
      g.save(); g.font = font('label', 32); const qw = Q.map(([s]) => g.measureText(s).width + 48); g.restore();
      const ext = qw.map(w => w + 56), gap = 26; let qx = (W - (ext.reduce((a, b) => a + b, 0) + gap * (Q.length - 1))) / 2;
      Q.forEach(([s, ic], i) => { const cx = qx + 56 + qw[i] / 2 - 22; qBubble(g, s, cx, 290, cx + 22, 420, 1, ic, 1); qx += ext[i] + gap; });
      lbl(g, 'qBubble: picture + question; older questions dim to ~30%', W / 2, 390, 24, PAL.gray, 'body');
      speechBubble(g, 'WHAT WE HAVE', 330, 520, 360, 640, 1, { size: 34 }); speechBubble(g, 'THIS IS THE PRICE', 760, 520, 720, 640, 1, { size: 34 });
      lbl(g, 'speechBubble (the 1:04 lines)', 540, 650, 24, PAL.gray, 'body');
      thoughtBubble(g, 1110, 680, 1210, 560, 64, 1, (g2, rr, q) => { g2.font = font('head', 84); g2.fillStyle = PAL.red; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText('?', 0, 6); });
      lbl(g, 'thought bubble "?"', 1180, 690, 24, PAL.gray, 'body');
      pitchBubble(g, 1480, 560, 1.4, PAL.ink, 1); pitchBubble(g, 1640, 560, 1.4, PAL.gray, 1); lbl(g, 'pitch bubbles (ink → gray when they bounce off)', 1560, 650, 24, PAL.gray, 'body');
      const tags = [['SALES', PAL.ink, 30], ['NEVER BUY', PAL.red, 30], ['LEAD', PAL.red, 38], ['CLARITY', PAL.red, 44], ['DEFINITELY BUY', PAL.ink, 34], ['NOT JUST CART', PAL.ink, 28]];
      const tw = tags.map(([s, bg, size]) => { g.save(); g.font = font('label', size); const w = g.measureText(s).width + size * 1.1; g.restore(); return w; });
      let tx = (W - (tw.reduce((a, b) => a + b, 0) + 50 * (tags.length - 1))) / 2; tags.forEach(([s, bg, size], i) => { tag(g, s, tx + tw[i] / 2, 790, 1, { bg, size }); tx += tw[i] + 50; });
      lbl(g, 'tag pills (ink = neutral, red = the one thing to look at)', W / 2, 860, 24, PAL.gray, 'body');
      badge(g, 640, 950, 1, 'tick', PAL.red, PAL.cream, 34); badge(g, 740, 950, 1, 'tick', PAL.ink, PAL.cream, 30); lbl(g, 'tick badges', 690, 1030, 24, PAL.gray, 'body');
      stampX(g, 1200, 935, 40, 1); lbl(g, 'stamp X (lands like a rubber stamp)', 1200, 1030, 24, PAL.gray, 'body');
      out.propsB = c.toDataURL('image/png'); }
    // ---------- spine bar ----------
    { const [c, g] = mk(); title(g, 'THE SPINE BAR', 'One proportional bar carries the structure: SHARES [0.2, 0.2, 0.6], 1 figure = 10%');
      const ink = PAL.ink;
      const cap = (s, y) => subline(g, s, 260, y, 1, 0, { size: 26, color: PAL.gray, face: 'body' });
      cap('1 · one bar grows (cue 2)', 232); spineBar(g, .65, [ink, ink, ink], 0, [], { y: 250, crack: 0 });
      cap('2 · it cracks into its shares with a thud', 368); spineBar(g, 1, [ink, ink, ink], 1, [], { y: 404, crack: .45 });
      cap('3 · "Never Buy" spoken: first 20% red, the rest dim (scene 1)', 522); spineBar(g, 1, [PAL.red, rgba(ink, .45), rgba(ink, .45)], [1, 0, 0], [1, 0, 0], { y: 540 });
      cap('4 · scene 5: the 60% cross-fades to red on "60 percentage"; each label appears on its name', 702); spineBar(g, 1, [rgba(PAL.gray, .9), rgba(PAL.gray, .9), PAL.red], 1, [1, 1, 1], { y: 720 });
      cap('5 · ending: the thread lands as the 60% of a compact bar (labels only under the 60%)', 880); spineBar(g, 1, [rgba(PAL.gray, .9), rgba(PAL.gray, .9), PAL.red], [1, 1, 1], [0, 0, 1], { x: 260, w: 1100, y: 898, labSize: 28 });
      miniBar(g, 1, 1); subline(g, 'corner miniBar (scenes 3-4)', 1540, 100, 1, 0, { size: 22, color: PAL.gray, face: 'body', align: 'center' }); 
      out.spine = c.toDataURL('image/png'); }
    // ---------- layout grid (over a real frame) ----------
    { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); renderAt(25.0, g);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = 'rgba(214,40,40,.85)'; g.fillStyle = 'rgba(214,40,40,.95)'; g.lineWidth = 3; g.setLineDash([14, 10]);
      g.strokeRect(40, 40, W - 80, H - 80);
      const gl = (s, x, y) => { g.save(); g.setLineDash([]); g.font = font('label', 24); const w = g.measureText(s).width; g.fillStyle = 'rgba(244,237,224,.94)'; g.fillRect(x - 6, y - 24, w + 12, 32); g.fillStyle = 'rgba(214,40,40,1)'; g.textAlign = 'left'; g.fillText(s, x, y); g.restore(); };
      const hl = y => { g.beginPath(); g.moveTo(40, y); g.lineTo(W - 40, y); g.stroke(); };
      hl(230); hl(302); hl(860); g.beginPath(); g.moveTo(140, 40); g.lineTo(140, H - 40); g.stroke(); g.strokeRect(1300, 120, 480, 44);
      gl('headline baseline y 230 · 72-96 px, Inter Black', 1080, 222); gl('subline baseline y 302 · 40 px', 760, 294); gl('ground line GY 860 · feet stand on it', 160, 850);
      gl('name tags centred on y GY + 70 = 930', 160, 990); gl('text column x 140', 160, 420); gl('corner bar 1300,120 · 480×44 · scenes 3-4', 1300, 104); gl('safe margin 40 px', 52, 72); gl('1920 × 1080 · 30 fps · frame at 25.0 s, camera at rest', 900, 1020);
      g.restore(); out.layout = c.toDataURL('image/png'); }
    return out;
  });
  for (const [k, v] of Object.entries(sheets)) fs.writeFileSync(path.join(outDir, `sheet-${k}.png`), Buffer.from(v.split(',')[1], 'base64'));
  // frame grids from the production renderAt
  const grid = async (name, items, cols = 4) => {
    const data = await p.evaluate(([items, cols]) => {
      const tw = 640, th = 360, pad = 16, capH = 46, rows = Math.ceil(items.length / cols);
      const c = document.createElement('canvas'); c.width = cols * (tw + pad) + pad; c.height = rows * (th + capH + pad) + pad; const g = c.getContext('2d');
      g.fillStyle = '#F4EDE0'; g.fillRect(0, 0, c.width, c.height);
      items.forEach(([t, cap], i) => { const col = i % cols, row = Math.floor(i / cols), x = pad + col * (tw + pad), y = pad + row * (th + capH + pad);
        const cc = document.createElement('canvas'); cc.width = tw; cc.height = th; renderAt(t, cc.getContext('2d')); g.drawImage(cc, x, y);
        g.strokeStyle = 'rgba(20,20,20,.25)'; g.lineWidth = 2; g.strokeRect(x, y, tw, th);
        g.fillStyle = '#141414'; g.font = '600 20px Inter, sans-serif'; g.textBaseline = 'top'; g.fillText(cap, x + 4, y + th + 10); });
      return c.toDataURL('image/png'); }, [items, cols]);
    fs.writeFileSync(path.join(outDir, `grid-${name}.png`), Buffer.from(data.split(',')[1], 'base64'));
  };
  const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  await grid('thread', [[87.5, '87.5 s · cue 21: the coil draws on'], [93.0, '93.0 s · cue 22: SALES takes the loose end'], [97.2, '97.2 s · cue 23: loops come undone'], [98.3, '98.3 s · second tug'],
    [99.6, '99.6 s · cue 24: straight thread + CLARITY'], [100.7, '100.7 s · released, levels to the 60% width'], [101.45, '101.5 s · sinks behind the group'], [103.2, '103.2 s · lands as the 60% bar, ticks']], 4);
  await grid('transitions', [[10.15, '10.15 s · iris from the red pair (0.7 s)'], [25.9, '25.9 s · diagonal wipe (1.0 s)'], [47.65, '47.65 s · iris from the purchase window'], [68.0, '68.0 s · wipe into the bar'],
    [84.95, '84.95 s · questions collapse into the next scene'], [85.45, '85.45 s · iris from the bubbles']], 3);
  await grid('reveals', [[6.6, '6.6 s · before: everyone neutral'], [9.2, '9.2 s · on "Never Buy" (≈8.6 s)'], [27.6, '27.6 s · "20%" spoken, hero still neutral'], [29.3, '29.3 s · on "Definitely Buy" (≈28.6 s)'],
    [70.4, '70.4 s · "60 percentage": 60% lights red'], [73.0, '73.0 s · on "Confused Buyers" (≈72.3 s)']], 3);
  await grid('motion', [[18.2, '18.2 s · pitch bubble flies'], [19.9, '19.9 s · bounces off the palm, goes gray'], [23.1, '23.1 s · stamp X, SALES slumps'], [46.0, '46.0 s · product flies into the hand'],
    [57.2, '57.2 s · LEAD ticket handed over in an arc'], [60.5, '60.5 s · FEATURES scroll waved off'], [66.8, '66.8 s · handshake + tick'], [79.0, '79.0 s · only the speaker paces (1/3 rule)']], 4);
  const SB = await p.evaluate(() => STORYBOARD.map(f => [f.t, f.title]));
  await grid('boards-1', SB.slice(0, 9).map(([t, s], i) => [t, `${i + 1} · ${fmt(t)} · ${s}`]), 3);
  await grid('boards-2', SB.slice(9).map(([t, s], i) => [t, `${i + 10} · ${fmt(t)} · ${s}`]), 3);
  // full-size hero frames, one per scene
  for (const [t, n] of [[9.5, 'scene1'], [21.0, 'scene2'], [44.5, 'scene3'], [66.8, 'scene4'], [84.4, 'scene5'], [103.3, 'scene6']]) {
    const d = await p.evaluate(t => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; renderAt(t, c.getContext('2d')); return c.toDataURL('image/png'); }, t);
    fs.writeFileSync(path.join(outDir, `frame-${n}.png`), Buffer.from(d.split(',')[1], 'base64'));
  }
  console.log('done; page errors:', errs); await b.close();
})();
