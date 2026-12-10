/* Build THE-20-20-60-PROJECT-KIT.pdf: the style book, every image and the full context.
   Usage:
     npm i marked@12.0.2            (in any folder; pass it with NODE_PATH)
     NODE_PATH=$(npm root -g):<folder>/node_modules node build_pdf.js <project-kit dir> <cache dir>
   Needs Python 3 + Pillow (JPEG copies keep the PDF small) and the Inter font for the page text. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { marked } = require('marked');
// Show raw HTML in the markdown as text: a literal placeholder such as <title> must not become a tag.
marked.use({ renderer: { html(h) { const t = typeof h === 'string' ? h : (h && (h.raw || h.text)) || ''; return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); } } });

const KIT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const CACHE = path.resolve(process.argv[3] || '/tmp/pk-pdf-cache');
const OUT = path.join(KIT, 'THE-20-20-60-PROJECT-KIT.pdf');
fs.mkdirSync(path.join(CACHE, 'img'), { recursive: true });

/* ---------- images: JPEG copies for the PDF ---------- */
const used = new Set();
const img = rel => { used.add(rel); return 'img/' + rel.replace(/[\/]/g, '__').replace(/\.png$/, '.jpg'); };

/* ---------- facts used on the visual pages (same numbers as FULL_CONTEXT.md) ---------- */
const C = [0.0, 2.4, 4.9, 10.5, 13.8, 16.8, 21.5, 26.4, 29.6, 35.0, 39.8, 44.8, 48.0, 52.5, 58.0, 63.2, 68.5, 73.4, 78.4, 81.5, 85.8, 90.6, 96.2, 99.5, 103.686];
const SCN = [
  ['split', 'The 20-20-60 Split', 0, 10.499, '—'], ['never', 'Never Buy', 9.8, 26.399, 'iris 0.7 s'],
  ['definite', 'Definitely Buy', 25.4, 47.999, 'wipe 1.0 s'], ['lead', 'They come as a lead', 47.3, 68.499, 'iris 0.7 s'],
  ['confused', 'Confused Buyers', 67.5, 85.799, 'wipe 1.0 s'], ['clarity', 'Why sales exists', 85.1, 103.728, 'iris 0.7 s']];
const WORDS = [['20%', 7.12], ['Never Buy', 8.58], ['20%', 26.99], ['Definitely Buy', 28.56], ['Definitely Buy tag', 66.41], ['60%', 69.27], ['Confused Buyers', 72.31]];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function timelineSVG() {
  const X = t => 60 + t * 8.9, W = 60 + 104 * 8.9 + 30;
  let s = `<svg viewBox="0 0 ${W} 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter" width="100%">`;
  s += `<line x1="${X(0)}" y1="70" x2="${X(103.7)}" y2="70" stroke="#141414" stroke-width="2"/>`;
  C.forEach((c, i) => {
    s += `<line x1="${X(c)}" y1="62" x2="${X(c)}" y2="78" stroke="#141414" stroke-width="${i === 24 ? 2 : 1.2}"/>`;
    if (i < 24) s += `<text x="${X(c) + 2}" y="56" font-size="11" fill="#8C8C8C" font-weight="600">${i + 1}</text>`;
  });
  [0, 20, 40, 60, 80].forEach(t => { s += `<text x="${X(t)}" y="96" font-size="12" fill="#141414" text-anchor="middle">${t} s</text>`; });
  s += `<text x="${X(103.7)}" y="96" font-size="12" fill="#D62828" text-anchor="end" font-weight="700">end 103.686 s</text>`;
  s += `<text x="${X(0)}" y="30" font-size="13" fill="#141414" font-weight="800">CUES 1–24 (SRT starts)</text>`;
  s += `<rect x="${X(62)}" y="19" width="14" height="14" fill="#D62828"/><text x="${X(62) + 20}" y="30" font-size="12" fill="#141414" font-weight="600">transition (iris 0.7 s / wipe 1.0 s), finishing exactly on the cue</text>`;
  SCN.forEach(([id, name, a, b, tr], i) => {
    const y = 120 + (i % 2) * 50;
    s += `<rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="34" rx="7" fill="${i % 2 ? '#8C8C8C' : '#141414'}"/>`;
    s += `<text x="${X(a) + 10}" y="${y + 22}" font-size="13" fill="#F4EDE0" font-weight="800">${i + 1} ${esc(['SPLIT', 'NEVER BUY', 'DEFINITELY BUY', 'LEAD', 'CONFUSED BUYERS', 'WHY SALES EXISTS'][i])}</text>`;
    if (i > 0) {
      const c = [C[3], C[7], C[12], C[16], C[20]][i - 1];
      s += `<rect x="${X(a)}" y="${y - 4}" width="${X(c) - X(a)}" height="42" fill="#D62828" opacity=".9"/>`;
    }
  });
  const ROW = [0, 1, 0, 1, 0, 1, 2];
  WORDS.forEach(([w, t], i) => {
    const y = 246 + ROW[i] * 30;
    s += `<path d="M ${X(t)} 226 l -6 -10 h 12 z" fill="#D62828"/><line x1="${X(t)}" y1="226" x2="${X(t)}" y2="${y + 2}" stroke="#D62828" stroke-width="1.5"/>`;
    s += `<text x="${X(t) - 6}" y="${y}" font-size="12" fill="#141414" text-anchor="end" font-weight="700">${esc(w)} · ${t} s</text>`;
  });
  return s + '</svg>';
}

/* ---------- page builders ---------- */
const pages = [];
const page = (html, cls = '') => pages.push(`<section class="page ${cls}">${html}</section>`);
const head = (kicker, title, red) => `<div class="kicker">${esc(kicker)}</div><h1 class="ph">${esc(title)}${red ? ` <span class="red">${esc(red)}</span>` : ''}</h1>`;
const fig1 = (rel, cap, h = 148) => `<figure class="f1"><img src="${img(rel)}" style="max-height:${h}mm"><figcaption>${cap}</figcaption></figure>`;
const figN = (items, cols, h) => `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${items.map(([rel, cap]) => `<figure><img src="${img(rel)}" style="max-height:${h}mm;${rel.includes('user-upload') ? 'max-width:100mm;' : ''}"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`;

/* cover */
page(`<div class="cover">
  <div class="kicker">PROJECT KIT · COMPILED 2026-12-10 · FROM THE SESSION OF 2026-11-18</div>
  <h1 class="title">THE 20-20-60 <span class="red">SPLIT</span></h1>
  <div class="covergrid">
    <div><p class="sub">Stickman SRT explainer + the <b>stickman-srt-video</b> master skill: the full context, every style and every image, for a claude.ai Project.</p>
    <b>Inside</b><ol>
      <li>How to use this kit</li><li>Style book: palette, type, layout, rig, cast, props, spine</li><li>Motion and timing on the SRT clock</li>
      <li>The final video: 18 boards, 6 scenes</li><li>Ideation: 5 styles</li><li>The kit's example (reference only)</li>
      <li>Build history: every image, in time order</li><li>Full context (= FULL_CONTEXT.md)</li><li>Project instructions · Memory prompt</li></ol></div>
    <div><img class="hero" src="${img('assets/frame-scene6.png')}">
    <b>At a glance</b><ul>
      <li>Final MP4: 1920×1080, 30 fps, 103.687 s, 18.7 MB, H.264 + AAC; the user's voiceover + 57 code-drawn SFX</li>
      <li>24 Tanglish SRT cues · 6 scenes · 18 storyboard boards</li>
      <li>Scores (wow / understanding): <b>8.62 / 9.4</b> (from 6 / 7.5 at storyboard v1)</li>
      <li>Master skill: stickman-srt-video v1.2.0 (34 files)</li>
      <li>Day-1 cost: $33.19 over 179 calls (API-equivalent)</li>
      <li>Repo: github.com/editorsvorth-bot/new-proj</li></ul></div>
  </div></div>`, 'coverpage');

/* how to use */
page(`${head('0 · START HERE', 'HOW TO USE THIS', 'KIT')}
<table class="big"><tr><th>File</th><th>Where it goes in your new claude.ai Project</th></tr>
<tr><td><b>PROJECT_INSTRUCTIONS.md</b></td><td>Project → <b>Instructions</b>: paste the whole file.</td></tr>
<tr><td><b>MEMORY_PROMPT.md</b></td><td>Paste the block inside it into the project's first chat (or its memory), so Claude saves the facts.</td></tr>
<tr><td><b>THE-20-20-60-PROJECT-KIT.pdf</b> (this file)</td><td>Project → <b>Knowledge</b>: the style book, every image and the full context.</td></tr>
<tr><td><b>FULL_CONTEXT.md</b></td><td>Project → <b>Knowledge</b>: the same context as searchable text, plus Claude's replies word for word.</td></tr>
<tr><td><b>stickman-srt-video.skill</b> (repo <code>dist/</code>)</td><td>Not a project file: it lives in <b>Settings → Capabilities → Skills</b>. Your account already has v1.2.0 (checked 2026-12-10).</td></tr></table>
<div class="cols2">
<div><h3>How a new video runs</h3><ol class="steps">
<li><b>Start:</b> "Use stickman-srt-video for a new video", with the title, script, SRT (made from the same voiceover) and voiceover.</li>
<li><b>Stages 0–3</b> run by themselves: intake, understand, design, storyboard. A report follows each stage.</li>
<li><b>Stage 4 · STOP:</b> the approval page. Each board gets Approve / Needs changes and its own comment box. Reply "reviewed" or APPROVED.</li>
<li><b>Stages 5–7:</b> polish, checks, render with your voiceover.</li>
<li><b>Stage 8 · STOP:</b> the MP4, wow/understanding scorecard, check results and token cost. Ask for changes by scene or time.</li></ol></div>
<div><h3>The rules every video follows</h3><ul class="rules">
<li>SRT is the clock; reveals land on the spoken word</li><li>Stickman; cream / black / red / gray only</li>
<li>Salesperson: red tie; others: accessories and actions that fit their nature</li><li>No plain arrows; same height; inside the box</li>
<li>No overlaps; clear text (≤ 12 words); camera moves where useful</li><li>Smooth: nothing still &gt; 1.5 s, no jumps</li>
<li>Script-only content; everything drawn in code</li><li>Your voiceover; MP4; scorecard + cost every time</li></ul></div></div>`);

/* 1 style book: palette + type + layout */
page(`${head('1 · STYLE BOOK', 'PALETTE, TYPE', 'AND LAYOUT')}
<div class="swatches">
 <div class="sw" style="background:#141414;color:#F4EDE0"><b>INK</b><span>#141414</span><i>figures, outlines, headlines · neutral before a group is named</i></div>
 <div class="sw" style="background:#D62828;color:#F4EDE0"><b>RED</b><span>#D62828</span><i>the ONE thing to look at now: the named group, the key word, the stamp</i></div>
 <div class="sw" style="background:#F4EDE0;color:#141414;border:1.5px solid #141414"><b>CREAM</b><span>#F4EDE0</span><i>every background · faces · text on dark</i></div>
 <div class="sw" style="background:#8C8C8C;color:#141414"><b>GRAY</b><span>#8C8C8C</span><i>past / inactive groups, guides, dot grid, sublines</i></div></div>
<div class="cols2 tight">
<div class="spec"><div class="h1spec">THE 20-20-60 <span class="red">SPLIT</span></div>
<div class="h2spec">LIKE AMAZON <span class="red">BUYERS</span></div>
<div class="subspec">However hard we sell</div><div class="tagspec"><span>SALES</span><span class="r">NEVER BUY</span><span class="g">CONFUSED BUYERS</span></div>
<p class="note">Headline: 900-weight "Arial Black" / "Segoe UI Black" (asked for by the engine), uppercase, one red key word, word-by-word rise. Labels 700 "Segoe UI"; sublines 500 "Segoe UI". This container (Linux) has neither, so every render and the MP4 use <b>Inter</b>, as on this page. Bundling a font is an open decision.</p></div>
<div><table class="small"><tr><th>Element</th><th>Value (1920 × 1080, 30 fps)</th></tr>
<tr><td>Headline</td><td>x 140, baseline y 230, 72–96 px</td></tr><tr><td>Subline</td><td>baseline y 302, 40 px (S1 opener 44 px gray, centred, y 210)</td></tr>
<tr><td>Ground line</td><td>GY = 860 (feet on it)</td></tr><tr><td>Name tags</td><td>centred on y GY + 70 = 930, 30 px</td></tr>
<tr><td>Spine bar</td><td>x 260, w 1400, h 64; shares .2 / .2 / .6; slot i at 330 + 140·i</td></tr>
<tr><td>Corner miniBar</td><td>1300, 120, 480 × 44 (scenes 3–4), no numbers</td></tr><tr><td>Safe margin · text</td><td>40 px · ≥ 24 px · ≤ 12 words on screen</td></tr>
<tr><td>Rig (scale 1)</td><td>head r 36, neck 12, torso 112, arm 60 + 56, leg 70 + 68, foot 16, stroke 13</td></tr>
<tr><td>Blinks · tie</td><td>every 3.4–4.9 s for 0.13 s · tie sway 0.07·sin(2.4 t)</td></tr>
<tr><td>Dot grid</td><td>gray α .28, 4 px dots every 60 px, parallax .35</td></tr>
<tr><td>Transitions</td><td>iris 0.7 s · diagonal wipe 1.0 s · finish ON the cue</td></tr></table></div></div>`);

const SHEETS = [
  ['sheet-poses', 'POSES', 'The engine poses (stand, point, shrug, think, cheer, cross, slump, reach, stop) + the walk cycle. Poses blend (poseMix) over 0.3–0.6 s; never snap.'],
  ['sheet-expressions', 'EXPRESSIONS', 'Seven faces drawn in cream on the head: neutral, happy, sad, confused, surprised, angry, closed (blinks). The expression changes on the word that names the feeling.'],
  ['sheet-cast', 'CAST AND CHARACTER KITS', 'Who is who, in each state. Red = the group being talked about now; gray = past; ink = neutral before a group is named. One scale per scene.'],
  ['sheet-wearables', 'WEARABLES AND THE SALESMAN', 'The crowd slots (WEAR) and props that show each group\'s nature; the salesman has a red tie that sways (follow-through) and a briefcase.'],
  ['sheet-propsA', 'PROPS A', 'Everything drawn in code: the browser window (AMAZON → OUR WEBSITE), checklist rows, cart, features scroll and card, the empty wallet, product pitch bubbles.'],
  ['sheet-propsB', 'PROPS B', 'Question bubbles with icons (need, whom, use, when, else), tags, tick badges and the rubber-stamp X.'],
  ['sheet-spine', 'THE SPINE OBJECT', 'One 20 | 20 | 60 bar carries the whole video: it draws, cracks into its shares, carries labels, returns in compact form at the end and as the corner miniBar.'],
  ['sheet-layout', 'LAYOUT GUIDES', 'The fixed layout on a real frame (25.0 s, camera at rest): headline and subline baselines, the ground line, the name-tag line, the text column, the corner bar and the safe margin.']];
SHEETS.forEach(([f, t, cap], i) => page(`${head('1 · STYLE BOOK · ' + (i + 1) + '/8', t)}${fig1('assets/' + f + '.png', cap, 150)}`));

/* 2 motion & timing */
page(`${head('2 · MOTION AND TIMING', 'SCENES ON THE', 'SRT CLOCK')}
<div class="svgbox">${timelineSVG()}</div>
<div class="cols2 tight"><table class="small"><tr><th>#</th><th>Scene</th><th>Cues</th><th>Start</th><th>End</th><th>Enters</th></tr>
${SCN.map(([id, n, a, b, tr], i) => `<tr><td>${i + 1}</td><td>${esc(n)} <span class="muted">(${id})</span></td><td>${['1–3', '4–7', '8–12', '13–16', '17–20', '21–24'][i]}</td><td>${a}</td><td>${b}</td><td>${tr}</td></tr>`).join('')}</table>
<table class="small"><tr><th>Word (wordAt, 0.1 s lead)</th><th>Cue</th><th>Time</th></tr>
${[['"20 percentage"', 3, 7.12], ['"Never Buy"', 3, 8.58], ['"20 percentage"', 8, 26.99], ['"Definitely Buy"', 8, 28.56], ['"Definitely Buy"', 16, 66.41], ['"60 percentage"', 17, 69.27], ['"Confused Buyers"', 17, 72.31]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]} s</td></tr>`).join('')}</table></div>
<p class="note">Each scene is fully open exactly on its first cue (it starts 0.7 s / 1.0 s earlier) and ends 1 ms before the next cue. Music is off (the voiceover has its own bed). 57 SFX: draw 7, thud 6, pop 20, whoosh 10, click 11, chime 3, on the SFX bus at 0.35 under the voice.</p>`);

const GRIDS = [
  ['grid-reveals', 'WORD-TIMED REVEALS', 'Nothing is revealed before it is spoken: 6.6, 9.2 s (Never Buy at 8.58) · 27.6, 29.3 s (Definitely Buy at 28.56) · 70.4, 73.0 s (Confused Buyers at 72.31).'],
  ['grid-transitions', 'TRANSITIONS', 'Iris and wipe, alternating; each finishes exactly on its cue: 10.15, 25.9, 47.65, 68.0, 84.95, 85.45 s.'],
  ['grid-motion', 'ACTING AND CAMERA', 'Pitch bubbles bounce off the palm, the stamp, the purchase, the LEAD hand-off, the features scroll, the handshake, the pacing crowd: 18.2, 19.9, 23.1, 46.0, 57.2, 60.5, 66.8, 79.0 s.'],
  ['grid-thread', 'THE CLARITY ENDING', 'One continuous thread: the coil, the pull (two tugs), CLARITY, the drop, the 60% bar, ticks and arms up inside the box: 87.5, 93.0, 97.2, 98.3, 99.6, 100.7, 101.45, 103.2 s.']];
GRIDS.forEach(([f, t, cap]) => page(`${head('2 · MOTION AND TIMING', t)}${fig1('assets/' + f + '.png', cap, 140)}`));

/* 3 final video */
page(`${head('3 · THE FINAL VIDEO', 'STORYBOARD BOARDS', '1–9')}${fig1('assets/grid-boards-1.png', 'Boards 1–9: 1.6 buyers walk in · 4.6 the bar splits · 9.5 first 20% = Never Buy · 13.4 why are they here? · 21.0 no need, empty wallet, pitches bounce off · 25.1 sales not needed · 29.3 20% Definitely Buy · 44.5 like an Amazon buyer · 47.0 purchase, done.', 146)}`);
page(`${head('3 · THE FINAL VIDEO', 'STORYBOARD BOARDS', '10–18')}${fig1('assets/grid-boards-2.png', 'Boards 10–18: 53.5 our website, about us · 57.4 they come as a lead · 62.8 no need to sell features · 67.2 what we have + the price → buy · 73.0 60% confused buyers · 84.7 their five questions · 90.2 so many confusions · 95.8 help arrives · 103.39 why sales exists.', 146)}`);
const FR = [
  ['frame-scene1', '1 · THE 20-20-60 SPLIT (9.5 s)', '"Let me explain it with a diagram" · THE 20-20-60 SPLIT · 20% NEVER BUY (word-timed) · bar 20 / 20 / 60 · NEVER BUY'],
  ['frame-scene2', '2 · NEVER BUY (21.0 s)', 'SALES · NEVER BUY · WHY ARE THEY HERE? / Not them. Not us. · NO NEED. CAN\'T PAY. · THEY WON\'T BUY / However hard we sell · SALES? NOT NEEDED. / Our effort here = waste of time'],
  ['frame-scene3', '3 · DEFINITELY BUY (44.5 s)', '20% DEFINITELY BUY · LIKE AMAZON BUYERS · AMAZON: WANT IT, SEE PRODUCT, SEARCH, DESCRIPTION, DETAILS, FEATURES · NOT JUST CART · PURCHASE'],
  ['frame-scene4', '4 · THEY COME AS A LEAD (66.8 s)', 'OUR WEBSITE: ABOUT US, WHAT WE SELL, DECIDED · SAME WITH US · THEY COME AS A LEAD · LEAD · NO NEED TO SELL FEATURES · THEY\'LL SURELY BUY · WHAT WE HAVE / THIS IS THE PRICE · DEFINITELY BUY'],
  ['frame-scene5', '5 · CONFUSED BUYERS (84.4 s)', '60% CONFUSED BUYERS · Do I need it? · Buy it from whom? · Will I use it? · Now or later? · Or something else?'],
  ['frame-scene6', '6 · WHY SALES EXISTS (103.3 s)', 'SO MANY CONFUSIONS / They need help to decide · ONLY WITH HELP / can they decide what they need · THIS IS WHY SALES EXISTS / Clarity. Help to decide. · CLARITY · SALES · CONFUSED BUYERS']];
for (let i = 0; i < 6; i += 2) page(`${head('3 · THE FINAL VIDEO', 'SCENES AND EVERY', 'ON-SCREEN WORD')}${figN(FR.slice(i, i + 2).map(([f, t, txt]) => ['assets/' + f + '.png', `<b>${esc(t)}</b><br>${esc(txt)}`]), 2, 80)}`);

/* 4 ideation */
page(`${head('4 · IDEATION (14:02)', 'FIVE STYLES, ONE', 'SRT CLOCK')}${fig1('assets/ideation-top.png', 'The ideation page (https://claude.ai/artifact/7XnzU3hbt2CFk57ADR85iq): 24 cues, 1:43.686, 5 styles, 70 beats, audit 75/75. Parse SRT → translate (24 glosses) → explore (10 tried, 5 kept) → plan with 5 skills → audit round 1 (5 issues in 3 styles) → fix + round 2.', 140)}`);
const IDS = [
  ['ideation-1-ten-people', 'TEN PEOPLE · storyboard-previsualization', '10 stickmen, each = 10%; they turn gray / black / red as each group is named. "Out of every ten people, only the six confused ones need a salesperson." 13 beats.'],
  ['ideation-2-living-bar', 'LIVING BAR · motion-graphics-direction', 'A 20 | 20 | 60 bar stays on screen and fills with people. Closest to "explain diagrammatically"; the final video uses this spine. 13 beats.'],
  ['ideation-3-three-doors', 'THREE DOORS · explainer-video-production', 'A salesman opens three doors; door width = share. 11 beats.'],
  ['ideation-4-effort-meter', 'EFFORT METER · explainer-video', 'A red effort battery drains on Never Buy, barely moves on Definitely Buy, and is only useful on the Confused 60%. 9 beats.'],
  ['ideation-5-whiteboard-teacher', 'WHITEBOARD TEACHER · scripting-and-storyboarding', 'A teacher draws the pie live; one shot per subtitle line. 24 beats. (Later ruled out: the kit\'s style guide says "not doodles on a whiteboard".)']];
IDS.forEach(([f, t, cap], i) => page(`${head('4 · IDEATION · STYLE ' + (i + 1) + '/5', t)}${fig1('assets/' + f + '.png', cap, 148)}`));
page(`${head('4 · IDEATION', 'THE SAME MOMENT IN', 'ALL FIVE STYLES')}
${fig1('assets/ideation-compare.png', 'The compare row on the ideation page (re-shot 2026-12-10).', 30)}
${figN([['assets/session/v1-cmp-16.png', '14:01 check: compare at 16 s'], ['assets/session/v1-cmp-40.png', '14:01: at 40 s'], ['assets/session/v1-cmp-77.png', '14:01: at 77 s'], ['assets/session/v1-cmp-101.png', '14:01: at 101 s']], 2, 26)}
<p class="note">Dropped concepts: fishing net (a metaphor not in the script) · traffic light (needs green and amber) · Amazon checkout copy (real brand UI) · pie chart only (no stickmen) · sales funnel (implies stages). Audit fixes: Living Bar G11 18 → fewer words · Effort Meter E08 "sales = clarity", E05 "what we sell", E04 split into E04/E04b · Whiteboard beat 21 micro-beat at 88.2 s.</p>`);

/* 5 kit study */
page(`${head('5 · THE KIT\'S OWN EXAMPLE (14:29)', 'REFERENCE ONLY ·', 'NEVER REUSE')}${fig1('assets/session/take1.png', 'Frames from the gen-stickman-v2 kit\'s example. It was made from a longer script ("vegetarians in a fish market", "5 layers of buying", "Layer 3.5", "Sales = the bridge"), runs 90 s and has no subtitles or voiceover. Under the script-only rule none of that may appear in a video for another script.', 140)}`);

/* 6 gallery */
const S = f => 'assets/session/' + f + '.png';
const GAL = [
  [[S('v1-top'), '14:01 · the ideation page, top'], [S('v1-s1'), '14:01 · "Ten People" section (the page check found a cut-off teacher and a label overlap; both fixed)']],
  [[S('g1'), '14:36 · storyboard v1, boards ("US" as the seller, plain arrows)'], [S('g2'), '14:36 · storyboard v1, boards (ending: CLARITY → DECISION)']],
  [[S('g3'), '14:36 · v1 check: a tick over the HOW MUCH bubble (fixed) and timing'], [S('g4'), '14:44 · v2: pockets and product bubbles too small; thread through the ticks']],
  [[S('g5'), '14:45 · v2 fixes'], [S('g6'), '14:48 · v3 accessories: bag over a face, website pushed off screen, ticks on hats']],
  [[S('g7'), '14:49 · v3 fixes'], [S('a1'), '15:02 · Phase A: "?" bubble on the subline, scroll over a character']],
  [[S('a2'), '15:02 · Phase A: CLARITY on the subline, bar labels touching'], [S('a3'), '15:02 · Phase A fixes']],
  [[S('b1'), '15:03 · Phase B (wow)'], [S('b2'), '15:06 · the product held overhead during the cheer; no bag over the face']],
  [[S('s1'), '15:05 · v4 QA sheet, every 2 s: 1–31 s']], [[S('s2'), '15:05 · v4 QA sheet: 33–63 s']],
  [[S('s3'), '15:05 · v4 QA sheet: 65–95 s']], [[S('s4'), '15:05 · v4 QA sheet: 97–103.6 s']],
  [[S('e1'), '15:23 · the new continuous-thread ending, 86.5–103 s (the user asked for a smooth ending)']],
  [[S('j1'), '15:24 · the wipe flagged as a jump at 68.2 s → wipes 1.0 s'], [S('mp4frames'), '15:27 · frames from MP4 v1 (the black block is unused contact-sheet space)']],
  [[S('f_5.5'), '15:27 · MP4 v1 at 5.5 s (groups still revealed early, before the word-timing fix)'], [S('f_22.2'), '15:27 · 22.2 s'], [S('f_46.6'), '15:27 · 46.6 s'], [S('f_56.9'), '15:27 · 56.9 s']],
  [[S('f_84.0'), '15:27 · 84.0 s'], [S('f_98.0'), '15:27 · 98.0 s'], [S('f_103.4'), '15:27 · 103.4 s'], [S('m1'), '16:09 · composition fix: scene 4 centred at 61 / 66.8 s']],
  [[S('compare'), '16:13 · before the new skills (top) vs after (bottom) at 61.0, 66.8 and 77.5 s']],
  [[S('c_before-skills_61.0'), '16:13 · BEFORE the new skills, 61.0 s'], [S('c_before-skills_66.8'), 'BEFORE, 66.8 s'], [S('c_before-skills_77.5'), 'BEFORE, 77.5 s'], [S('c_new_61.0'), 'AFTER (motion + composition passes), 61.0 s'], [S('c_new_66.8'), 'AFTER, 66.8 s'], [S('c_new_77.5'), 'AFTER, 77.5 s']],
  [[S('user-upload-1622'), '16:22 · the user\'s screenshot: in the last frame a figure\'s arm is outside the 60% box'], [S('w1'), '16:24 · word-timed reveals']],
  [[S('w2'), '16:24 · at 1:04 the bubbles now say "WHAT WE HAVE" / "THIS IS THE PRICE"'], [S('j2'), '16:25 · the 60% colour switch flagged as a jump → cross-fade 1.0 s']],
  [[S('review'), '16:31 · the storyboard approval page (thumbnails caught mid-transition → board times moved)'], [S('f25'), '2026-12-10 · the 25.0 s frame (camera at rest) used for the layout sheet']]];
GAL.forEach((items, i) => {
  const n = items.length, cols = n === 1 ? 1 : n === 2 ? 2 : n === 4 ? 2 : 3;
  const h = n === 1 ? 150 : n === 2 ? 118 : n === 4 ? 66 : 60;
  page(`${head('7 · BUILD HISTORY · ' + (i + 1) + '/' + GAL.length, 'EVERY IMAGE FROM THE', 'BUILD')}${n === 1 ? fig1(items[0][0], items[0][1], h) : figN(items, cols, h)}`);
});

/* 8-9 text: full context, instructions, memory */
// The file's first h1 goes outside the two-column block: a column-spanning heading inside a
// multi-column block that breaks across pages made Chromium drop the rest of the block.
const md = (f, cls = '') => {
  const html = marked.parse(fs.readFileSync(path.join(KIT, f), 'utf8'));
  const h1 = (html.match(/<h1[^>]*>[\s\S]*?<\/h1>/) || [''])[0];
  return `<section class="mdwrap ${cls}">${h1.replace('<h1', '<h1 class="mdh1"')}<div class="md">${html.replace(h1, '')}</div></section>`;
};
page(`${head('8 · FULL CONTEXT', 'THE WHOLE', 'STORY')}<p class="lead">The next pages are the full text of <b>FULL_CONTEXT.md</b>. It covers every message (verbatim), every decision, number, file, score and cost, the corrections list, the image index and Claude's replies word for word.</p>`, 'short');
pages.push(md('FULL_CONTEXT.md'));
pages.push(md('PROJECT_INSTRUCTIONS.md', 'brk'));
pages.push(md('MEMORY_PROMPT.md', 'brk'));

/* ---------- HTML ---------- */
const CSS = `
@page { size: A4 landscape; margin: 11mm 13mm 13mm 13mm; background: #F4EDE0; }
:root { --ink:#141414; --red:#D62828; --cream:#F4EDE0; --gray:#8C8C8C; --line:rgba(20,20,20,.18); }
html { background: var(--cream); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin:0; font-family: Inter, sans-serif; color: var(--ink); font-size: 9.6pt; line-height: 1.38; }
.page { height: 185mm; box-sizing: border-box; break-after: page; overflow: hidden; display: flex; flex-direction: column; }
.page.short { height: auto; }
.kicker { font-weight: 800; font-size: 8.5pt; letter-spacing: .12em; color: var(--red); text-transform: uppercase; }
h1.ph { font-weight: 900; font-size: 22pt; letter-spacing: -.01em; margin: 1mm 0 4mm; text-transform: uppercase; line-height: 1.05; }
.red { color: var(--red); } .muted { color: var(--gray); }
figure { margin: 0; text-align: center; } figure img { max-width: 100%; object-fit: contain; display: block; margin: 0 auto; border: 1px solid var(--line); border-radius: 2mm; }
figcaption { font-size: 9pt; margin-top: 2.2mm; text-align: left; line-height: 1.35; }
.f1 { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; }
.grid { display: grid; gap: 4mm 6mm; align-items: start; }
.cover { display: flex; flex-direction: column; height: 100%; }
.title { font-weight: 900; font-size: 46pt; margin: 2mm 0 5mm; letter-spacing: -.02em; line-height: 1; }
.sub { font-size: 12.5pt; margin: 0 0 6mm; line-height: 1.35; }
.covergrid { display: grid; grid-template-columns: 1fr 1.25fr; gap: 10mm; font-size: 9.8pt; }
.covergrid ol, .covergrid ul { margin: 1.5mm 0 0; padding-left: 5mm; } .covergrid li { margin: .8mm 0; }
.hero { width: 100%; border-radius: 3mm; border: 1px solid var(--line); display: block; margin-bottom: 4mm; }
table { border-collapse: collapse; width: 100%; font-size: 8.6pt; margin: 2mm 0 3mm; break-inside: auto; }
th, td { border-bottom: 1px solid var(--line); padding: 1.2mm 1.6mm; text-align: left; vertical-align: top; }
th { background: var(--ink); color: var(--cream); font-weight: 700; } tr { break-inside: avoid; }
table.big { font-size: 10.5pt; } table.big td { padding: 2mm; }
table.small { font-size: 8.6pt; }
.cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 3mm; } .cols2.tight { gap: 6mm; margin-top: 1mm; }
.steps li, .rules li { margin: 1mm 0; } h3 { font-weight: 800; font-size: 11pt; margin: 1mm 0; }
.swatches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-bottom: 4mm; }
.sw { border-radius: 3mm; padding: 4mm; height: 30mm; box-sizing: border-box; display: flex; flex-direction: column; gap: 1mm; }
.sw b { font-weight: 900; font-size: 14pt; } .sw span { font-family: monospace; font-size: 11pt; } .sw i { font-style: normal; font-size: 8.6pt; }
.spec { padding: 2mm 0; } .h1spec { font-weight: 900; font-size: 30pt; line-height: 1; } .h2spec { font-weight: 900; font-size: 20pt; margin-top: 2mm; }
.subspec { font-weight: 500; font-size: 13pt; margin-top: 2mm; }
.tagspec { margin-top: 3mm; display: flex; gap: 2mm; } .tagspec span { background: var(--ink); color: var(--cream); font-weight: 700; padding: 1mm 3mm; border-radius: 10mm; font-size: 10pt; }
.tagspec .r { background: var(--red); } .tagspec .g { background: var(--gray); color: var(--ink); }
.note { font-size: 8.8pt; color: #3a3a3a; margin: 2mm 0 0; }
.svgbox { border: 1px solid var(--line); border-radius: 2mm; padding: 2mm 3mm; background: rgba(255,255,255,.35); }
.lead { font-size: 12pt; max-width: 210mm; }
.md { column-count: 2; column-gap: 9mm; font-size: 8.7pt; line-height: 1.36; }
.mdwrap.brk { break-before: page; }
.mdh1 { font-weight: 900; font-size: 18pt; margin: 0 0 3mm; text-transform: uppercase; }
.md h2 { font-weight: 900; font-size: 12pt; margin: 4mm 0 1.5mm; padding-top: 1.5mm; border-top: 2px solid var(--red); text-transform: none; break-after: avoid; }
.md h3 { font-size: 9.8pt; font-weight: 800; margin: 3mm 0 1mm; break-after: avoid; }
.md h4, .md h5 { font-size: 9pt; font-weight: 800; margin: 2mm 0 .8mm; break-after: avoid; }
.md p { margin: 1mm 0 1.6mm; } .md ul, .md ol { margin: .8mm 0 1.6mm; padding-left: 4.5mm; } .md li { margin: .3mm 0; }
.md table { font-size: 7.6pt; } .md th, .md td { padding: .8mm 1.1mm; }
.md pre { white-space: pre-wrap; word-break: break-word; background: rgba(20,20,20,.06); border-left: 2px solid var(--gray); padding: 1.5mm 2mm; font-size: 7.4pt; line-height: 1.3; margin: 1mm 0 2mm; break-inside: auto; }
.md code { font-family: "DejaVu Sans Mono", monospace; font-size: .9em; } .md pre code { font-size: 1em; }
.md a { color: var(--red); text-decoration: none; word-break: break-all; } .md hr { border: 0; border-top: 1px solid var(--line); margin: 3mm 0; }
.md blockquote { margin: 1mm 0; padding-left: 3mm; border-left: 2px solid var(--red); }
`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>The 20-20-60 Split · project kit</title><style>${CSS}</style></head><body>${pages.join('\n')}</body></html>`;

/* ---------- convert images, write HTML, print ---------- */
const list = [...used].map(rel => [path.join(KIT, rel), path.join(CACHE, img(rel))]);
fs.writeFileSync(path.join(CACHE, 'imgs.json'), JSON.stringify(list));
execFileSync('python3', ['-I', '-c', `
import json,sys
from PIL import Image
for src,dst in json.load(open(sys.argv[1])):
    im=Image.open(src).convert('RGB')
    if im.width>2000: im=im.resize((2000, round(im.height*2000/im.width)), Image.LANCZOS)
    im.save(dst,'JPEG',quality=88,optimize=True,progressive=True)
`, path.join(CACHE, 'imgs.json')], { stdio: 'inherit' });
fs.writeFileSync(path.join(CACHE, 'kit.html'), html);

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage();
  await p.goto('file://' + path.join(CACHE, 'kit.html'), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const missing = await p.evaluate(() => [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.src));
  if (missing.length) { console.error('missing images:', missing); process.exit(1); }
  await p.pdf({ path: OUT, format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<div></div>',
    footerTemplate: '<div style="width:100%;font-family:Inter,sans-serif;font-size:7px;color:#8C8C8C;padding:0 13mm;display:flex;justify-content:space-between"><span>THE 20-20-60 SPLIT · PROJECT KIT · 2026-12-10</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>' });
  await browser.close();
  console.log('wrote', OUT, (fs.statSync(OUT).size / 1048576).toFixed(2) + ' MB', used.size, 'images');
})();
