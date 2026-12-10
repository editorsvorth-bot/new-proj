# The 20-20-60 Split: full project context

**What this is:** the complete record of the stickman SRT explainer project and its master skill, `stickman-srt-video`.
It covers every request, decision, rule, number, file, score and cost from the conversation that built them.

- **Period covered:** 2026-11-18 13:37 to 2026-12-10 (all times are UTC).
- **Compiled:** 2026-12-10, from both transcript files of the session, the repository and the rendered outputs.
- **Where the facts come from:** where an earlier chat reply and the final files disagree, the final files win. Section 16 lists every such correction.

---

## 0. The project kit: what each file is for

| File | Where it goes in your new claude.ai Project |
|---|---|
| `PROJECT_INSTRUCTIONS.md` | Project → **Instructions** (paste the whole file) |
| `MEMORY_PROMPT.md` | Paste the block it contains into the project's first chat, or into the project's memory |
| `THE-20-20-60-PROJECT-KIT.pdf` | Project → **Knowledge**. It holds every image and style sheet, plus this context. |
| `FULL_CONTEXT.md` (this file) | Project → **Knowledge** (the searchable text version) |
| `stickman-srt-video.skill` (repo `dist/`) | Not a project file. It lives in **Settings → Capabilities → Skills**. Your account already has v1.2.0 (checked on 2026-12-10: identical to the repo copy). |

The kit lives in the repo at `project-kit/`:
- `assets/` holds the style sheets, frame grids, scene frames and ideation screenshots;
- `assets/session/` holds every image looked at during the build;
- `build/` holds the scripts that made them and the PDF.

---

## 1. The project in brief

The user had a Tanglish (Tamil + English) talking-head script about the **20-20-60 split** of buyers:
- **20% Never Buy:** no need, can't pay, and selling to them wastes effort.
- **20% Definitely Buy:** like Amazon buyers, they research and arrive decided, so you just tell them what you have and the price.
- **60% Confused Buyers:** they need help to decide, and that help is why sales exists.

The user supplied three inputs:
- the script as an SRT of 24 cues (1:43.686);
- the gen-stickman-v2 kit;
- their own voiceover, `Sequence_02.mp3`.

**Goal (user's words):** "create code animations with this raw script turned into meaningful easily undersatandable viusal ideation then goes to code animation styles and outcomes the final render , the goal is to the animation should be exactly fit into the timestamp of the transcibs".

**What was built:**
1. Five ideation styles, with plans, audits and a preview page.
2. A storyboard on the SRT clock (versions v1 to v4).
3. Three MP4 versions. The final one is `videos/20-20-60-split/the-20-20-60-split.mp4`: 1920×1080, 30 fps, 1:43.7, with the user's voiceover and 57 code-made sound effects.
4. A reusable master skill, **`stickman-srt-video` v1.2.0**. It runs in this order:
   - script + SRT + voice;
   - storyboard with a per-board approval page and comment boxes;
   - checks;
   - MP4;
   - wow/understanding scorecard and token cost.

   It runs one stage at a time and has a user guide.

**Repo:** https://github.com/editorsvorth-bot/new-proj (branch `main`, last commit `a622d74`).

---

## 2. How the user works (observed preferences)

- **Messages:** short and fast, with typos ("thhis", "vidual", "collorthimese", "specks", "caldualte", "scitp", "aproval", "seperately"). Read for intent and never ask about spelling.
- **Follow-ups mid-turn:** they often send additions while work is running (e.g. "use hats , bag , specks …", "add this inthe skill"). Treat each one as part of the current task.
- **Process:** they want planning, auditing and variations, e.g. "plan accordingly and audit everystep show me variations finalyse 5 styles", "apply phase A , B,C one by one", "do this with proper planning".
- **Scores:**
  - They want honest **wow** and **understanding** scores (0–10) from the viewpoint of "a common user".
  - Scores should come before and after each change, and after every video.
  - Their aim is "10 for all frames".
- **Visual quality:**
  - No plain arrows.
  - Characters show their nature through accessories and actions.
  - Everyone in a scene is the same height.
  - Nothing overlaps; all text is clear.
  - Smooth animation and camera moves where useful.
  - Each buyer type is revealed only when its words are spoken.
- **Exact timing:** the animation must fit the SRT timestamps exactly.
- **Deliverables:** a final MP4 with their voiceover; the cost per script-to-video process; a reusable skill with a storyboard approval phase and a comment box per board; step-by-step operation with a guide.
- **Manual steps:** they do these themselves when asked (creating the repo, uploading the skill), and they create projects manually ("i dont wnt you to create a project").
- **Accuracy:** "make no mistakes", "dont even miss minute details".

---

## 3. Standing rules

Each rule below is in the user's own words, with where it was said and how it is enforced.

| Rule | User's words (verbatim) | When | How it is enforced |
|---|---|---|---|
| Match the timestamps | "the animation should be exactly fit into the timestamp of the transcibs"; "match the timestamp" | 13:46, 13:52 | The SRT is the clock (`srt_sync.py` → `cue(n)`, `wordAt`). Scenes open fully **on** their cue and end 1 ms before the next. Checked by `timing_check.js`. |
| Easy to understand | "easy to understand" | 13:52 | Understanding rubric; ≤ 12 words on screen; muted 5-question test |
| Stickman style | "stickman style" | 13:52 | gen-stickman-v2 engine rig: faces, poses, expressions |
| Colours | "collorthimese - cream , black , red ,gray" | 13:52 | Locked palette: ink `#141414`, red `#D62828`, cream `#F4EDE0`, gray `#8C8C8C`. Variation by opacity only. |
| Different skill per style | "use different skills for each one" | 13:52 | Five ideation styles, each planned with a different skill |
| No plain arrows | "we can use someother things other than plain arrow matks" | 14:42 | Product bubbles bounce off a palm; a thread is pulled straight; stamps; ticks |
| Salesperson has a red tie | "for sales stickman we can use a red tie for him" | 14:42 | `tieFigure`/`salesman`: ink figure, red tie that sways, briefcase, SALES tag |
| Characters show their nature | "for others we can add some characterestics and actions which recembles thier nature" | 14:42 | Character kits: Never Buy (bucket hat / backwards cap, arms crossed, turns away, empty wallet); Definitely Buy (specs, ticked phone, shopping bag); Confused (beanies, caps, buns; pacing, head-scratching, shrugs) |
| Aim for 10 | "make the understanding and wow score 10 for all frames" | 14:45 | `PLAN-10.md`; the rubric in `references/quality.md` |
| No overlap, clear text, camera | "audit that the animations or texts doesnt overlap in any frames  and everything is clear text and use some camera movements if needed" | 14:46 | `frame_audit.js` (every 0.25 s), a by-eye QA sheet every 2 s, camera push-ins, follows and pans |
| Accessories | "use hats , bag , specks or any other accesories or wearables other than same stick mann" | 14:47 | `WEAR` slots: `bucket`, `capBack`, `specs`, `beanie`, `bun`, `cap`; plus bag, phone, briefcase, wallet |
| No "empty pocket" | "in the never buy category it doesnt look like empty pocket remove it" | 14:56 | An empty wallet, held up, opened and tipped over |
| Same height | "in some frames the sales person is too height than the others" | 14:56 | One scale `s` for every figure in a scene |
| Smooth ending | "the last frame when the scribles turn into straight line (not looking good) it looks like a broken animation"; "still the animation is not good polish it make the animation smooth" | 14:56, 15:21 | One continuous thread that unravels from the pulled end, levels, sinks and becomes the 60% bar. `smooth_check.js` finds no jumps. |
| Phases one by one, score first | "apply phase A , B,C one by one and before that do a wow and a understanding score" | 14:56 | Score → Phase A (understanding) → Phase B (wow) → Phase C (proof) |
| User's audio, MP4 | "add this audio to the video and give a final mp4" | 15:21 | `render_mp4.js` with the voiceover as master audio; `audio_probe.py sync` |
| Keep figures inside the box | "in the last frame the character is out of the box" | 16:22 | Figures and arms stay inside their segment; the final pose is arms **up** (`cheer`) |
| Reveal on the spoken word | "reveal each kind of buyers only when spoken one one (words)" | 16:22 | Neutral ink with no accessories until `wordAt(n, name)`; `headlineWords` |
| Bubble wording at 1:04 | "in frame video 1.04 instead of what it is and how much use , what we have , this is the price" | 16:22 | Bubbles "WHAT WE HAVE" / "THIS IS THE PRICE" |
| Reusable master skill | "make a compiled skill that i can use to get this exact same kind of video but with a different script" | 16:22 | `stickman-srt-video` (+ `dist/stickman-srt-video.skill`) |
| Storyboard approval with per-board comments | "before in the vido show a storyboard aproval phase and place to add comments for each boards seperately" | 16:22 | Stage 4 approval page (Approve / Needs changes + comment box per board, stored in the page database) |
| Score after every video | "also after every video give wow / understanding score" + "add this inthe skill" | 18:04 | Rule 5, "Always score"; `scorecard.py`; Stage 8 isn't passed without the scorecard |
| Step-by-step | "update to the master skill and update it \n\nand guide it to use step by step" | 18:07 | v1.2.0: stage line + stage report, two stops, `GUIDE.md`, `STATUS.md` |
| Token cost | "also caldualte the token cost for each scitp to video final ouput proces" | 16:11 | `cost_report.py` per request; `COSTS.md`; in every Stage 8 delivery |

**Two kit rules apply on top of these (gen-stickman-v2, kept in the master skill):**
1. **Script only.** Nothing appears on screen that the script doesn't say: no new facts, CTAs, logos or jokes.
2. **Local assets only.** Everything is drawn or synthesised in code. The user's own voiceover or logo is allowed. The only external load is the Mediabunny muxer, and only for in-browser export.

---

## 4. Timeline: every user message, verbatim, and what was done

All messages are copied exactly, including spelling, spacing and line breaks. "Mid-turn" means the message arrived while work was running.

### Day 1: 2026-11-18

**13:37:37 · install find-skills**
```text
npx skills add vercel-labs/skills@find-skills

install thhis
```
- Installed `find-skills` in the container at `/home/user/.agents/skills/find-skills`, linked from `/home/user/.claude/skills/`.
- Warned that the container is temporary.
- Suggested running `npx skills add vercel-labs/skills@find-skills -g` locally, or committing it into a repo.

**13:38:36 · create a repo**
```text
do it for me create a repo and do it
```
- GitHub refused the create request (403: a cloud session can only use repositories already attached to it).
- Built a local repo at `/home/user/claude-skills` holding the skill and a README.
- Asked the user to create an empty private repo under `editorsvorth-bot` (suggested name `claude-skills`) and reply "done".

**13:39:49 · repo URL**
```text
https://github.com/editorsvorth-bot/new-proj.git
```
- Attached `editorsvorth-bot/new-proj`.
- Committed `.claude/skills/find-skills/SKILL.md` and `README.md`, and pushed to `main`.
- Commit `cf80cb5` "Add find-skills skill from vercel-labs/skills" (13:40).

**13:41:54 · find skills for the script** (attached the SRT `gemini-code-1794926424860.txt`)
```text
@"/root/.claude/uploads/93244a06-99c7-54a6-b37f-76aa11b98734/c6e26ec7-gemini-code-1794926424860.txt" look up for skills which make this raw script into meaningflul vidual story for animation without leaving the context , list me the skills before installing and tell me what it does
```
- Ran `find-skills`. Nothing was installed.
- **Already available:**
  - `storyboard` (top pick: built for Tanglish scripts, outputs a PPTX/PDF deck);
  - `gen-stickman` (hand-drawn stickman);
  - `code-native-video-production` (Remotion/HyperFrames/FFmpeg);
  - `reference-matched-animation-director` (needs reference files).
- **Registry:**
  - `social-media-skills/skills@scripting-and-storyboarding` (1.5K installs, 330 stars);
  - `calesthio/generative-media-skills@motion-graphics-direction` (232);
  - `agentara/skills@video-storyboard` (1K; needs an image generator);
  - `heygen-com/hyperframes@hyperframes` / `@motion-graphics` (1.6M / 514K; sends telemetry);
  - `affaan-m/ecc@manim-video` (6.4K).

**13:46:43 · core goal**
```text
our core goal is to create code animations with this raw script turned into meaningful easily undersatandable viusal ideation then goes to code animation styles and outcomes the final render , the goal is to the animation should be exactly fit into the timestamp of the transcibs
```
- Recommended `code-native-video-production` plus `remotion-dev/skills@remotion-best-practices` (852K installs).
- Explained frame-exact cuts at 30 fps on the 24 subtitle lines.
- Asked three questions: audio, style and format/subtitles. This plan was later replaced by the gen-stickman-v2 kit.

**13:47:54 · only ideation skills** (attached the same SRT again; byte-identical)
```text
@"/root/.claude/uploads/93244a06-99c7-54a6-b37f-76aa11b98734/22f344d6-gemini-code-1794926424860.txt" for now list only the skills which makes animation visual ideas before creations i have added a sample srt file
```
- **Listed:**
  - `storyboard` (existing);
  - `calesthio/generative-media-skills@storyboard-previsualization` (304 installs, 246 stars);
  - `@motion-graphics-direction` (232);
  - `@explainer-video-production` (173);
  - `iart-ai/explainer-video-skills@explainer-video` (3.1K, 121 stars);
  - `social-media-skills/skills@scripting-and-storyboarding` (1.5K, 330 stars);
  - `heygen-com/hyperframes@hyperframes-creative` (917K, 85.9K stars).
- **Left out:**
  - `higgsfield-video-explainer` and `agentara video-storyboard` (tied to AI generators);
  - `scenario-labs` previs (Blender 3D);
  - beat-sheet skills (under 15 installs).
- **Pick:** `storyboard-previsualization` + `motion-graphics-direction`.

**13:52:32 · five styles with rules**
```text
give me sample for each one plan accordingly and audit everystep show me variations finalyse 5 styles and use different skills for each one rules[ match the timestamp , easy to understand , stickman style , collorthimese - cream , black , red ,gray]
```
- Installed 5 ideation skills (security scan clean) and read each one.
- Built `ideation/`: `plans.py`, `plans.json`, `audit.py`, `audit.json`, `build.py`, `template.html`, `index.html` and a copy of the SRT.
- Five styles; tried 10 concepts and kept 5; audit round 1 found 5 issues, round 2 passed 75/75 (section 7).
- Page check: fixed two layout bugs (whiteboard teacher cut off at the right edge; a door-label overlap).
- Published the preview page https://claude.ai/artifact/7XnzU3hbt2CFk57ADR85iq.
- Commit `0b20481` (14:02).

**14:29:10 · study the kit** (attached `gen-stickman-v2-kit.zip`)
```text
@"/root/.claude/uploads/93244a06-99c7-54a6-b37f-76aa11b98734/a60995b7-gen-stickman-v2-kit.zip" study this
```
- Studied the skill, engine, `build.py`, the 18-step playbook and the two hard rules.
- Security: the only network call is Mediabunny 1.0.0 from jsDelivr, on export only. No `eval`, no storage.
- Rendered the kit's example (image `take1`). It was made from a longer script ("vegetarians in a fish market", "5 layers of buying", "Layer 3.5", "Sales = the bridge"), with no subtitles or voiceover, so it is **not reusable**.
- **Gaps found:**
  - no SRT import;
  - transitions start early;
  - "Amazon" allowed as plain text;
  - slightly different colour shades;
  - Windows fonts.

**14:31:38 · apply the kit to our script**
```text
use that style and flow but for this script if u want create it as an detailed script or flow and apply it for our current script
```
- Added the kit at `.claude/skills/gen-stickman-v2/`.
- Wrote `tools/srt_sync.py`, `videos/20-20-60-split/FLOW.md` and `scenes.js`.
- Built **Storyboard v1**: 18 boards and 6 scenes on the SRT clock.
- Published https://claude.ai/artifact/Pq17mESb7YTEVzcn2uwVEj.
- **Checks:**
  - 6/6 scenes open on their cue;
  - 24 cues loaded;
  - 18 frames render with no errors;
  - one overlap fixed (a tick on the "HOW MUCH" bubble).
- **Decisions flagged:** AMAZON as plain text (no logo); music on (the kit's default, later turned off); subtitles off (the Tanglish lines are long).
- Commit `f1139f9` (14:37).

**14:42:24 · common-user audit, no plain arrows, red tie, character nature**
```text
act as an common user and audit the video and tell the wow and understanding score i feel in some places we can use someother things other than plain arrow matks and for sales stickman we can use a red tie for him and for others we can add some characterestics and actions which recembles thier nature
```

**14:45:12 (mid-turn)**
```text
now plan and breakdown steps to make the understanding and wow score 10 for all frames
```

**14:46:16 (mid-turn)**
```text
and also audit that the animations or texts doesnt overlap in any frames  and everything is clear text and use some camera movements if needed
```

**14:47:03 (mid-turn)**
```text
use hats , bag , specks or any other accesories or wearables other than same stick mann
```
- **Viewer audit of v1:**

  | Scene | Wow | Understanding |
  |---|---:|---:|
  | S1 | 7 | 9 |
  | S2 | 5 | 6 |
  | S3 | 6 | 8 |
  | S4 | 6 | 7 |
  | S5 | 7 | 9 |
  | S6 | 5 | 6 |
  | **Overall** | **6** | **7.5** |

- **v2** (commit `eb761e4`, 14:46):
  - a SALES figure with a red tie in place of "US";
  - character kits;
  - product bubbles in place of arrows;
  - a thread in place of the final arrow;
  - `PLAN-10.md` (rubric, Phases A/B/C).
- **v3** (commit `0e51f5a`, 14:49):
  - wearables: bucket hat / backwards cap, specs, phone, shopping bag, beanies, caps, buns, briefcase;
  - camera moves: push-in on the pitch, following the walk, a pan along the questions, a push-in on the pull;
  - `tools/frame_audit.js` (403 frames every 0.25 s).
- **Fixed in v3:**
  - "60%" cut off by the camera;
  - unreadable corner-bar numbers;
  - a double-drawn frame at scene changes;
  - bag over the face;
  - ticks on hats;
  - website window pushed off screen.
- Scores at the time were estimated at about 7.5 / 8.5; the rubric later scored v3 at **6.83 / 8.0**.

**14:56:26 · three fixes, score, then phases A, B, C**
```text
1. in the never buy category it doesnt look like empty pocket remove it 
2. in some frames the sales person is too height than the others 
3. the last frame when the scribles turn into straight line (not looking good) it looks like a broken animation 

and apply phase A , B,C one by one and before that do a wow and a understanding score for this one
```
- Scored v3 first: 6.83 / 8.0.
- **The three fixes:**
  - an empty wallet held up, opened and tipped over in place of pockets;
  - one scale per scene (in the final scene the salesperson had been about 35% taller);
  - the ending rebuilt as a ball of thread that is pulled, resists twice, unwinds straight (CLARITY), then drops and thickens into the 60% bar.
- **Phase A (understanding):**
  - groups walk in acting their nature;
  - shrug with "?" on cue 4;
  - a cart crossed out ("NOT JUST CART");
  - the hero nods as each step ticks;
  - the AMAZON window morphs into OUR WEBSITE;
  - a LEAD ticket;
  - a FEATURES scroll that is waved off;
  - question bubbles with pictures, older ones dimmed.
- **Phase B (wow):**
  - the bar cracks into three with a thud;
  - a rubber-stamp X;
  - the product flies into the hands, then goes into a bag;
  - a handshake;
  - questions pulled into the scene-6 transition;
  - blinks;
  - a trudge back to the briefcase;
  - camera moves;
  - 46 SFX.
- **Phase C (checks):**
  - timing 6/6;
  - words ≤ 12 on 403/403 frames;
  - overlap and size clean (3 single-frame pop-ins);
  - longest still 1.25 s;
  - 52-frame visual review; new `tools/still_audit.js`.
- Storyboard v4 scored 8.33 / 9.08 (reported as 8.3 / 9.1). Commit `7422616` (15:06).

**15:21:06 · smooth ending, voiceover, final MP4** (attached `Sequence_02.mp3.mpeg`)
```text
@"/root/.claude/uploads/93244a06-99c7-54a6-b37f-76aa11b98734/d485472e-Sequence_02.mp3.mpeg" fix the last 3 frames the scrible and the line (still the animation is not good polish it make the animation smooth ) .  and add this audio to the video and give a final mp4
```
- **Audio:**
  - 103.728 s container, **103.687 s decoded**, which equals the SRT end;
  - it already carries a music bed (never below about −24 dBFS), so the kit's music was turned **off**.
- **Ending:** rebuilt as one continuous thread. It draws on as a coil, the salesperson picks up the loose end and leans back, the loops undo from his end with two tugs, CLARITY appears, he lets go, and the thread levels, sinks behind the group and lands as the red 60% bar. The gray 20% pieces slide in, the group hops and ticks appear.
- **Smoothness check** (frame-to-frame differences, 3,111 frames): one jump, in a wipe at 68.2 s, so wipes went from 0.7 s to **1.0 s**. Re-run: no jumps.
- **Renderer:** `tools/render_mp4.js` (Playwright frames → ffmpeg).
- **MP4 v1:** 19.2 MB, voice offset 0 ms, −12.9 LUFS.
- A stop hook asked for uncommitted changes to be committed, which was done.
- Commits `2961d3c` (15:25) and `106f2be` (15:27).

**16:04:30 · the user's pasted skill list** (pasted from a different session; full text exactly as sent)
```text
Here are all the skills used in this project, with nothing removed or changed. They're grouped by where they came from, with how much each was actually used.

**1. The skill built for you**

| # | Skill | Location | Used for |
|---|---|---|---|
| 1 | `gen-stickman` | `/home/user/gen-stickman` (installed in `~/.claude/skills/gen-stickman`) | The whole pipeline: script-only rules, brand palettes, composition, character rig and walk, voice timing, storyboard and animatic, frame and palette audits, MP4 export plan. |

**2. Skills installed from skills.sh**
All are in `/home/user/.agents/skills`.

| # | Skill | Source | Used for | How much |
|---|---|---|---|---|
| 2 | `find-skills` | vercel-labs/skills | Searching for the skills below. | Used once |
| 3 | `visual-hierarchy` | owl-listener/designer-skills | Size steps of at least 1.5×, one focal point, squint test. | Applied |
| 4 | `layout-grid` | owl-listener/designer-skills | 12-column grid, margins and gutters. | Applied |
| 5 | `critique-composition` | owl-listener/designer-skills | Balance, whitespace, rhythm and grouping in my visual reviews. | Applied |
| 6 | `animation-principles` | iart-ai/motion-design-skills | Easing curves, stagger, anticipation and follow-through, "a third in motion at once". | Applied |
| 7 | `video-motion-graphics` | dylantarre/animation-principles | The 12 animation principles for video, safe areas. | Applied |
| 8 | `visual-design-foundations` | wshobson/agents | Type scale, line height, line length. | Applied |
| 9 | `kinetic-typography` | iart-ai/kinetic-typography-skills | Text rising into place behind a mask, 0.5 s ease-out timing, staggered lines. | Applied |
| 10 | `color-expert` | meodai/skill.color-expert | Colour theory reference. | Skimmed only |

**3. Built-in guidance**

| # | Skill | Used for |
|---|---|---|
| 11 | Artifact page design (via the Artifact quickstart) | Layout, theme and structure of the storyboard and concept pages. |

**Available but deliberately not used:**
- the other `gen-stickman` already in your account (the hand-inked style);
- the Creative Claw, Adobe, Figma and Epidemic Sound tools, because of your local-only rule.

**Tools that aren't skills but did the work:** Chromium/Playwright, ffmpeg/ffprobe, Python (Pillow, NumPy), Node, web search, and Fontsource (npm) for Poppins and DM Sans.

look at these skills and check if it would improve our current flow
```
- Read each skill's instructions from the registry without installing.
- **Verdicts:**
  - `animation-principles`: **YES**
  - `critique-composition`: **YES**
  - `video-motion-graphics`: optional
  - `visual-hierarchy`: small
  - `kinetic-typography`: no
  - `layout-grid`: no
  - `visual-design-foundations`: no
  - `color-expert`: no
- The custom `gen-stickman` was not in the container, so it couldn't be judged.
- **Raised the font problem:** the kit asks for Arial Black / Segoe UI, but this Linux container rendered **Inter**. Bundling a font is still an open decision.

**16:08:20 · use the new skills, compare scores**
```text
yes use the new skills with the current flow and show me the final output and compare the wow/understaanding score for what we have made now and whats build after the new updatd skills
```

**16:11:54 (mid-turn)**
```text
also caldualte the token cost for each scitp to video final ouput proces
```
- Installed `animation-principles` and `critique-composition` (scan clean).
- **critique-composition pass:**
  - scene 4 (58–68 s): the camera now centres the salesperson and buyer;
  - every headline and subline sits on one baseline.
- **animation-principles pass:**
  - exits ease out over 0.4 s;
  - in scenes 5–6, only the person whose question is spoken paces fully (others drift at 0.35);
  - a dip before the purchase cheer and a lean-in before the pull;
  - the tie sways (follow-through);
  - the LEAD ticket is handed over in an arc.
- **MP4 v2.** The previous render was kept as `the-20-20-60-split_before-skills.mp4`. Before/after image: `before-after-skills.png`.
- Scores went from 8.33 / 9.17 to **8.6 / 9.25**.
- `COSTS.md`: **$19.15 over 136 calls** (a snapshot at that moment).
- Commit `73d0a52` (16:13).

**16:22:06 · word-timed reveals, 1:04 wording, master skill with approval page** (attached a screenshot of the last frame with one figure's arm outside the 60% box: image `user-upload-1622` in the PDF)
```text
in the last frame the character is out of the box and reveal each kind of buyers only when spoken one one (words) , in frame video 1.04 instead of what it is and how much use , what we have , this is the price 

after these give me the final video and make a compiled skill that i can use to get this exact same kind of video but with a different script 

and also in that script before in the vido show a storyboard aproval phase and place to add comments for each boards seperately do this with proper planning this should be the master flow
```
- **Plan first:** video fixes → final MP4 → approval page → compiled skill, proven by rebuilding this video through it.
- **Word-timed reveals:** `wordAt`. Everyone walks in alike; a group's colour, accessories, label and headline appear on its spoken name.
- **1:04:** bubbles "WHAT WE HAVE" / "THIS IS THE PRICE".
- **Final frame:** all six figures inside the 60% box with arms up.
- **Smoothness:** a jump flagged at 69.53 s (the 60% colour switch) was fixed by cross-fading over 1.0 s.
- **Final MP4 (v3).** All checks pass; voice offset 0 ms.
- **Master skill** `stickman-srt-video`, with Stages 0–8 and the package `dist/stickman-srt-video.skill`.
- **Approval page:** https://claude.ai/artifact/KNnpmKpwLK6srd4udMWuHa. It has per-board Approve / Needs changes and a comment box. Decisions are stored in the page database; a probe document was written, read and deleted.
- **Package test:** building the example through the skill, both in the repo and from the unpacked package, gives **pixel-identical frames (62/62)**.
- Cost snapshot $23.62. Commit `8f29b4e` (16:32).

**18:04:12 · score after every video**
```text
also after every video give wow / understanding score
```

**18:04:19 (mid-turn)**
```text
add this inthe skill
```
- Rule 5, "Always score", added to the skill.
- `scripts/scorecard.py`:
  - `init` makes one row per scene;
  - `write` refuses to finish while any scene is unscored or any score under 10 has no reason;
  - outputs `SCORES.md` and `SCORES.json` (history).
- This video's scorecard: **8.62 / 9.4**.
- The user had already uploaded the skill to their account, so they were told to re-upload.
- Commit `768b3ac` (18:05).

**18:07:28 · step-by-step + guide**
```text
update to the master skill and update it 

and guide it to use step by step
```
- **v1.2.0:**
  - one stage at a time, opened with `Stage N/8 · name: …` and closed with a stage report (Made / Checks / Next);
  - never skips a stop or a failed check;
  - stops only twice (approval, delivery);
  - change requests are routed to the right stage;
  - `STATUS.md` lets a session resume where the last one stopped.
- Added `GUIDE.md` and `videos/20-20-60-split/STATUS.md`.
- Repackaged and sent the `.skill` and the guide. Commit `a622d74` (18:08).
- The user then re-uploaded it: the account copy checked on 2026-12-10 is v1.2.0.

### Day 2: 2026-12-10

**09:35:30 · this project kit**
```text
im going to create a project on whatever we have spoken here and built here till now, read the whole context, dont even miss minute details or nano level details even a full stop, read everything and create me a project instruction, memory prompt and a pdf which includes all the image and styles we used here, attach it so i can attach that in the project i'm creating, i dont wnt you to create a project, i want you to. give the whole context, i'll create it manually, make no mistakes
```
- Re-read both transcripts, the repo and every image.
- Rendered style sheets from the final engine, frame grids, scene frames and ideation screenshots.
- Wrote this file, `PROJECT_INSTRUCTIONS.md` and `MEMORY_PROMPT.md`, and built the PDF.
- No project was created.

---

## 5. Inputs

### 5.1 The SRT (the script and the clock)

- **File:** `gemini-code-1794926424860.txt`, uploaded twice (byte-identical; 3,021 bytes). The repo copies are `ideation/20-20-60.srt` and `videos/20-20-60-split/20-20-60.srt`.
- **Structure:** 24 cues, back-to-back with no gaps, ending at 00:01:43,686.
- **English meaning:** the right-hand column is the faithful gloss used for every on-screen word.

| # | Start → end (s) | Tanglish (exact) | English meaning |
|---|---|---|---|
| 1 | 0.000 → 2.400 | Idha konjam diagrammatic-ah explain panren. | Let me explain this with a diagram. |
| 2 | 2.400 → 4.900 | Idha 20-20-60 split-nu solluvaanga. | This is called the 20-20-60 split. |
| 3 | 4.900 → 10.500 | Ippo oru category of people, adhaavadhu first 20 percentage of the people, Never Buy category-kulla varuvaanga. | The first 20% of people fall into the Never Buy category. |
| 4 | 10.500 → 13.800 | Ivanga yen inga irukkaanga-nu avangalukkum theriyaadhu, namakkum theriyaadhu. | Neither they nor we know why they are here. |
| 5 | 13.800 → 16.800 | Ivangalukku need irukkaadhu, ivangalaala pay panna mudiyaadhu, | They have no need, and they can't pay. |
| 6 | 16.800 → 21.500 | and at the same time, ivangalukku namma idha evlo kashtappattu sell pannaalum, ivanga kandippaa vaanga maattaanga. | However hard we try to sell, they will definitely not buy. |
| 7 | 21.500 → 26.400 | So, ivangalukku namma efforts poduradhu-ndradhe waste of time. So, ivangalukku sales thevaiye kidaiyaadhu. | So our effort on them is a waste of time. They don't need sales. |
| 8 | 26.400 → 29.600 | And innoru 20 percentage of people, Definitely Buy. | Another 20% are Definitely Buy. |
| 9 | 29.600 → 35.000 | Ivanga eppadi-naa Amazon purchasers maadhiri. Ippo namma vandhu oru Amazon-la oru porul vaangurom appadinaa, | They are like Amazon shoppers. When we buy something on Amazon, |
| 10 | 35.000 → 39.800 | ippo vaangurom—cart-la podrathu kidaiyaadhu—vaangurom appadinaa, oru porul venum-nu decide pannuvom, poi product-ah paappom, | really buy (not just add to cart), we decide we want it, go look at the product, |
| 11 | 39.800 → 44.800 | search pannuvom, description paappom, details nallaa irukkaa-nu paappom, features-laam nallaa irukkaa-nu paappom, | search, read the description, check the details and the features, |
| 12 | 44.800 → 48.000 | paatthuttu nallaa irukkaa, purchase pannittu vandhutte iruppom. | see it's good, purchase it and leave. |
| 13 | 48.000 → 52.500 | Adhe maadhiri dhaan ivangalum. Nammala patthi, namma website, namma enna sell panrom-ngradha patthi, | These people are the same. About us, our website, what we sell, |
| 14 | 52.500 → 58.000 | and namma dhaan venum appadindra maadhiri ellaathaiyum paatthuttu, decide pannittu, nammakitta lead-ah vandhiruppaanga. | they've checked everything, decided they want us, and come to us as a lead. |
| 15 | 58.000 → 63.200 | So, ivangakitta product-oda features-ah kashtappattu sell pannanum appadindra maadhiri-laam oru avasiyamum kidaiyaadhu. | So there's no need to work hard selling them the features. |
| 16 | 63.200 → 68.500 | Enna irukku, evlo-nu sonnaa podhum, kandippaa vaangirvaanga. Ivanga Definitely Buy category-kulla varuvaanga. | Tell them what it is and the price, and they'll buy. They are Definitely Buy. |
| 17 | 68.500 → 73.400 | Aanaa, innoru 60 percentage of people irukkaanga. Ivanga dhaan Confused Buyers. | But there's another 60% of people. They are the Confused Buyers. |
| 18 | 73.400 → 78.400 | So, ivangalukku first indha product mela need irukkaa illaiyaa, yaarukitta vaanguradhu, | First: do they even need this product? Whom should they buy from? |
| 19 | 78.400 → 81.500 | and vaanginaa use pannuvaangalaa maattaangalaa, | If they buy it, will they use it? |
| 20 | 81.500 → 85.800 | and ippo adhu avangalukku thevaiyaa illa future-la thevaiyaa, illa idhukku badhilaa avangalukku vera edhaavadhu thevaiyaa, | Do they need it now or in the future? Or something else instead? |
| 21 | 85.800 → 90.600 | indha maadhiri multiple confusions irukkum, and ivangalukku decision making-la oru help thevaippadum. | They have many confusions like this, and need help making the decision. |
| 22 | 90.600 → 96.200 | And yaaraavadhu help pannaa mattum dhaan ivangalukku edhu thevai, thevai illai-ne decide panna mudiyum-ndra oru situation-la iruppaanga. | Only if someone helps can they decide what they need and what they don't. |
| 23 | 96.200 → 99.500 | Ivangalukkaaga dhaan sales appadindra oru vishayame exist aagudhu. | This is exactly why sales exists: |
| 24 | 99.500 → 103.686 | Adhaavadhu, confusion-la irukkavangalukku clarity kodutthu, decision making-la help panradhukku. | to give clarity to the confused and help them decide. |

**Fast lines:** cues 3, 6, 7, 10, 13, 20 and 22 are spoken fast, so their scenes were kept the simplest.

### 5.2 The voiceover

- **File:** `Sequence_02.mp3`, uploaded as `Sequence_02.mp3.mpeg` (2,601,921 bytes).
- **Format:** 48 kHz stereo, 192 kbps.
- **Length:** 103.728 s in the container, **103.687 s decoded**. That equals the SRT end (103.686) within 1 ms.
- **No silences:** the silence detector found no pauses, because there is a continuous **music bed** that never drops below about −24 dBFS.
- **Consequence:** the engine's own music was switched off, and the sound effects play quietly underneath (SFX bus 0.35 with voice).

### 5.3 The gen-stickman-v2 kit (`gen-stickman-v2-kit.zip`, 154,398 bytes)

**Contents:**
- the skill (`SKILL.md`);
- `assets/engine-template.html` (Canvas 2D engine, deterministic `renderAt(t)`);
- `assets/build.py` (one `scenes.js` + config → a playable page);
- references:
  - `production-playbook.md` (18 steps)
  - `visual-style.md`
  - `motion.md`
  - `audio.md`
  - `export-mp4.md`
  - `configuration-rules.md`
  - `script-fidelity.md`
  - `local-assets.md`
  - `storyboard-stage.md`
  - `animation-stage.md`
- an example.

**Engine features:**
- **Figures:** rigged stickmen with poses, a walk cycle and 7 expressions.
- **Shapes and camera:** precomputed morphs (`makeMorph`), a 2D camera (`world()`), transitions (iris, wipe).
- **Audio:** Web Audio music and SFX, an offline mix (`renderMix`), a voiceover loader.
- **Output:** storyboard mode, a player, MP4 export (WebCodecs + Mediabunny, falling back to MediaRecorder).

**Two hard rules:** script only; local assets only.

**The kit's example:** 90 s, made from a **longer version** of the script, with no subtitles or voiceover. It is reference only and must never be reused (image `take1`).

**Gaps closed by this project:**
- SRT import (`srt_sync.py`, `cue`, `wordAt`);
- transitions that finish exactly on the cue;
- the palette switched to the kit's exact hex values;
- the font issue documented (Inter on Linux).

---

## 6. Skills

### 6.1 In the repo (`.claude/skills/`), with sources from `skills-lock.json`

| Skill | Source (commit) | Installed | Used for |
|---|---|---|---|
| `find-skills` | vercel-labs/skills | 13:37–13:40 | Searching the registry |
| `storyboard-previsualization` | calesthio/generative-media-skills (8c85352) | 13:52 | Ideation style 1, Ten People |
| `motion-graphics-direction` | calesthio/generative-media-skills (8c85352) | 13:52 | Ideation style 2, Living Bar |
| `explainer-video-production` | calesthio/generative-media-skills (8c85352) | 13:52 | Ideation style 3, Three Doors |
| `explainer-video` | iart-ai/explainer-video-skills (3c13a1b) | 13:52 | Ideation style 4, Effort Meter |
| `scripting-and-storyboarding` | social-media-skills/skills (f28cef2) | 13:52 | Ideation style 5, Whiteboard Teacher |
| `gen-stickman-v2` | the user's kit (zip) | 14:31 | The engine and the playbook |
| `animation-principles` | iart-ai/motion-design-skills (b85e50c) | 16:08 | Motion pass (easing, anticipation, follow-through, arcs, the one-third rule) |
| `critique-composition` | owl-listener/designer-skills (9a6930c) | 16:08 | Composition pass (balance, baselines, grouping) |
| **`stickman-srt-video`** | built in this project, v1.2.0 | 16:32 / 18:05 / 18:08 | **The master flow** |

### 6.2 Skills in the claude.ai account that are NOT part of this flow

These are not used for this project unless the user asks:
- `gen-stickman` (hand-inked ink-on-cream style);
- `flat-explainer-srt-video` (flat corporate explainer, no characters);
- `reel-jumpcut`;
- `vox-collage-replicate`;
- `storyboard` (deck for editors);
- `code-native-video-production`;
- `reference-matched-animation-director`.

### 6.3 Tools that are deliberately not used

AI media generators and MCP media tools (Creative Claw, Adobe, Figma, Higgsfield, Comfy, Epidemic Sound and similar) are never used, because of the local-assets rule.

---

## 7. Ideation: five styles

- **Page:** https://claude.ai/artifact/7XnzU3hbt2CFk57ADR85iq. Press play and the chosen style runs against the SRT clock, with the Tanglish line and its English meaning underneath. One row compares all five styles at the same moment.
- **Steps on the page:**
  1. Parse SRT (4/4)
  2. Translate (24 glosses)
  3. Explore (10 tried, 5 kept)
  4. Plan with 5 skills
  5. Audit round 1 (5 issues in 3 styles)
  6. Fix and round 2 (75/75)

| # | Style | Skill | The idea | Beats | Longest still |
|---|---|---|---|---:|---:|
| 1 | **Ten People** | storyboard-previsualization | 10 stickmen, each = 10%, turning gray / black / red as each group is named. Promise: "Out of every ten people, only the six confused ones need a salesperson." | 13 | 5.4 s |
| 2 | **Living Bar** | motion-graphics-direction | A 20 \| 20 \| 60 bar stays on screen and fills with people; closest to "explain diagrammatically" | 13 | 5.4 s |
| 3 | **Three Doors** | explainer-video-production | A salesman opens three doors; door width = share | 11 | 5.4 s |
| 4 | **Effort Meter** | explainer-video | A red effort battery that drains on Never Buy, barely moves on Definitely Buy, and is only useful on the Confused 60% | 9 | 5.0 s |
| 5 | **Whiteboard Teacher** | scripting-and-storyboarding | A teacher draws the pie live; one shot per subtitle line | 24 | 3.8 s |

- **Total:** 70 beats.
- **Rule checks:**
  - every cut on a subtitle start; all 24 lines covered; plan ends at 103.686 s;
  - labels ≤ 5 words; ≤ 14 words on screen;
  - something changes at least every 6 s (4 s for Whiteboard Teacher);
  - fast cues kept simple;
  - stick figures only;
  - only the four colours;
  - no brand names at the ideation stage ("Amazon" shown as "online shop").
- **Dropped concepts:**
  - fishing net (a metaphor not in the script);
  - traffic light (needs green and amber);
  - Amazon checkout screen copy (real brand UI);
  - pie chart only (no stickmen);
  - sales funnel (implies stages; the script has three fixed groups).
- **Audit round-1 fixes:**
  - Living Bar G11: 18 words → shorter questions;
  - Effort Meter E08: a 6-word label → "sales = clarity";
  - Effort Meter E05: 16 words → "what we sell";
  - Effort Meter E04: 13 elements → split into E04 / E04b;
  - Whiteboard beat 21: a 4.6 s still → a micro-beat at 88.2 s.
- **What happened next:** the kit's "spine object" idea is closest to Living Bar and Ten People, and **the final video uses the Living Bar spine** (a 10-slot bar, 1 figure = 10%). Whiteboard Teacher goes against the kit's style guide ("not doodles on a whiteboard").

---

## 8. Build history (what changed in each version)

| Version | When | What changed | Score (wow / underst.) |
|---|---|---|---|
| Storyboard v1 | 14:37 | Kit style on the SRT clock; "US" as the seller; plain pitch arrows; scribble → arrow ending with CLARITY → DECISION; music on | 6 / 7.5 (viewer audit) |
| v2 | 14:46 | SALES with red tie; character kits; product bubbles; thread ending; `PLAN-10.md` | – |
| v3 | 14:49 | Wearables, camera moves, `frame_audit.js` fixes | 6.83 / 8.0 (rubric) |
| v4 | 15:06 | Empty wallet; one scale per scene; thread ball ending; Phases A–C; 46 SFX; `still_audit.js` | 8.33 / 9.08 |
| MP4 v1 | 15:27 | Voiceover (music off), continuous-thread ending, wipes 1.0 s, `render_mp4.js` | 8.33 / 9.17 |
| MP4 v2 | 16:13 | `animation-principles` + `critique-composition` passes | 8.6 / 9.25 |
| **MP4 v3 (final)** | 16:32 | Word-timed reveals, "WHAT WE HAVE / THIS IS THE PRICE", everyone inside the 60% box, 60% cross-fade 1.0 s, 57 SFX | **8.62 / 9.4** |

---

## 9. The final video

### 9.1 File facts (ffprobe)

- **File:** `videos/20-20-60-split/the-20-20-60-split.mp4`, 18,732,746 bytes (≈ 18.7 MB).
- **Video:** H.264, 1920×1080, yuv420p, 30/1 fps, **3,110 frames**, duration 103.687007 s, ~1,445 kbps.
- **Audio:** AAC, 44.1 kHz stereo, ~202 kbps.
- **Previous render:** `the-20-20-60-split_before-skills.mp4` (MP4 v1) is 19,171,685 bytes with 3,108 frames.
- **Player page:** `videos/20-20-60-split/the-20-20-60-split.html` (CONFIG duration 103.728).
- **Approval page source:** `the-20-20-60-split-review.html`.
- **Render settings:** JPEG q .96 frames piped to ffmpeg (libx264, preset medium, CRF 16, yuv420p, 30 fps); voice resampled to 44.1 kHz stereo; mix through OfflineAudioContext; AAC 192k; `+faststart`; `-shortest`.

### 9.2 Scenes on the SRT clock

| # | id | Cues | Start (s) | End (s) | Enters with |
|---|---|---|---:|---:|---|
| 1 | split | 1–3 | 0 | 10.499 | – |
| 2 | never | 4–7 | 9.8 | 26.399 | iris from (400, 640), 0.7 s |
| 3 | definite | 8–12 | 25.4 | 47.999 | diagonal wipe, 1.0 s |
| 4 | lead | 13–16 | 47.3 | 68.499 | iris from (1340, 560) (the purchase button), 0.7 s |
| 5 | confused | 17–20 | 67.5 | 85.799 | diagonal wipe, 1.0 s |
| 6 | clarity | 21–24 | 85.1 | 103.728 | iris from (1180, 460) (the bubbles), 0.7 s |

Each scene is fully open exactly on its first cue (iris `TR` = 0.7 s, wipe `TRW` = 1.0 s before the cue). Each scene ends 1 ms before the next cue. The last scene ends at `max(cue(25), CONFIG.duration)`.

### 9.3 Word-timed reveals (`wordAt`, 0.1 s lead)

| Phrase | Cue | Time (s) | What appears |
|---|---:|---:|---|
| "20 percentage" | 3 | 7.12 | headline word "20%" |
| "Never Buy" | 3 | 8.58 | NEVER BUY; first two figures turn red, get their hats, cross their arms; label |
| "20 percentage" | 8 | 26.99 | "20%" |
| "Definitely Buy" | 8 | 28.56 | DEFINITELY BUY; the hero turns red with specs and phone |
| "Definitely Buy" | 16 | 66.41 | DEFINITELY BUY tag in scene 4 |
| "60 percentage" | 17 | 69.27 | "60%" |
| "Confused Buyers" | 17 | 72.31 | CONFUSED BUYERS; the six turn red with beanies, caps and buns |

### 9.4 What happens, and every on-screen word, per scene

**Scene 1, The 20-20-60 Split (0–10.5)**
- **Action:**
  - Ten buyers walk in looking the same: neutral ink, scale .75, staggered.
  - The bar draws and **cracks into 20 | 20 | 60** with a thud, and the numbers appear.
  - On "20 percentage" the headline starts. On "Never Buy" the first two turn red: one with a bucket hat, one with a backwards cap, arms crossed.
  - The camera pushes in to them.
- **Text:**
  - "Let me explain it with a diagram" (gray subline, 44 px, centred, y 210)
  - "THE 20-20-60 SPLIT" (96 px, centred)
  - "20% NEVER BUY" (word-timed, 92 px, NEVER BUY in red)
  - the bar numbers 20% 20% 60%
  - the label NEVER BUY

**Scene 2, Never Buy (10.5–26.4)**
- **Cast:** the red Never Buy buyer (bucket hat, scale 1.15) and SALES (ink, red tie, briefcase).
- **Cue 4:** both look around, then shrug, each with a "?".
- **Cue 5:** a palm up ("no need"); he shows an **empty wallet** and tips it over ("can't pay").
- **Cue 6:**
  - SALES walks in and pitches **product bubbles** that bounce off the raised palm and fall, turning gray.
  - The camera pushes in.
  - The buyer turns away, arms crossed, angry.
- **Cue 7:** SALES slumps, a **red X lands like a rubber stamp**, and he trudges back to his briefcase.
- **Text:**
  - tags: SALES, NEVER BUY
  - "WHY ARE THEY HERE?" + "Not them. Not us."
  - "NO NEED. CAN'T PAY."
  - "THEY WON'T BUY" + "However hard we sell"
  - "SALES? NOT NEEDED." + "Our effort here = waste of time"

**Scene 3, Definitely Buy (26.4–48.0)**
- **Action:**
  - The headline arrives word by word on its spoken times.
  - The hero (red, specs, phone with a tick) stands beside a browser window titled **AMAZON** (plain text, no logo).
  - Rows tick as each step is spoken, and the hero nods on each tick.
  - A cart holding the product is crossed out ("NOT JUST CART").
  - **PURCHASE:** a small dip (anticipation), then the product flies into his hands. He holds it **overhead**, then it goes into a **shopping bag** after his arms come down.
  - The corner `miniBar` keeps the split in view.
- **Text:**
  - "20% DEFINITELY BUY"
  - "LIKE AMAZON BUYERS" (72 px)
  - the window rows WANT IT, SEE PRODUCT, SEARCH, DESCRIPTION, DETAILS, FEATURES
  - NOT JUST CART
  - PURCHASE

**Scene 4, They come to us as a lead (48.0–68.5)**
- **Cue 13:** the AMAZON window **morphs into OUR WEBSITE**, with rows ABOUT US, WHAT WE SELL, DECIDED ("SAME WITH US").
- **Cue 14:**
  - The buyer walks to SALES and the camera follows.
  - He hands over a **LEAD ticket** in an arc ("THEY COME AS A LEAD").
- **Cue 15:**
  - SALES unrolls a **FEATURES scroll**.
  - The buyer waves it off; it is crossed out and rolled up ("NO NEED TO SELL FEATURES", 72 px).
  - The camera re-centres the pair (composition pass).
- **Cue 16:**
  - SALES says "WHAT WE HAVE" then "THIS IS THE PRICE" (the user's wording).
  - A handshake, then a tick ("THEY'LL SURELY BUY", 80 px).
  - The DEFINITELY BUY tag appears on its word.
- The tie sways throughout, and the corner `miniBar` stays.

**Scene 5, Confused Buyers (68.5–85.8)**
- **Cue 17:**
  - The bar returns.
  - "60%" appears on its word.
  - On "Confused Buyers" the six on the 60% turn red with beanies, caps and buns, and start pacing, scratching their heads and shrugging.
- **Cues 18–20:**
  - Five question bubbles with small pictures appear on their words, and older ones dim.
  - Only the person whose question is spoken paces fully; the others drift.
  - The camera pans along.
- **Text:**
  - "60% CONFUSED BUYERS"
  - "Do I need it?" (icon `need`)
  - "Buy it from whom?" (`whom`)
  - "Will I use it?" (`use`)
  - "Now or later?" (`when`)
  - "Or something else?" (`else`)

**Scene 6, Why sales exists (85.8–103.7)**
- **Cue 21:** the questions collapse into the transition, and a thread **coil** draws on above the group ("SO MANY CONFUSIONS" + "They need help to decide").
- **Cue 22:**
  - SALES walks in and picks up the loose end.
  - He leans in, then back, and pulls.
  - The loops undo from his end with two tugs until the thread is straight ("ONLY WITH HELP" + "can they decide what they need").
- **Cues 23–24:**
  - CLARITY appears on the straight thread ("THIS IS WHY SALES EXISTS" + "Clarity. Help to decide.").
  - He lets go. The thread levels, sinks behind the group and lands under their feet as the **red 60% bar**, and the gray 20% pieces slide in.
  - The group hops, a tick pops over each head, and the compact bar is labelled CONFUSED BUYERS.
  - Final hold: all six inside the 60% box with **arms up**.
- **Text:** CLARITY, SALES, CONFUSED BUYERS, and the headlines above.

### 9.5 The 18 storyboard boards (`STORYBOARD` in `scenes.js`)

| # | Time (s) | Title |
|---:|---:|---|
| 1 | 1.6 | Cue 1: buyers walk in |
| 2 | 4.6 | Cue 2: the bar splits 20 \| 20 \| 60 |
| 3 | 9.5 | Cue 3: first 20% = Never Buy |
| 4 | 13.4 | Cue 4: why are they here? |
| 5 | 21.0 | Cues 5-6: no need, empty wallet, pitches bounce off |
| 6 | 25.1 | Cue 7: sales not needed |
| 7 | 29.3 | Cue 8: 20% Definitely Buy |
| 8 | 44.5 | Cues 9-11: like an Amazon buyer |
| 9 | 47.0 | Cue 12: purchase, done |
| 10 | 53.5 | Cue 13: our website, about us |
| 11 | 57.4 | Cue 14: they come as a lead |
| 12 | 62.8 | Cue 15: no need to sell features |
| 13 | 67.2 | Cue 16: what we have + the price → buy |
| 14 | 73.0 | Cue 17: 60% confused buyers |
| 15 | 84.7 | Cues 18-20: their five questions |
| 16 | 90.2 | Cue 21: so many confusions |
| 17 | 95.8 | Cue 22: help arrives |
| 18 | 103.39 | Cues 23-24: why sales exists |

### 9.6 Audio

- **Voiceover:** the master track.
- **Engine music:** OFF (the voiceover has a bed). The music accents are defined at 2.4, 4.9, 26.4, 44.8, 68.5, 96.2 and 99.5 s (`cue` 2, 3, 8, 12, 17, 23, 24) but are silent while music is off.
- **Sound effects: 57**, all cue-locked:

  | Type | Count |
  |---|---:|
  | draw | 7 |
  | thud | 6 |
  | pop | 20 |
  | whoosh | 10 |
  | click | 11 |
  | chime | 3 |

  They play on the SFX bus at gain 0.35 under the voice.
- **Loudness:** −12.9 LUFS (measured on MP4 v1), slightly above YouTube's −14 target; YouTube turns it down automatically.

### 9.7 Checks on the final build

| Check | Result |
|---|---|
| Timing | 6/6 scenes open on their cue and end on the next |
| Text (`frame_audit`, every 0.25 s) | Clean except 4 single-frame pop-ins (10.75, 36, 39.75, 66.5 s), which are allowed |
| Words on screen | ≤ 12 everywhere |
| Stillness | Longest still 1.25 s (limit 1.5 s) |
| Smoothness | 0 jumps over 3,111 frame times at 30 fps |
| Audio sync | Offset 0 ms, correlation 0.983 |
| Skill reproduction | 62/62 sampled frames pixel-identical (repo and unpacked `.skill`) |
| Approval-page store | A probe document was written, read and deleted |

---

## 10. Style book (the locked look, with every number)

### Palette
| Token | Hex | Meaning |
|---|---|---|
| ink | `#141414` | figures, outlines, headlines, primary shapes; neutral before a group is named |
| red | `#D62828` | the ONE thing to look at now: the named group, the key word, the stamp |
| cream | `#F4EDE0` | the background of every frame; faces; text on dark |
| gray | `#8C8C8C` | past or inactive groups, guides, the dot grid, sublines |

- No other hue. Variation comes only from opacity. No gradients, glow or shadows.
- The background dot grid: gray at alpha .28, 4 px dots every 60 px, parallax .35.

### Type
- **Headline (`font('head')`):** `900 "Arial Black", "Segoe UI Black", "Helvetica Neue", Arial, sans-serif`. Uppercase, one red key word, masked word-by-word rise.
- **Labels:** `700 "Segoe UI" …`. **Body / sublines:** `500 "Segoe UI" …`.
- **Linux:** this container has none of these fonts, so all renders and the MP4 used **Inter**. Bundling one font is an open decision.

### Layout (1920 × 1080, 30 fps)
| Element | Value |
|---|---|
| Headline | x 140, baseline y 230, 72–96 px (96 centred S1 title; 92; 84; 80; 72 for long ones) |
| Subline | baseline y 302, 40 px (S1 opener: 44 px gray, centred, y 210) |
| Ground line | `GY = 860`; feet stand on it |
| Name tags | centred on y `GY + 70 = 930`, 30 px |
| Spine bar | `BAR = {x: 260, w: 1400, h: 64}`, shares `[0.2, 0.2, 0.6]`, 10 slots at `SLOT(i) = 330 + 140·i`; labels at y + h + 52 |
| Corner reprise | `miniBar` at 1300, 120, 480 × 44 (scenes 3–4), no numbers |
| Safe margin | 40 px (the master skill; the kit's own guide says 96 px) |
| Text | ≥ 24 px, ≤ 12 words on screen, never over a figure or other text |

### Figures (engine rig)
- **`RIG`:** head r 36, neck 12, torso 112, upper arm 60, forearm 56, thigh 70, shin 68, foot 16, stroke 13 (round caps).
- **Head:** a solid circle in the figure's colour; the face drawn in cream.
- **Poses:** `stand`, `point`, `shrug`, `think`, `cheer`, `cross`, `slump`, `reach`, `stop`, plus `walkPose(phase)`.
- **Expressions:** `neutral`, `happy`, `sad`, `confused`, `surprised`, `angry`, `closed`.
- **Blinks:** period 3.4 + (seed mod 5) × 0.37 s (3.4–4.9 s), lasting 0.13 s, on neutral, happy and confused faces.
- **Tie sway:** 0.07 × sin(2.4·t + seed), plus lean.
- **Scale:** one per scene. The crowd is .75 in S1; the duo is 1.15 in S2.

### Cast and character kits

**Never Buy:**
- red when named;
- bucket hat (hero) and backwards cap (partner);
- arms crossed, turns away;
- empty wallet tipped over ("can't pay");
- palm up to the pitch.

**Definitely Buy:**
- red when named;
- specs;
- phone with a tick (already researched);
- nods on each tick;
- holds the product overhead, then a shopping bag;
- gray, with specs and phone, in later scenes.

**Confused Buyers:**
- beanies, caps and buns;
- pacing, head-scratching, shrugs;
- question bubbles with icons.

**SALES (the helper):**
- ink figure with a red swaying tie, briefcase and SALES tag;
- slumps and sad when the effort is wasted;
- pulls the thread straight.

**Crowd slots (`WEAR`, left to right):** bucket, capBack, specs, specs, beanie, bun, cap, none, bun, beanie. Slots 0–1 are Never Buy, 2–3 Definitely Buy, 4–9 Confused.

**Colour logic:** red = the group being talked about now; gray = past; ink = neutral, before a group is named.

### Props (all drawn in code, `kit.js`)
- **Windows and lists:**
  - `browserWin` (AMAZON → OUR WEBSITE);
  - `checkRow`.
- **Objects:**
  - `cart`
  - `featureScroll`
  - `featureCard`
  - `briefcase`
  - `shopBag`
  - `emptyWallet`
  - a LEAD ticket
- **Bubbles:**
  - `pitchBubble` (product bubbles);
  - `qBubble` with icons `need`, `whom`, `use`, `when`, `else`.
- **Marks:**
  - `stampX`
  - tick badges
  - `band`
- **The thread** (`knotPts`, unravel from the pulled end).
- **Spine:**
  - `spineBar` (crack, grow);
  - `miniBar`.

### Motion numbers (motion pass)
| Topic | Value |
|---|---|
| Enters | ease-out 0.3–0.5 s (big 0.5–0.8 s) |
| Exits | gentle ease-in over 0.4 s |
| Moves | ease-in-out 0.3–0.4 s; camera 0.8–2 s |
| Stagger | 40–120 ms per item (crowd walk-ins .08 s), group ≤ ~0.8 s |
| One-third rule | ≤ 1/3 of figures in full motion; others ambient at .35 |
| Anticipation | 60–200 ms (dip before the cheer, lean before the pull) |
| Arcs | hand-offs and flights on an arc (`- sin(πp)·70`) |
| Colour change | cross-fade ≥ 0.8 s (the 60% switch uses 1.0 s) |
| Transitions | iris 0.7 s; diagonal wipe 1.0 s; alternate them; grow from an object |
| Stillness | nothing still > 1.5 s |

---

## 11. Scores (wow / understanding, 0–10, first-time viewer, muted)

**Rubric (`references/quality.md`):**
- **Understanding = 10** when:
  - the muted picture alone tells the meaning;
  - there is one red focus;
  - who's who is clear once named;
  - text is lean (≤ 12 words, headline ≤ 6);
  - cause → effect is shown.
- **Wow = 10** when:
  - it is always alive (no still > 1.5 s);
  - there is a signature moment per scene;
  - transitions are built from objects;
  - there is acting (anticipation, reaction, landing);
  - SFX land on the cue.

**History:**

| Version | Wow | Understanding |
|---|---:|---:|
| Storyboard v1 (viewer audit) | 6 | 7.5 |
| Storyboard v3 | 6.83 | 8.0 |
| Storyboard v4 (phases A–C) | 8.33 | 9.08 |
| MP4 v1 (voiceover, new ending) | 8.33 | 9.17 |
| MP4 v2 (motion + composition skills) | 8.6 | 9.25 |
| **MP4 v3 final (word-timed reveals)** | **8.62** | **9.4** |

**Final per scene (`SCORES.md`):**

| Scene | Wow | Understanding | Why not 10 |
|---|---:|---:|---|
| 1 The 20-20-60 Split | 8 | 9.5 | No gag in the opening; "diagrammatic-ah explain" is only a gray subline |
| 2 Never Buy | 8.2 | 9 | Wallet and pitch-bubble icons are small at full frame |
| 3 Definitely Buy | 8.7 | 9.2 | Six checklist rows in 9 s; the window is static while rows tick |
| 4 They Come To Us As A Lead | 9 | 9.5 | Two scene changes are still a plain circle opening; the scroll gag is quick |
| 5 Confused Buyers | 8.5 | 9.7 | Question pictures are small; a 17 s scene with one camera move |
| 6 Why Sales Exists | 9.3 | 9.5 | The thread knot is tidy rather than messy; the final hold is 1.2 s |
| **Overall** | **8.62** | **9.4** | |

**Muted test, 5/5 answerable from the frames alone:**
1. What are the three groups?
2. Why doesn't selling to Never Buy work?
3. How do Definitely Buy people decide?
4. What do Confused Buyers worry about?
5. Why does sales exist?

---

## 12. Costs (token cost, API-equivalent)

**Method:**
- `cost_report.py` sums the token counts recorded in the session transcripts, per user request.
- **Rates used:** $4 per million input tokens, $20 output, $0.20 cache read, $5 cache write (5-minute), $8 cache write (1-hour). Every cache write in this session was a 1-hour write.
- These are the API rates the report was priced at on 2026-11-18. On a subscription this counts toward plan usage rather than being billed.
- Command: `python cost_report.py <session.jsonl> [more.jsonl ...] [--in 4 --out 20 --read 0.20 --w5 5 --w1h 8]`, run on both transcript files (the session moved folders partway through).

**Per request (computed 2026-12-10 09:56 UTC):**

| # | Request | Calls | Cost |
|---:|---|---:|---:|
| 1 | install find-skills | 2 | $0.27 |
| 2 | create a repo | 6 | $0.16 |
| 3 | repo URL | 5 | $0.14 |
| 4 | find skills for the script | 4 | $0.22 |
| 5 | core goal | 1 | $0.05 |
| 6 | ideation skills only | 3 | $0.16 |
| 7 | five styles, plans, audit, page | 17 | $2.69 |
| 8 | study the kit | 9 | $0.84 |
| 9 | storyboard v1 on the SRT | 14 | $2.17 |
| 10 | viewer audit, v2–v3, plan, accessories | 17 | $2.60 |
| 11 | fixes + phases A–C (v4) | 17 | $3.57 |
| 12 | voiceover, smooth ending, MP4 v1 | 25 | $3.47 |
| 13 | review the pasted skill list | 4 | $0.57 |
| 14 | new skills, MP4 v2, cost report | 16 | $2.91 |
| 15 | word-timed reveals, final MP4, master skill, approval page | 31 | $6.44 |
| 16 | scorecard in the skill | 4 | $6.08 |
| 17 | v1.2.0 step-by-step + guide | 4 | $0.85 |
| | **Day 1 total (the whole video + skill)** | **179** | **$33.19** |
| 18–20 | this project kit (2026-12-10, still running when measured) | 91 | $18.81 |
| | **Session total at 09:56 UTC** | **270** | **$51.98** |

**What the numbers mean:**
- **Why request 16 is expensive:** the chat had been idle for 1.5 h, so the whole cached conversation was written to the cache again (683,981 cache-write tokens).
- **Script-to-video work** (requests 7–12, 14–15) cost **$24.69**. Skill packaging (16–17) cost $6.93; setup and research (1–6, 13) cost $1.57.
- **Earlier snapshots:** `COSTS.md` = $19.15 / 136 calls (16:13); the 16:33 reply said $23.62. Both were mid-session snapshots.
- **Split at the 16:13 snapshot:**
  - cache reads $9.42 (49%);
  - output $5.42 (28%);
  - cache writes $4.32 (23%).
- **Why later requests cost more:** every call re-reads the growing conversation. Rendering and checks run locally and cost no tokens.

---

## 13. The master skill: `stickman-srt-video` v1.2.0

- **Where it is:**
  - in the repo at `.claude/skills/stickman-srt-video/` (34 files);
  - as a package at `dist/stickman-srt-video.skill` (93,641 bytes; 223,914 bytes unpacked);
  - the guide also at `dist/stickman-srt-video-GUIDE.md` (5,079 bytes);
  - installed in the claude.ai account (v1.2.0).
- **Requirements:** Python 3, Node with Playwright + Chromium, ffmpeg/ffprobe.

### Rules (override everything)
1. **Script only.** Every word, number, group, metaphor and claim comes from the script or SRT, translated faithfully into short English. Nothing new: no facts, CTAs, brand logos or jokes.
2. **Local assets only.** Everything is drawn or synthesised in code. The user's own voiceover or logo is allowed.
3. **The SRT is the clock.** Scenes open fully on a cue start. Reveals use `cue(n)` and `wordAt(n, phrase)`. **Nothing is revealed before it is spoken.**
4. **Palette locked:** ink `#141414`, red `#D62828`, cream `#F4EDE0`, gray `#8C8C8C`.
5. **Always score.** After every video and every re-render, give the per-scene and overall scores, the change since the previous version, and a reason for anything under 10 (`scripts/scorecard.py`).
6. **Readable and clean:**
   - ≤ 12 words on screen;
   - no text over text or over a figure;
   - text ≥ 24 px;
   - 40 px safe margin;
   - every figure and its arms inside its box;
   - one scale per scene.

### Configuration defaults
```
stickman-srt-video
Script: <text or file>            SRT: <file>  (required: it is the clock)
- Voiceover: <file> | none        (if given it is the master audio; its length must match the SRT end)
- Storyboard approval: Enabled    (per-board Approve / Needs changes + comments)
- Visual ideation: Disabled       (Enabled = 3-5 style options before the storyboard)
- Format: 16:9, 1920 × 1080, 30 fps        - Subtitles: Off
- Background music: Auto          (off when the voiceover already has a bed: scripts/audio_probe.py bed)
- Sound effects: On               - Final: MP4
```

### Stages and gates
| # | Stage | Gate |
|---|---|---|
| 0 | Intake: config; files in `videos/<slug>/`; `audio_probe.py duration` | SRT parses; voice length ≈ SRT end (±50 ms) |
| 1 | Understand: per cue, excerpt → meaning → on-screen words → `FLOW.md` | every string has a source cue |
| 2 | Design: spine object, cast colours, character kits, props, transitions | one meaning per colour; one scale per scene |
| 3 | Build storyboard: `srt_sync.py` → `scenes.js` → `build_video.py --mode review` → `qa_sheet` + `frame_audit` + `timing_check` | storyboard gates pass |
| 4 | **Approval (STOP):** publish the review page (`capabilities {db: {}, user: {}}`); the user approves or comments per board; read `reviews`; revise only flagged boards; republish the same path | every board approved, or the user writes APPROVED |
| 5 | Animate + polish: score first, Phase A, Phase B, motion + composition passes | rubric scores recorded |
| 6 | Gates: `timing_check`, `frame_audit`, `still_audit`, `smooth_check`, QA sheets every 2 s | all pass (single-frame pop-ins allowed) |
| 7 | Audio + render: `audio_probe.py bed` → music on/off; `build_video.py --mode player --voiceover on`; `render_mp4.js`; `audio_probe.py sync` | offset 0 ms, correlation > .9; 1920×1080, 30 fps |
| 8 | **Deliver (STOP):** the MP4 + the scorecard (`scorecard.py` → `SCORES.md`) + `cost_report.py`; commit | scorecard shown; the user accepts or asks for changes (→ Stage 5) |

### Operating it step by step (v1.2.0)
1. **Start:**
   - read `references/master-flow.md`;
   - create one task per stage;
   - tell the user the 9 stages and the 2 stops;
   - create `V/STATUS.md`.
2. **One stage at a time:**
   - open each stage with `Stage N/8 · <name>: <what I am doing now>`;
   - run its gate;
   - update `STATUS.md`;
   - post the stage report:
     ```
     Stage N/8 · <name>: done
     Made: <files/links>
     Checks: <gate> PASS/FAIL (<numbers>), ...
     Next: Stage N+1 · <name>
     ```
3. **Never skip or merge past a stop.** A failed gate is fixed and re-run first. Stages 4 and 8 end the turn.
4. **Stage 4:**
   - give the link and the steps;
   - on "reviewed" or APPROVED, read `reviews` and post a table of board → decision → comment;
   - revise only the flagged boards, republish, and stop again.
5. **Stage 8:** the scorecard table, the MP4, what each gate found, and the cost. Ask what to change, by scene or by time.
6. **Change requests:**
   - a scene-level change goes back to Stage 5 for the named scenes only, then 6 → 7 → 8, with a new score;
   - a storyboard-level change goes back to Stages 3 → 4.
7. **Resume in a new chat:**
   - read `V/STATUS.md`, `V/FLOW.md`, `V/SCORES.json` and the review store;
   - say which stage you are resuming from.

### Commands (`SK` = skill folder, `V` = `videos/<slug>`, `S` = scratch)
```bash
python SK/scripts/audio_probe.py duration <voice> V/<slug>.srt
python SK/scripts/audio_probe.py bed <voice>
cp SK/assets/scenes-template.js V/scenes.js
python SK/scripts/srt_sync.py V/<slug>.srt V/scenes.js
python SK/assets/build_video.py --scenes V/scenes.js --out V/<slug>.html --artifact S/<slug>-review.html \
  --title "<Short Name>" --file-name <slug> --duration <seconds> --mode review --music off --sfx on
node SK/scripts/qa_sheet.js V/<slug>.html S/sheet1.png 0 30 2
node SK/scripts/frame_audit.js V/<slug>.html 0.25
node SK/scripts/timing_check.js V/<slug>.html
node SK/scripts/still_audit.js V/<slug>.html
node SK/scripts/smooth_check.js V/<slug>.html
python SK/assets/build_video.py --scenes V/scenes.js --out V/<slug>.html --title "<Short Name>" --file-name <slug> \
  --duration <voice seconds> --mode player --music <on|off> --sfx on --voiceover on
node SK/scripts/render_mp4.js V/<slug>.html <voice.mp3> V/<slug>.mp4
python SK/scripts/audio_probe.py sync <voice.mp3> V/<slug>.mp4
python SK/scripts/scorecard.py init V
python SK/scripts/scorecard.py write V --label "<version label>"
python SK/scripts/cost_report.py ~/.claude/projects/<project>/<session>.jsonl
```
Run Node scripts with `NODE_PATH=$(npm root -g)`.

### Storyboard approval page: how it works
- **Layout:**
  - a sticky bar showing "N approved · N need changes · N to review" and **Approve all unreviewed**;
  - under every board: number, cue, time, the spoken SRT line, **Approve** / **Needs changes**, a comment box ("What should change on this board?") and **Save comment**.
- **Storage:** collection `reviews`, documents `board-01`, `board-02`, … with fields `board`, `boardId`, `title`, `t`, `cue`, `status` (`approved` | `changes` | `pending`), `comment`, `by`, `updatedAt`. Claude reads them with ArtifactData `list`.
- **Revisions:** republish to the **same file path**, so the URL and the stored reviews survive. Keep the board order stable.
- **Who can write:** the page saves only when opened while signed in to claude.ai.

### Files in the skill
| Path | What it is |
|---|---|
| `SKILL.md` | The rules, config, stages, step-by-step operation, `STATUS.md` template |
| `GUIDE.md` | The user's step-by-step guide |
| `assets/engine/` | The gen-stickman-v2 engine + build (never edited per video) |
| `assets/kit.js` | The SRT clock, spine bar, people + wearables, salesman, props, bubbles, stamp, thread, pacing |
| `assets/scenes-template.js` | The only file written per video |
| `assets/build_video.py` | kit + scenes → page (`--mode review` adds the approval panel, `assets/review/review.js`) |
| `scripts/` | `srt_sync.py`, `timing_check.js`, `frame_audit.js`, `still_audit.js`, `smooth_check.js`, `qa_sheet.js`, `render_mp4.js`, `audio_probe.py`, `scorecard.py`, `cost_report.py` |
| `references/` | `master-flow.md`, `rules.md`, `quality.md`, `motion-composition.md`, `gates.md`, `kit-api.md`, `storyboard-review.md`, `lessons.md` |
| `examples/20-20-60-split/` | This video's `scenes.js`, `FLOW.md`, `PLAN-10.md`, `SCORES.*`, `STATUS.md`, SRT. **Never reuse its story for another script.** |

### Lessons (failure → fix)
| Symptom | Fix |
|---|---|
| A group's look or label shows before it is spoken | Keep it neutral until `wordAt(n, name)`; use `headlineWords` |
| Figures or arms stick out of their segment | Space them inside it; final pose arms up |
| Helper taller than everyone | One `s` per scene |
| "Empty pockets" don't read | An empty wallet tipped upside down |
| Plain arrows for "selling" | Product bubbles bounce off a raised palm and fall gray |
| Tangle → line morph looks broken | One continuous thread that unravels from the pulled end, levels, sinks and thickens into the bar; cross-fade the colour |
| "?" bubble over the subline | Move the character |
| Scroll covering a character | Hang it from the far side of the hand |
| Tags over sublines or the thread | Tags on the object, after it settles |
| Bag over a face during a cheer | Product held up during the cheer; bag after the arms come down |
| Ticks sitting on hats | Badges about 100 px above the head |
| 13–20 words on screen | Remove repeated labels; dim old rows to alpha .25–.3 |
| Frozen 2–4 s stretches | Give the line an action (nods, a walk back, camera drift) |
| Text cut by a camera push | Fade off-focus labels when the push starts |
| Tiny text in the corner reprise | No numbers in `miniBar` |
| Two scenes in one frame | End each scene 1 ms before the cue |
| Wipe flagged as a jump | Wipes 1.0 s |
| Large colour switch flagged | Cross-fade ≥ 0.8 s |
| Exit fades snap | Gentle 0.4 s ease-in |
| Voiceover already has music | `audio_probe.py bed` → music off |
| Fonts differ between machines | Bundle a font if exact type matters |

### GUIDE.md (the user's steps)
1. **Install or update:** Settings → Capabilities → Skills; remove the old copy; upload `stickman-srt-video.skill`.
2. **Prepare the files:**
   - the script (any language);
   - the SRT made **from the same voiceover**;
   - the voiceover (MP3/WAV).
3. **Start with:**
   ```
   Use stickman-srt-video for a new video.
   Title: <short video title>
   Script: <paste, or "attached">
   SRT: attached          Voiceover: attached
   - Storyboard approval: on
   - Visual ideation: off        (on = see 3-5 style options first)
   - Format: 16:9, 1920 x 1080, 30 fps
   - Subtitles in the video: off
   - Background music: auto      - Sound effects: on
   ```
4. **Watch Stages 0–3.** Nothing to do.
5. **Approve the storyboard:**
   - on each board, press Approve, or Needs changes plus a comment;
   - reply "reviewed" or APPROVED.
6. **Wait.** Polish, checks and render take about 2–3 minutes of rendering for 100 s.
7. **Receive:** the MP4, the scorecard, the checks and the token cost.
8. **Ask for changes** by scene or time (e.g. "at 1:04 …").

---

## 14. Repository map (`editorsvorth-bot/new-proj`, branch `main`)

| Path | What |
|---|---|
| `README.md` | Short repo note (lists find-skills) |
| `skills-lock.json` | Registry skills with sources and commits |
| `.claude/skills/` | `find-skills`, 5 ideation skills, `gen-stickman-v2`, `animation-principles`, `critique-composition`, **`stickman-srt-video`** |
| `ideation/` | `20-20-60.srt`, `plans.py`, `plans.json`, `audit.py`, `audit.json`, `build.py`, `template.html`, `index.html` |
| `tools/` | `srt_sync.py`, `frame_audit.js`, `still_audit.js`, `render_mp4.js` (the first versions; the skill's `scripts/` are the current ones) |
| `videos/20-20-60-split/` | `20-20-60.srt`, `scenes.js`, `FLOW.md`, `PLAN-10.md`, `STATUS.md`, `SCORES.md`, `SCORES.json`, `scores.input.json`, `COSTS.md`, `before-after-skills.png`, `the-20-20-60-split.html` (player), `the-20-20-60-split-review.html` (approval page), `the-20-20-60-split.mp4` (final), `the-20-20-60-split_before-skills.mp4` (MP4 v1) |
| `dist/` | `stickman-srt-video.skill`, `stickman-srt-video-GUIDE.md` |
| `project-kit/` | This kit: the three documents, the PDF, `assets/` (sheets, grids, frames, ideation, `session/`), `build/` |

**Commits:**

| Hash | Time (UTC, 2026-11-18) | Message |
|---|---|---|
| `cf80cb5` | 13:40 | Add find-skills skill from vercel-labs/skills |
| `0b20481` | 14:02 | Add five ideation skills and 20-20-60 stickman style plans |
| `f1139f9` | 14:37 | Add gen-stickman-v2 skill and SRT-timed 20-20-60 storyboard |
| `eb761e4` | 14:46 | Storyboard v2: character kits, no plain arrows; plan for 10/10 |
| `0e51f5a` | 14:49 | Storyboard v3: wearables, camera moves, frame audit |
| `7422616` | 15:06 | Storyboard v4: user fixes + phases A, B, C |
| `2961d3c` | 15:25 | Smooth ending, voiceover build, frame-exact MP4 renderer |
| `106f2be` | 15:27 | Add final MP4: The 20-20-60 Split (1920x1080, 30 fps, voiceover + SFX, 103.7 s) |
| `73d0a52` | 16:13 | Apply animation-principles + critique-composition; updated final MP4; cost report |
| `8f29b4e` | 16:32 | Word-timed reveals, final MP4, stickman-srt-video master-flow skill with storyboard approval |
| `768b3ac` | 18:05 | stickman-srt-video: mandatory wow/understanding scorecard after every video |
| `a622d74` | 18:08 | stickman-srt-video 1.2.0: step-by-step operation and user guide |

**Links (all private until the user shares them):**
- Ideation preview: https://claude.ai/artifact/7XnzU3hbt2CFk57ADR85iq
- Storyboard v1–v4 (one link, updated in place): https://claude.ai/artifact/Pq17mESb7YTEVzcn2uwVEj
- Storyboard approval page, per-board comments: https://claude.ai/artifact/KNnpmKpwLK6srd4udMWuHa
- Repo: https://github.com/editorsvorth-bot/new-proj
- Source session: https://claude.ai/code/session_013XfR8GRaXwwfGn5rrjx7Ua

---

## 15. Open items

1. **Fonts:** the kit asks for Arial Black / Segoe UI, but renders on Linux use Inter. The decision on bundling one open-licence font (e.g. Inter or Poppins) for identical output everywhere is still open.
2. **To reach 10** (from the final scorecard):
   - an opening gag;
   - bigger wallet, pitch and question icons;
   - fewer checklist rows or a moving window;
   - object-grown transitions in place of the plain iris;
   - a longer scroll gag;
   - more camera in scene 5;
   - a messier knot;
   - a longer final hold.
3. **Subtitles** are off (the Tanglish lines are long for one line on screen); they can be switched on.
4. **"Amazon"** is shown as plain text (the script names it); never as a logo.
5. **The approval page for this video** was approved in chat rather than board by board.

---

## 16. Corrections: earlier statements vs the final facts

| Earlier statement | Final fact |
|---|---|
| "46 sound effects" (15:07 and 15:27 replies; `FLOW.md` §1) | **57** in the final video (46 was v4 / MP4 v1) |
| "Never Buy at about 8.7 s", "Confused Buyers at about 72.4 s" (16:33 reply) | 8.58 s and 72.31 s (`wordAt`, 0.1 s lead) |
| v3 "about 7.5 / 10 wow and 8.5 / 10 understanding" (14:50 reply) | Rubric score 6.83 / 8.0 (recorded in `SCORES.json`) |
| "19.2 MB" (15:27 reply) | That was MP4 v1. The final MP4 is 18.7 MB (18,732,746 bytes). |
| "all 3,111 frames" | The smoothness check samples 3,111 frame times; ffprobe counts 3,110 frames in the final MP4 |
| "$19.15" (16:14), "$23.62" (16:33) | Mid-session snapshots. Day 1 in full: **$33.19 over 179 calls** (computed 2026-12-10). |
| "The package is 29 files (84 KB)" (16:32, mid-turn) | v1.2.0: 34 files, 93,641 bytes |
| Storyboard v1 used "US", plain arrows, CLARITY → DECISION, music on | Replaced by SALES (red tie), product bubbles / thread, music off |
| "pockets turned out" (14:43 plan) | Removed at the user's request; an empty wallet instead |
| `FLOW.md` §3–5 (cue table with "They don't know. We don't know.", "US", v1 scene plan) | Stale (the v1 plan). The final strings are in `scenes.js` and section 9.4 above ("Not them. Not us.", SALES). |
| Ideation: "Amazon" as "online shop" | In the kit build, AMAZON appears as plain text, because the script names it and the kit allows it |

---

## Appendix A: image index (all images are in the PDF)

**Rendered for this kit from the final engine** (`project-kit/assets/`):

| Image | What it shows |
|---|---|
| `sheet-poses` | The 9 poses + walk |
| `sheet-expressions` | The 7 expressions |
| `sheet-cast` | Cast and character kits with their states |
| `sheet-wearables` | Wearables, the salesman (red tie, sway), briefcase, shopping bag |
| `sheet-propsA` | Browser window, checklist, cart, scroll, card, wallet, pitch bubbles |
| `sheet-propsB` | Question bubbles with icons, tags, tick badges, stamp X |
| `sheet-spine` | Spine bar states (draw, crack, labels, compact, mini) |
| `sheet-layout` | Layout guides (baselines, ground, tags, margins) on the 25.0 s frame |
| `grid-thread` | The ending thread at 87.5, 93.0, 97.2, 98.3, 99.6, 100.7, 101.45, 103.2 s |
| `grid-transitions` | Transitions at 10.15, 25.9, 47.65, 68.0, 84.95, 85.45 s |
| `grid-reveals` | Word-timed reveals at 6.6, 9.2, 27.6, 29.3, 70.4, 73.0 s |
| `grid-motion` | Acting and camera at 18.2, 19.9, 23.1, 46.0, 57.2, 60.5, 66.8, 79.0 s |
| `grid-boards-1`, `grid-boards-2` | The 18 storyboard boards |
| `frame-scene1` … `frame-scene6` | One frame per scene (9.5, 21.0, 44.5, 66.8, 84.4, 103.3 s) |
| `ideation-top`, `ideation-1` … `ideation-5`, `ideation-compare` | The ideation page and the five styles |

**Looked at during the build** (`project-kit/assets/session/`):

| Time | Image | What it showed |
|---|---|---|
| 14:01 | `v1-top`, `v1-s1`, `v1-cmp-16/40/77/101` | The ideation page check (found the cut-off teacher and a label overlap; both fixed) |
| 14:29 | `take1` | The kit's own example (reference only; never reuse) |
| 14:36 | `g1`, `g2` | Storyboard v1 boards ("US", CLARITY → DECISION) |
| 14:36 | `g3` | v1 check (tick over the HOW MUCH bubble, fixed) |
| 14:44–14:45 | `g4`, `g5` | v2: pockets and product bubbles too small; thread through the ticks → fixed |
| 14:48–14:49 | `g6`, `g7` | v3 accessories: bag over a face, website pushed off screen, ticks on hats → fixed |
| 15:02 | `a1`, `a2`, `a3` | Phase A: "?" on the subline, scroll over a character, CLARITY on the subline, bar labels touching → fixed |
| 15:03 | `b1` | Phase B |
| 15:05 | `s1`–`s4` | v4 QA sheets every 2 s (1–31, 33–63, 65–95, 97–103.6 s) |
| 15:06 | `b2` | The product held overhead; no bag over the face |
| 15:23 | `e1` | The new continuous-thread ending (86.5–103 s) |
| 15:24 | `j1` | The wipe flagged as a jump → wipes 1.0 s |
| 15:27 | `mp4frames`, `f_5.5` … `f_103.4` | MP4 v1 frames (`f_5.5` shows groups revealed early, before the word-timing fix) |
| 16:09 | `m1` | Composition fix (scene 4 centred at 61 / 66.8 s) |
| 16:13 | `compare`, `c_*` | Before-skills vs new at 61.0, 66.8, 77.5 s |
| 16:22 | `user-upload-1622` | **The user's screenshot:** a figure's arm outside the 60% box |
| 16:24 | `w1`, `w2` | Word-timed reveals; the 1:04 bubbles "WHAT WE HAVE" / "THIS IS THE PRICE" |
| 16:25 | `j2` | The 60% colour switch flagged → cross-fade 1.0 s |
| 16:31 | `review` | The approval page (thumbnails mid-transition → board times moved) |
| 2026-12-10 | `f25` | The 25.0 s frame (camera at rest) used for the layout sheet |

---

## Appendix B: Claude's replies, verbatim

These are the replies as sent on 2026-11-18 (UTC): every end-of-turn reply, plus the start-of-turn plans.

- Headings inside each reply are demoted two levels to fit this document.
- One model name is replaced with `[model name removed]` (the repo keeps no model identifiers).
- Nothing else is changed.

Some numbers here were later superseded; see section 16 ("Corrections") for the final facts.

### B.1 · 13:37:51 · after "install thhis"

I installed `find-skills` in this container. The files are in `/home/user/.agents/skills/find-skills`, with a link from Claude Code's skills folder, `/home/user/.claude/skills/`. The skills CLI warns that installed skills run with full agent permissions, so look over its instructions before relying on it.

It probably won't be usable until a new session starts, but this container is temporary and `/home/user` isn't a git repository. When the container is reclaimed, the install will most likely be lost. To keep it, run this on your own computer:

```bash
npx skills add vercel-labs/skills@find-skills -g
```

You could instead install it inside a repository and commit it, so cloud sessions on that repository get it too.

### B.2 · 13:38:57 · after "create a repo"

I couldn't create the GitHub repo myself: this session can only work with repositories that are already attached to it, so GitHub refused the create request.

I've built the repo locally at `/home/user/claude-skills` and made one commit. It holds the skill at `.claude/skills/find-skills/SKILL.md` and a short README. Putting the skill in `.claude/skills/` means Claude Code loads it automatically in any session that uses this repo.

**What you need to do:**
1. Go to https://github.com/new and create an **empty** repo (no README, licence or .gitignore). Name it `claude-skills`, or something else if you prefer, and make it Private. The account this session uses is `editorsvorth-bot`, so create it under that account.
2. Reply with "done" (and the name, if you changed it).

Then I'll attach the repo to this session and push the commit. If I can't attach it here, start a new session with that repo selected and the skill will be there.

### B.3 · 13:40:08 · after the repo URL

The `find-skills` skill is now saved in your GitHub repo and pushed to `main`: https://github.com/editorsvorth-bot/new-proj

The repo has two files:
- `.claude/skills/find-skills/SKILL.md`, the skill itself, which Claude Code loads automatically.
- `README.md`, a short note on what's in the repo.

Any new cloud session that uses `new-proj` will have `find-skills` without reinstalling. To use it on your own computer, clone the repo and run Claude Code inside it.

To add more skills later, put each one in its own folder under `.claude/skills/` and commit it. I can do that for you.

### B.4 · 13:42:33 · skills for the script

I searched the skills registry for tools that can turn your 20-20-60 script into an animated visual story. The best match doesn't need installing: one of your existing skills, **`storyboard`**, is built for Tanglish talking-head scripts like this one.

#### Already available, no install needed

| Skill | What it does with your script |
|---|---|
| **`storyboard`** (top pick) | Built for this case. It splits the script into beats, marks each section as talking head, AI video, After Effects animation, B-roll or on-screen text, and writes the animation frames and AI-video prompts. You get a slide deck (PPTX or PDF) to hand to an editor. |
| **`gen-stickman`** | Turns the script into a hand-drawn stick-figure explainer that plays in the browser and can export to MP4. Your three groups (Never Buy, Definitely Buy, Confused Buyers) would suit this style. It only uses your script's content. |
| **`code-native-video-production`** | Builds a finished animated explainer in code (Remotion, HyperFrames, FFmpeg) from your timestamped transcript, synced to your voiceover if you have the audio. |
| **`reference-matched-animation-director`** | Like the one above, but copies the look of reference images or videos you supply. It needs a voiceover, a transcript and reference files. |

#### Found in the registry (would need installing)

| Skill | Installs / source | What it does |
|---|---|---|
| `social-media-skills/skills@scripting-and-storyboarding` | 1.5K, 330 GitHub stars, passed security checks | Pre-production planning: finds the core message, writes a two-column script (what's said and what's shown) and numbers each shot. Planning only, no visuals. |
| `calesthio/generative-media-skills@motion-graphics-direction` | 232, small author | Decides what animation should appear on screen for each moment of a brief. Direction only, no rendering. |
| `agentara/skills@video-storyboard` | 1K | One storyboard image and one AI-video prompt per scene. It requires an image-generation tool, which this environment doesn't have, so it won't work well here. |
| `heygen-com/hyperframes@hyperframes` / `@motion-graphics` | 1.6M / 514K, official HeyGen | Renders the motion graphics into an actual video. Use this after planning, not to turn the script into a story. It also sends usage data (telemetry). |
| `affaan-m/ecc@manim-video` | 6.4K, 305K GitHub stars | Clean diagram-style animations with Manim. It could show the 20 / 20 / 60 split nicely. |

#### My recommendation
Start with **`storyboard`**, which needs no install, to turn the script into a beat-by-beat visual story. Then either use **`gen-stickman`** to animate it, or install HyperFrames to render polished motion graphics. Only `scripting-and-storyboarding` adds much beyond what you already have, and it only plans.

Do you want me to run `storyboard` on this script, or install any of the registry skills into `new-proj`?

### B.5 · 13:46:56 · the core goal

For script → visual ideas → code animation → final render, timed exactly to your subtitle (`.srt`) timestamps, I'd use one skill you already have and add one official one.

#### Recommended setup

**1. `code-native-video-production`** (already available, no install). It is built for this whole job:
- It reads your timestamped transcript and maps each subtitle line (24 lines, 0:00 to 1:43.7) to a visual beat.
- It turns the ideas into concrete visuals, for example: 100 people icons split into 20 / 20 / 60 blocks; a "Never Buy" group fading to grey; an online shopping journey (search → details → features → buy) for "Definitely Buy"; question marks swirling over the 60% "Confused Buyers"; a final "confusion → clarity" image.
- It builds the animation in code with Remotion and renders it with FFmpeg. Each scene starts and ends on its subtitle timestamp, using frame counts at 30 frames per second, so nothing drifts.
- It renders the final MP4 and checks timing against the transcript.

**2. `remotion-dev/skills@remotion-best-practices`** (official Remotion skill, 852K installs; would need installing). It adds Remotion's own rules for timing, sequencing, fonts, captions and rendering, which matters most for frame-exact syncing.

What I'd leave out:
- **`storyboard`**: it plans for a human editor and produces a deck, not code.
- **`gen-stickman`**: it's locked to one look (black, red and grey ink on cream paper). Use it only if you want that style.
- **HyperFrames**: it overlaps with Remotion and sends usage data.
- **`scripting-and-storyboarding`** and **`motion-graphics-direction`**: they only plan, and the main skill already covers that.

#### Before I start, I need three answers
1. **Audio:** do you have the voiceover recording? If yes, upload it and I'll sync to it and mix it into the render. If not, I'll render a silent animation timed to the subtitles.
2. **Style:** for example clean flat infographic, Vox-style paper collage, hand-drawn whiteboard, or dark modern motion graphics. Do you have brand colours?
3. **Format:** 16:9 (YouTube) or 9:16 (Reels/Shorts)? Should the Tanglish subtitles be burned into the video?

Shall I install `remotion-best-practices` into `new-proj` and start once you've answered?

### B.6 · 13:48:35 · ideation-only skills

These are the skills that work out the visual ideas *before* any animation is built: what's on screen for each subtitle line, and why. The SRT you added is the same 24-line, 1:43.7 script as before. None of these create animation; I haven't installed anything.

#### Already available (no install)

| Skill | What it does for ideation |
|---|---|
| **`storyboard`** | Built for Tanglish talking-head scripts. It splits the script into beats and, for each, picks a visual type (talking head, animation, B-roll, on-screen text) with sketch frames for the animated parts. Output is a PPTX or PDF deck. Built for live footage plus some AI video and After Effects, not for animation that is fully built in code. |

#### From the registry (would need installing)

| Skill | Trust | What it does for ideation |
|---|---|---|
| **`calesthio/generative-media-skills@storyboard-previsualization`** | 304 installs, 246 stars, security checks passed | Plans what each shot looks like before production: story beat, framing, action, cut and **duration per shot**. It can produce text-only boards or a rough timed preview. Its focus on duration fits your exact-timestamp goal. |
| **`calesthio/generative-media-skills@motion-graphics-direction`** | 232 installs, same author | Decides what each piece of motion should do on screen (reveal meaning, guide attention, show structure) and how it's paced. It doesn't depend on any particular animation tool. |
| **`calesthio/generative-media-skills@explainer-video-production`** | 173 installs, same author | Starts from what the viewer should understand, then plans each scene to serve that. It also checks visuals against the script so they don't add claims that aren't there, which fits your requirement to stay faithful to the script. |
| **`iart-ai/explainer-video-skills@explainer-video`** | 3.1K installs, 121 stars, security checks passed | Fixes one core idea first, then goes script → storyboard → syncing visuals to narration and captions. It also has later steps for building and editing; you'd only use the planning part for now. |
| **`social-media-skills/skills@scripting-and-storyboarding`** | 1.5K installs, 330 stars, security checks passed | Two-column plan (what's said / what's shown) with numbered shots, so you can review it on paper before building anything. |
| **`heygen-com/hyperframes@hyperframes-creative`** | 917K installs, 85.9K stars, official HeyGen | Sets brand, pacing, style and composition, and turns a literal script into a visual concept. It assumes you'll build the video in HyperFrames afterwards. |

**Leave these out:** `higgsfield-video-explainer` and `agentara video-storyboard` are tied to their own AI image and video generators. `scenario-labs` previs is built for Blender 3D. The beat-sheet skills each have fewer than 15 installs.

#### My pick for your goal
- **`storyboard-previsualization`** is the main one: it plans each shot to an exact duration, which is your timestamp requirement.
- Add **`motion-graphics-direction`** to decide what the animation should do in each scene.
- The two complement each other.
- Alternatives:
  - `explainer-video` if you want one more popular skill instead.
  - `storyboard`, which you already have, if you want no install at all.

Tell me which ones to install into `new-proj`, and I'll commit and push them.

### B.7 · 14:02:39 · five styles (ideation page)

I installed the five planning skills and used a different one for each of five stickman styles. All five follow your four rules and pass all 15 checks; the first audit found five problems, which I fixed.

**Preview page:** https://claude.ai/artifact/7XnzU3hbt2CFk57ADR85iq

On the page, press play and the chosen style runs against the SRT clock, with the Tanglish line and its English meaning underneath. One row shows all five styles at the same moment, and clicking any frame in a style's board jumps to it. These are rough planning previews (animatics), not finished animation.

#### The five styles

| # | Style | Skill used | The idea |
|---|---|---|---|
| 1 | **Ten People** | storyboard-previsualization | 10 stickmen, each = 10%. They turn gray, black or red as each group is named. |
| 2 | **Living Bar** | motion-graphics-direction | A 20 \| 20 \| 60 bar stays on screen the whole time and fills with people as each group is explained. Closest to "let me explain diagrammatically". |
| 3 | **Three Doors** | explainer-video-production | A salesman opens three doors, and door width shows each group's share. |
| 4 | **Effort Meter** | explainer-video | The salesman carries a red effort battery. It drains on Never Buy, barely moves on Definitely Buy, and is only useful on the Confused 60%. |
| 5 | **Whiteboard Teacher** | scripting-and-storyboarding | A stickman teacher draws the pie chart live, with a short doodle scene for each idea. One shot per subtitle line. |

#### How each rule was checked
- **Timestamps:** every cut lands exactly on a subtitle start, all 24 lines are covered, and the plan ends at 103.686 s. Reveals inside a scene also fire on the line where the words are spoken.
- **Easy to understand:**
  - Each label is 5 words or fewer, with at most 14 words on screen at once.
  - Something changes at least every 6 s (every 4 s for Whiteboard Teacher).
  - Seven lines are spoken fast (lines 3, 6, 7, 10, 13, 20 and 22), so those scenes are kept the simplest.
- **Stickman:** every scene has at least one stick figure, and there is no other character art.
- **Colours:** only cream, black, red and gray are used.
- **Stays in the script:** no brand names on screen ("Amazon" is shown as a generic "online shop"), and nothing is added that the speaker didn't say.

**Problems the first audit found, now fixed:**
- Living Bar had too many words on screen at once.
- Effort Meter had a 6-word label, a frame with 16 words, and one overloaded scene, which I split into two.
- Whiteboard Teacher had a 4.6 s stretch with no change, so I added a small extra action.

I also tried 10 concepts and dropped 5: a fishing net (a metaphor not in the script), a traffic light (needs green), an Amazon screen copy (real brand), a pie chart with no characters, and a sales funnel (the wrong model for three fixed groups).

Everything is pushed to `new-proj`: the five skills in `.claude/skills/` and the plans in `ideation/`. `plans.json` holds every scene and timing, ready to drive the code animation.

**Next:** pick a style, or mix them (for example the Living Bar diagram with Effort Meter's payoff), and I'll build it in code and render the video.

### B.8 · 14:30:16 · kit study

I've studied the kit. It's a complete engine for exactly the kind of video you want: stickmen, your four colours, every visual drawn in code, and the finished video exported as an MP4. It's well built and safe, but it doesn't sync to an SRT out of the box, so that part needs adding.

#### What's in it
- **`gen-stickman-v2` skill:** the instructions Claude follows. The upload package (`.skill`) and the editable folder are identical.
- **Engine (`engine-template.html`):** it draws every frame from the clock time alone, so any moment can be shown or exported exactly. It includes:
  - stickmen with poses, a walk cycle and 7 facial expressions;
  - shapes that morph into each other, a moving camera, and two scene transitions (a circle opening and a wipe);
  - background music and sound effects made in code;
  - a storyboard sheet for preview frames, a player, and MP4 export.
- **`build.py`:** combines one `scenes.js` file with your settings into a playable page. Each video only needs that one file written.
- **18-step playbook:** from raw script to published video. It includes layout measurements, timing for each scene, a fix list for common visual problems, and a stop where you approve the storyboard.
- **Two hard rules:**
  - Everything on screen comes from the script.
  - Everything is drawn or synthesised in code: no AI generators, stock media or downloads.

#### Is it safe?
- The only network call loads Mediabunny 1.0.0 from jsDelivr, and only when you press Export. It's the tool that writes the MP4 file.
- Nothing else is fetched, and there is no `eval` or data storage.
- Frames from the example render with no errors.

#### The example (rendered above)
It's very polished: bold headlines, figures with faces, a 1–5 stage staircase, and a bridge morph at the end. But it **can't be reused for your SRT**:
- It was made from a **longer version of the script**, with lines yours doesn't have: "vegetarians in a fish market", "5 layers of buying", "Layer 3.5", "Sales = the bridge". Under the kit's own script-only rule, none of that may appear in your video. The kit's README also says not to reuse it.
- It's **90 s with no subtitles and no voiceover**, timed by rough percentages rather than your timestamps.

#### Gaps against your goal of exact timestamp match
1. **No SRT import.** Timing comes either from a fixed duration or from a voiceover file. I'd add a small step that turns your `.srt` into scene start/end times and subtitles, so every cut and reveal lands on its line. Your plans from the last step already contain these times.
2. **Transitions start early.** Scenes overlap by 0.6 s with a 0.9 s transition. I'd start each transition just before the line so the new scene is fully open on the cue.
3. **Brand names:** the kit allows "Amazon" as plain text; my plans avoided it. Your call.
4. **Colours are slightly different shades** (ink `#141414`, red `#D62828`, cream `#F4EDE0`). I'd switch my plans to the kit's exact values.
5. **Fonts:** it uses Arial Black / Segoe UI, which are installed on Windows; other systems substitute a similar font.

#### How it fits the five styles
The kit's "spine object" idea (one structure that carries the whole video) is closest to **Living Bar** and **Ten People**, which the example also uses. **Effort Meter** and **Three Doors** would need new props, which the kit allows if they're drawn in code. **Whiteboard Teacher** goes against its style guide, which says "not doodles on a whiteboard".

Shall I add the kit to `new-proj`, add the SRT step, and build your chosen style through its storyboard stage (preview frames for your approval before the full animation)?

### B.9 · 14:37:59 · storyboard v1

I've applied the kit's style and flow to your SRT and built the storyboard. Every scene opens fully exactly on its subtitle start and ends on a subtitle start. The video runs 103.686 s, the full length of your SRT.

**Storyboard (18 preview frames, drawn by the kit's own engine):** https://claude.ai/artifact/Pq17mESb7YTEVzcn2uwVEj

The kit has no way to read an SRT, so I added a small step that copies the SRT timings into the scene file. Every scene and reveal is written as "line n + a small offset", and each transition finishes exactly when its line starts. The full written flow is in `FLOW.md`: all 24 lines, their English meaning, the words shown on screen, and the scene plan.

| Scene | Time | Lines | Stickman + composition | On-screen text | Transition in |
|---|---|---|---|---|---|
| 1 Split | 0:00.0–0:10.5 | 1–3 | 10 buyers walk onto one bar. The bar splits 20 / 20 / 60, the first two turn red and the camera pushes in. | Let me explain it with a diagram · THE 20-20-60 SPLIT · 20% NEVER BUY | — |
| 2 Never Buy | 0:10.5–0:26.4 | 4–7 | The red buyer and US both shrug with "?". The buyer raises a palm; US's red pitch arrows die out; US slumps and a big red X appears. | WHY ARE THEY HERE? · NO NEED. CAN'T PAY. · THEY WON'T BUY · SALES? NOT NEEDED. | circle opens from the red pair |
| 3 Definitely Buy | 0:26.4–0:48.0 | 8–12 | The hero stands beside an "AMAZON" browser window. Each step ticks as it's spoken, then PURCHASE and the hero cheers. | LIKE AN AMAZON BUYER · DECIDE / SEE THE PRODUCT / SEARCH / DESCRIPTION / DETAILS / FEATURES | wipe |
| 4 Lead | 0:48.0–1:08.5 | 13–16 | Our website gets ticked (about us, what we sell). The buyer walks to US as a LEAD. A FEATURES card is crossed out, then WHAT IT IS + HOW MUCH, and a tick. | SAME WITH US · THEY COME AS A LEAD · NO NEED TO SELL FEATURES · THEY'LL SURELY BUY | circle opens from the purchase button |
| 5 Confused | 1:08.5–1:25.8 | 17–20 | The bar returns and the six figures on the 60% turn red and confused. Five question bubbles appear, each on its line. | 60% CONFUSED BUYERS · Do I need it? · Buy it from whom? · Will I use it? · Now or later? · Or something else? | wipe |
| 6 Clarity | 1:25.8–1:43.7 | 21–24 | A tangle grows over the group and US walks in to help. The tangle straightens into an arrow, everyone turns happy, and the small corner bar shows the 60% as SALES. | SO MANY CONFUSIONS · ONLY WITH HELP · THIS IS WHY SALES EXISTS · CLARITY · DECISION | circle opens from the bubbles |

**What I checked:**
- All 6 scenes open fully on a cue and end on one.
- All 24 subtitle lines are loaded from the SRT.
- All 18 preview frames render with no errors.
- One overlap is fixed: a tick mark that sat on the "HOW MUCH" bubble.

**Decisions you might want to change:**
- "Amazon" appears as plain text with no logo, because your script names it and the kit allows that.
- Background music is on (the kit's default).
- Subtitles are off. They're ready to switch on, but the Tanglish lines are long for one line on screen.

Everything is pushed to `new-proj`: the kit in `.claude/skills/gen-stickman-v2/`, the sync step in `tools/srt_sync.py`, and the scene file, flow and built page in `videos/20-20-60-split/`.

Storyboard ready. Review the visual previews and reply APPROVED to generate the animation, or tell me what you'd like to change.

### B.10 · 14:43:17 · viewer audit (start of turn)

I'll watch it as an ordinary viewer first, then make the changes you asked for. Here's my honest audit of the current storyboard.

#### Viewer audit (before changes)

| Scene | Wow | Understanding | What a normal viewer feels |
|---|---|---|---|
| 1 Split | 7 | 9 | Clear and satisfying: people walk in and the bar splits. |
| 2 Never Buy | 5 | 6 | "What are the red arrows?" Plain arrows don't read as "selling". "US" could be misread as United States. |
| 3 Definitely Buy | 6 | 8 | The checklist is clear, but the hero just stands there. It's text-heavy. |
| 4 Lead | 6 | 7 | The walk to the salesperson works. "Who is the black guy?" Nothing marks him as sales. |
| 5 Confused | 7 | 9 | The question bubbles are instantly clear, but the figures are frozen. |
| 6 Clarity | 5 | 6 | The scribble turning into a plain arrow is abstract, and the ending is weak. |
| **Overall** | **6 / 10** | **7.5 / 10** | It explains well but feels like a diagram. The characters don't behave like the people they represent. |

#### Changes I'm making (all from the script)
- **Salesperson:** an ink figure with a **red tie** and a **SALES** label (the script's own word) in place of "US".
- **Never Buy:** **pockets turned out** ("can't pay"), arms crossed, and they **turn their back** when pitched ("won't buy").
- **Definitely Buy:** **phone in hand**, showing a tick (they researched online and arrive decided), with a confident walk.
- **Confused:** they **pace back and forth**, switch between scratching their head and shrugging, and turn left and right.
- **No more plain arrows:**
  - Scene 2: the salesperson's pitch becomes **product bubbles** that bounce off the buyer's raised palm and drop to the floor, turning gray.
  - Scene 6: the tangle becomes a **thread the salesperson pulls straight**. CLARITY sits on the straight thread, and a **tick pops over each head** as they decide.

### B.11 · 14:50:17 · storyboard v3 + plan to 10

Storyboard v3 is published at the same link, with the character changes, accessories, camera moves and overlap audit you asked for: https://claude.ai/artifact/Pq17mESb7YTEVzcn2uwVEj

The scores are not at 10 yet. My honest viewer scores for v3 are about **7.5 / 10 wow** and **8.5 / 10 understanding**, up from 6 and 7.5. The step-by-step plan to reach 10 is in `PLAN-10.md`.

#### Characters and accessories
- **Salesperson:**
  - black figure with a **red tie**, a **briefcase** and a **SALES** label;
  - in scene 6 he grabs the tangle of confusion and pulls it into a straight thread.
- **Never Buy:**
  - **bucket hat or backwards cap**, and **pockets turned inside out** ("can't pay");
  - raises a palm to the pitch, then **turns his back** with arms crossed.
- **Definitely Buy:**
  - **glasses** (he checks every detail) and a **phone with a tick** (already researched);
  - leaves with a **shopping bag** after the purchase.
- **Confused:**
  - mixed **beanies, caps and hair buns**;
  - they **pace on the spot**, turn left and right, and switch between scratching their heads and shrugging.
- **Plain arrows replaced:**
  - The salesperson's pitch is now **product bubbles** that bounce off the raised palm and drop to the floor, turning gray.
  - The final arrow is now the **straightened thread**, with CLARITY on it and a tick over each head.

#### Camera moves added
- A push-in on the pitch (line 6), pulling back out for the verdict.
- Following the walk to the salesperson (line 14).
- A slow pan along the confused crowd as the questions appear (lines 18–20).
- A push-in on the thread pull (line 23), then a pull-back for the ending.

#### Overlap and text check
I wrote `tools/frame_audit.js`, which checks 403 frames, one every 0.25 s. It flags text overlapping text, text over a figure, text too small to read at 1080p, and text running past the edge margin.
- **Fixed:**
  - "60%" was cut off during the first camera push.
  - The numbers in the small corner bar were unreadable (about 14 px).
  - At each scene change, one frame drew both scenes on top of each other.
- **Found by eye and fixed** (the script can't see shapes):
  - the shopping bag covered the hero's face;
  - the ticks sat on the hats;
  - the camera pushed the website window off screen.
- **Left as is:** two labels are tiny for one frame each while they pop in. That's the intended animation.
- **Timing is unchanged:** every scene still opens fully exactly on its line, and the video ends at 103.686 s.

#### Plan to reach 10 / 10 (`PLAN-10.md`)
- **A score of 10** means a first-time viewer, watching muted and without knowing Tamil, understands every frame. It also means:
  - one thing in red to look at per moment;
  - at most 12 words on screen;
  - no still moment longer than 1.5 s;
  - one memorable moment per scene;
  - scene changes that grow out of an object.
- **Phase A, understanding** (changes the storyboard):
  - Groups walk in already acting their nature.
  - The hero acts out each Amazon step on the phone.
  - A real cart gets crossed out for "not just cart".
  - The buyer hands over a LEAD ticket.
  - A long FEATURES scroll gets waved off.
  - Each question bubble gets a small picture.
  - The decided people step onto the bar's 60% at the end.
- **Phase B, wow** (motion, done in the full animation):
  - The bar cracks into 3 blocks.
  - Each scene grows out of the previous scene's object.
  - The Amazon window turns into OUR WEBSITE.
  - The thread is a real tug that snaps straight.
  - The ending returns to the full bar with the 60% labelled SALES.
  - Small secondary motion: tie swing and blinks.
  - Sound effects on every reveal.
- **Phase C, proof:** automatic checks in the build, a scored grid of 52 frames, a 5-question muted viewing test, and fixing only frames under 10.

Reply **APPROVED** to go straight to the full animation and handle Phase B there. Or say **"do Phase A"**, and I'll update the storyboard with the understanding changes and send it back for review.

Storyboard ready. Review the visual previews and reply APPROVED to generate the animation, or tell me what you'd like to change.

### B.12 · 15:07:10 · storyboard v4 (phases A, B, C)

Storyboard v4 is done: your three fixes are in, phases A, B and C are applied, and every automated check passes. It is not at 10 / 10 yet; my honest score is about 8.3 for wow and 9 for understanding (v3 scores are in the table at the start of this turn).

**Storyboard v4 (same link):** https://claude.ai/artifact/Pq17mESb7YTEVzcn2uwVEj. Press play there to see the motion; the storyboard page also has a play button and scrub bar.

#### Your three fixes
1. **Pockets removed.** Line 5's "can't pay" is now an empty wallet that the buyer holds up, opens and turns upside down.
2. **Same height.** Everyone in a scene now shares one scale, so the salesperson is never taller. The worst case was the final scene, where he was about 35% taller.
3. **New ending.** The tangle is now a ball of thread. The salesperson grabs the loose end and pulls, the ball spins and resists twice, then unwinds into a clean straight thread. CLARITY appears on it. The thread then drops and thickens into the 60% part of the bar, the group stands on it with a tick over each head, and the video ends on the full diagram.

#### Phase A: understanding
- Each group walks in acting its nature:
  - Definitely Buy stride in first with phones out.
  - Confused wander past their spot and step back.
  - Never Buy trail in last, slouching.
- Line 4: both characters look around, then shrug with "?".
- Line 10: a cart with the product in it gets crossed out, labelled NOT JUST CART.
- Lines 10–11: the hero nods as each step ticks. Row labels are now one or two words.
- Line 13: the Amazon window turns into OUR WEBSITE, which shows "same as Amazon" without a sentence.
- Line 14: the buyer hands the salesperson a LEAD ticket.
- Line 15: the salesperson unrolls a FEATURES scroll, the buyer waves it off, it's crossed out and rolled back up.
- Lines 18–20: each question bubble has a small picture. Older questions fade so the newest one stands out.

#### Phase B: wow
- The bar cracks into three blocks with a thud.
- The red X lands like a rubber stamp.
- On PURCHASE, the product flies into the hero's hands; the hero holds it up and then it goes in a shopping bag.
- The deal ends in a handshake.
- The questions get pulled into the scene 6 transition.
- Figures blink, and the salesperson trudges back to his briefcase after failing.
- I added the camera moves you asked for:
  - a push-in on the pitch;
  - following the walk to the salesperson;
  - a pan along the questions;
  - a push-in on the pull, then a pull-back for the ending.
- There are now 46 sound effects, each timed to its line.

#### Phase C: checks (all automated, all pass)

| Check | Result |
|---|---|
| Scenes open fully on their line | 6/6; ends at 103.686 s |
| Words on screen (12 max) | 403/403 frames pass. This first failed in 7 stretches (13–20 words); fixed by cutting repeated labels and sublines. |
| Text over text or over figures, text too small, text off the edge | No problems apart from 3 one-frame pop-in animations |
| Frozen moments (1.5 s max) | Longest is now 1.25 s. Three stretches (up to 4 s) were fixed with new actions. |
| Visual review of 52 frames, one every 2 s | Problems fixed: "?" bubble on the subline, scroll covering the salesperson, CLARITY on the subline, bag over the face |

#### Scores now (honest)

| Scene | Wow | Understanding |
|---|---|---|
| 1 Split | 8 | 9 |
| 2 Never Buy | 8 | 9 |
| 3 Definitely Buy | 8.5 | 9 |
| 4 Lead | 8.5 | 9.5 |
| 5 Confused | 8 | 9 |
| 6 Clarity | 9 | 9 |
| **v4 overall** | **8.3** (was 6.8) | **9.1** (was 8.0) |

The muted viewing test passes. From the pictures alone, a viewer can tell:
- what the three groups are;
- why selling to Never Buy fails (no need, empty wallet, turns their back);
- how Definitely Buy decides (checks everything, then buys);
- what Confused Buyers worry about (five questions with pictures);
- why sales exists (it pulls the confusion straight).

**Why it's not 10 yet:**
- I've only judged still frames and the automated checks, not watched it play in real time.
- The wallet and question pictures are small.
- Three scene changes are still a plain circle opening or wipe, rather than growing out of an object.
- The salesperson's tie doesn't swing yet.

These are listed in `PLAN-10.md`.

Everything is pushed to `new-proj`. That includes two new check tools:
- `tools/frame_audit.js`, which checks text overlap, size, margins and word count;
- `tools/still_audit.js`, which checks for frozen moments.

Storyboard ready. Review the visual previews and reply APPROVED to generate the animation, or tell me what you'd like to change.

### B.13 · 15:27:53 · MP4 v1 with the voiceover

I've sent you the final MP4, with your audio added and the ending rebuilt. It's 1:43.7 at 1920×1080, 30 fps, 19.2 MB.

**The ending (lines 21–24)** is now one continuous thread instead of a scribble turning into a line:
- The thread draws on as a coil above the confused group.
- The salesperson walks in, picks up the loose end and leans back to pull.
- The loops come undone from his end, with two small tugs, until the thread is straight. CLARITY appears.
- He lets go. The thread levels out, sinks behind the group and lands under their feet as the red 60% bar, and the gray 20% pieces slide in.
- The group hops when the bar lands, a tick appears over each head, and the video holds on the final diagram.

**Smoothness:** I compared every frame with the one before it (all 3,111 frames at 30 fps) to look for sudden jumps.
- The new ending has none.
- The only jump anywhere was one of the diagonal wipes between scenes. I slowed both wipes from 0.7 s to 1.0 s, and the rerun found no jumps.

**Your audio:**
- With the MP3's padding removed it's 103.687 s, which ends exactly where the SRT ends. Every scene and reveal still lands on its line.
- In the finished MP4 the voice lines up with your original recording to the millisecond.
- Your track already has music under the voice; it never drops below about −24 dB. So I turned the kit's own background music off to avoid two clashing music beds.
- The 46 short sound effects (pops, clicks, whooshes, thuds, chimes) play quietly underneath. I can remove them if you'd rather hear only your track.
- Loudness is −12.9 LUFS, slightly above YouTube's −14 target; YouTube will turn it down automatically.

**Checks still passing:**
- Every scene is fully on screen when its line starts.
- No overlapping text, and at most 12 words on screen at once.
- Nothing stays still for more than 1.5 s.

Everything is pushed to `new-proj` in `videos/20-20-60-split/`: the MP4, `scenes.js`, `FLOW.md` and the built page. The render script is `tools/render_mp4.js`. To re-render after any edit, run:

```bash
node tools/render_mp4.js videos/20-20-60-split/the-20-20-60-split.html <voiceover.mp3> videos/20-20-60-split/the-20-20-60-split.mp4
```

### B.14 · 16:05:14 · review of the pasted skill list

Of the eight skills I could read, only two would clearly improve our flow; most of the rest repeat what the gen-stickman-v2 kit already does. I read each skill's instructions from the registry without installing anything. Separately, your list exposed a real font problem in our render.

I can't judge the custom `gen-stickman`: it isn't in this container (only `find-skills` from your list is). If you add it to the repo, I'll compare it with gen-stickman-v2.

#### Verdict per skill

| Skill | Would it help? | Why |
|---|---|---|
| `animation-principles` (iart-ai) | **Yes** | Gives concrete numbers (durations, easing curves, stagger, follow-through) and a way to diagnose motion that feels stiff or cheap. That's exactly what remains from the 10/10 plan: tie swing, anticipation before gestures, the wipe timing. The kit's motion guide only names principles; this gives values to check our scenes against. |
| `critique-composition` (owl-listener) | **Yes** | A review checklist for balance, whitespace, rhythm and grouping. Our frame audit only catches overlaps and word counts. This covers what it can't, such as the top-heavy frames in scene 3 and the empty left half while the hero walks in. |
| `video-motion-graphics` (dylantarre) | Optional | The 12 animation principles written for After Effects. It mostly repeats `animation-principles` and the kit's motion guide. |
| `visual-hierarchy` | Small | "One focal point" and the squint test are already enforced by the kit's one-red-focus rule. Its size-step rule (at least 1.5×) is the only new check, and our headline-to-subline ratio (84 vs 40 px) already passes. |
| `kinetic-typography` | No | The engine already rises headlines word by word behind a mask. This skill outputs CSS/GSAP/Remotion code, which doesn't fit a canvas engine. |
| `layout-grid` | No | Responsive grids for web pages. A 1920×1080 video uses the kit's fixed layout grid. |
| `visual-design-foundations` | No | Design tokens and type scales for UI. Our palette and type sizes are already fixed by the kit. |
| `color-expert` | No | The four colours are locked, so there's nothing for it to decide. |

#### The font problem

Your list mentions bundling Poppins and DM Sans. That matters here:
- The kit asks for **Arial Black / Segoe UI**, which this container doesn't have, so your MP4 was rendered with **Inter** as a stand-in.
- On a Windows PC, the same page shows Arial Black. The preview and the MP4 therefore don't use the same typeface, and every machine that renders it may produce a slightly different video.
- **Fix:** embed one open-licence font file in the page, so every render looks identical.
- **Trade-off:** the kit's local-assets rule only mentions system fonts, so this would be a small, deliberate exception: a font file, not generated art.

#### Recommendation
1. Install `animation-principles` and `critique-composition` into `new-proj`.
2. Use them for one review pass of the current video:
   - a motion pass on the timings and easing in `scenes.js`;
   - a composition pass on the 52-frame grid.
3. Fix only what they flag, re-run our four checks (timing, text, stillness, smoothness), and re-render the MP4.
4. Separately, decide on the font: bundle one (Poppins or Inter, for example), or keep the system fonts.

Should I go ahead with 1–3? And which font option do you want?

### B.15 · 16:14:23 · MP4 v2, score comparison, token cost

I've sent you the updated MP4 and a before/after image. Using the two new skills raised my scores modestly, from 8.33 to about 8.6 for wow and from 9.17 to about 9.25 for understanding. The changes are refinements you'll notice mostly while it plays, not a different video. Building everything so far cost about **$19.15** in API-equivalent token cost (measured, not estimated).

The new video is 1:43.7 at 1920×1080, 30 fps, with your voiceover and the sound effects. All the checks still pass: scenes start on their lines, no text overlaps, nothing stays still for more than 1.5 s, and no frame-to-frame jumps across all 3,111 frames. The previous render is kept as `the-20-20-60-split_before-skills.mp4`.

#### What the two skills changed

**`critique-composition`:**
- **Scene 4 (58–68 s):** once the website window fades, the characters were crowded on the right with the left 60% of the frame empty. The camera now moves so the salesperson and buyer sit near the centre.
- **All scenes:** headlines and sublines now sit at the same height in every scene; before, they shifted between scenes.

**`animation-principles`:**
- **Exits:** headlines and sublines now ease out over 0.4 s instead of a straight linear fade. My first try was too abrupt (the smoothness check caught it), so I softened it.
- **Focus in the crowd:** in scenes 5 and 6, only the person whose question is being spoken paces fully; the others drift gently. Before, all six moved at once, which was noise with no focal point.
- **Anticipation:** a small dip before the purchase cheer, and a lean-in before the salesperson pulls the thread back.
- **Follow-through and arcs:** the salesperson's tie now sways after he moves, and the LEAD ticket is handed over in an arc.

#### Scores: before vs after the new skills

| Scene | Wow before → after | Understanding before → after |
|---|---|---|
| 1 Split | 8 → 8 | 9 → 9 |
| 2 Never Buy | 8 → 8.2 | 9 → 9 |
| 3 Definitely Buy | 8.5 → 8.7 | 9 → 9 |
| 4 Lead | 8.5 → 9 | 9.5 → 9.5 |
| 5 Confused | 8 → 8.5 | 9 → 9.5 |
| 6 Clarity | 9 → 9.2 | 9.5 → 9.5 |
| **Overall** | **8.33 → 8.6** | **9.17 → 9.25** |

#### Token cost, script to final video

These figures come from the token counts recorded for this session's 136 model calls, priced at [model name removed] API rates:
- $4 per million input tokens
- $20 per million output tokens
- $0.20 per million cache-read tokens
- $8 per million cache-write tokens

On your subscription this counts toward plan usage rather than being billed this way.

| Phase | Calls | Cost |
|---|---:|---:|
| 1. Setup: install find-skills, create repo | 13 | $0.57 |
| 2. Find skills for the script | 8 | $0.43 |
| 3. Ideation: 5 styles, plans, audit, review page | 17 | $2.69 |
| 4. Study the gen-stickman-v2 kit | 9 | $0.84 |
| 5. Storyboard v1 on the SRT timing | 14 | $2.17 |
| 6. Viewer audit, characters, plan, overlap audit, accessories | 17 | $2.60 |
| 7. Fixes + Phases A, B, C (storyboard v4) | 17 | $3.57 |
| 8. Voiceover, smooth ending, first MP4 | 25 | $3.47 |
| 9. Review your skill list | 4 | $0.57 |
| 10. New skills + updated MP4 + this report | 12 | $2.25 |
| **Total** | **136** | **$19.15** |

- **Script-to-video work** (phases 3, 5, 6, 7, 8 and 10) is about **$16.75**. Setup and research are about $2.40.
- **By token type:**
  - re-reading the cached conversation: $9.42 (49%);
  - writing output: $5.42 (28%);
  - writing to the cache: $4.32 (23%).
- **Why later phases cost more:** each call re-reads the whole conversation, which keeps growing.
- **Rendering and the checks** run locally and cost no tokens.
- **Not quite final:** phase 10 includes calls only up to this report. The full breakdown is in `COSTS.md`.

Everything is pushed to `new-proj`: the two skills, `scenes.js`, both MP4s, the before/after image and `COSTS.md`.

One decision from earlier is still open: fonts. Your MP4 was rendered with Inter as a stand-in for Arial Black. If you want the preview and the MP4 to look identical on any machine, I can bundle one font file into the page (Inter or Poppins, for example).

### B.16 · 16:23:04 · plan for the master flow (start of turn)

This is a big request, so here's my plan before starting:
1. **Video fixes.**
   - In the last frame, keep every figure inside the 60% box.
   - Reveal each kind of buyer only when its words are spoken.
   - At 1:04, change the salesperson's bubbles to "WHAT WE HAVE" and "THIS IS THE PRICE".
2. **Final MP4**, re-rendered and checked.
3. **Storyboard approval page.** Each board gets its own Approve / Needs-changes choice and comment box. Comments must be saved somewhere I can read them back. That needs a page capability, so I'm loading the guide for that first.
4. **Compiled skill.** One installable package with the master flow, from script to storyboard approval to final MP4. It will include the engine, the character kit, all the check tools and the render tool. I'll build this video with the packaged skill itself to prove it works.

### B.17 · 16:33:17 · final MP4 + master skill + approval page

I've sent you the final MP4 and the skill package. The three video fixes are done, the master-flow skill is built, and a storyboard approval page with a comment box on each board is published.

#### 1. Final video (1:43.7, 1920×1080, 30 fps, your voiceover)
- **Each kind of buyer appears only when its words are spoken.** Everyone walks in looking the same and neutral. A group's colour, accessories, label and headline appear on its spoken name: "Never Buy" at about 8.7 s, "Definitely Buy" at about 28.6 s, "60 percentage" at about 69.3 s and "Confused Buyers" at about 72.4 s. Headlines build word by word on the same times.
  - The SRT has no word timings, so I estimate each word's time from its position within the line. That's accurate to within a fraction of a second, but not exact.
- **At 1:04** the salesperson now says "WHAT WE HAVE" and "THIS IS THE PRICE".
- **In the final frame**, all six stand inside the 60% box with arms up.
- **Checks:** all pass, including timing, overlap, readability and smoothness across all 3,111 frames. The voice is in sync (0 ms offset).
- **Scores:**

| | Wow | Understanding |
|---|---|---|
| Before this round | 8.6 | 9.25 |
| Now | about 8.6 | about 9.4 |

  Understanding rose because no group is shown before it's named.

#### 2. Storyboard approval page
https://claude.ai/artifact/KNnpmKpwLK6srd4udMWuHa

- Each of the 18 boards shows its spoken line and has **Approve**, **Needs changes** and **its own comment box**.
- A bar at the top counts approved / needs changes / to review, and has an "Approve all unreviewed" button.
- Decisions save to the page, and I can read them back. I tested this with one test document, then deleted it.
- The page is private: only you can open it until you share it from its Share menu.

#### 3. The compiled skill: `stickman-srt-video`
It's installed in `new-proj/.claude/skills/` and also packaged as `dist/stickman-srt-video.skill` to upload in claude.ai (Settings → Capabilities → Skills). It packages the whole master flow:

| Stage | What happens |
|---|---|
| 0 Intake | Script, SRT and voiceover. Checks the voice length matches the SRT, and detects a music bed. |
| 1 Understand | Each line becomes: excerpt → meaning → on-screen words, each traced to its line. |
| 2 Design | Spine bar, characters whose look and actions match each group, props, transitions. |
| 3 Storyboard | Scene code built on the SRT clock, then the checks. |
| **4 Approval (stop)** | The per-board approval page above. I read your comments and revise only the flagged boards. |
| 5 Polish | Understanding and wow passes using the scoring rubric, plus motion and composition passes. |
| 6 Checks | Timing, text overlap/size/margins, word count, stillness, smoothness, visual review. |
| 7 Render | Voiceover as master audio, MP4 render, sync check. |
| **8 Deliver (stop)** | MP4, before/after scores, cost report. |

The package contains:
- the gen-stickman-v2 engine;
- a reusable kit: characters, accessories, props, the bar, word-timed text, and the thread ending;
- the template your next script starts from;
- all check and render tools;
- a lessons file listing every problem we fixed;
- this video as a worked example.

I tested it two ways:
- Building this video through the skill, both in the repo and from the unpacked package, gives **pixel-identical frames**.
- The blank template builds a working approval page.

**To make a new video:** give me the script, its SRT and the voiceover, and say "use stickman-srt-video". I'll stop at the approval page for your per-board comments before animating.

Total cost of the session so far is **$23.62** in API-equivalent tokens; `cost_report.py` in the skill reproduces this for any session. Everything is pushed to `new-proj`.

### B.18 · 18:04:23 · plan for the scorecard (start of turn)

I'll make the score a required output of the skill, not something I add by hand. Every delivery will include a scorecard with a per-scene wow/understanding table, overall averages, the change since the previous version, and a reason for every score under 10. I'll also add a script that builds the scorecard and keeps a history, so later versions are compared automatically. I can see you've already uploaded the skill, so I'll repackage it for you to re-upload.

### B.19 · 18:05:25 · scorecard added to the skill

The skill now gives a wow / understanding score after every video, including re-renders, and I've sent you the updated package. **To use the update, re-upload it** in Settings → Capabilities → Skills, removing the old `stickman-srt-video` first. The copy installed in your account is still the previous version.

**What's in the skill now:**
- **A new rule, "Always score":** every delivery must include the scorecard. The final delivery stage doesn't count as passed until the scores are written and shown in my reply.
- **A new script, `scripts/scorecard.py`:**
  1. `init` creates a form with one row per scene, read from the video's scene code.
  2. I fill in wow and understanding (0–10) per scene from the frame sheets, plus the five-question muted viewing test.
  3. `write` refuses to finish if any scene is unscored or any score under 10 has no reason. Then it writes `SCORES.md` and adds the version to `SCORES.json`.
- **The scorecard shows:**
  - each scene's wow and understanding, with the change since the previous version;
  - the overall averages;
  - the reason for each score under 10;
  - the muted test results;
  - the version history.

**This video's scorecard** (saved in `videos/20-20-60-split/SCORES.md`, and included in the skill as the example):

| Scene | Wow | Understanding | Why not 10 |
|---|---:|---:|---|
| 1 The 20-20-60 Split | 8 | 9.5 (+0.5) | No gag in the opening; "explain with a diagram" is only a gray subline |
| 2 Never Buy | 8.2 | 9 | Wallet and pitch-bubble icons are small at full frame |
| 3 Definitely Buy | 8.7 | 9.2 (+0.2) | Six checklist rows are a lot to read in 9 s; the window is static |
| 4 They Come To Us As A Lead | 9 | 9.5 | Two scene changes are still a plain circle opening; the scroll gag is quick |
| 5 Confused Buyers | 8.5 | 9.7 (+0.2) | Question pictures are small; 17 s scene with one camera move |
| 6 Why Sales Exists | 9.3 (+0.1) | 9.5 | The thread knot is tidy rather than messy; the final hold is only 1.2 s |
| **Overall** | **8.62** | **9.4** (+0.2) | |

All 5 muted-test questions can be answered from the frames alone.

| Version | Wow | Understanding |
|---|---:|---:|
| Storyboard v3 | 6.83 | 8.0 |
| Storyboard v4 (phases A–C) | 8.33 | 9.08 |
| MP4 v1 (voiceover, new ending) | 8.33 | 9.17 |
| MP4 v2 (motion + composition skills) | 8.6 | 9.25 |
| MP4 v3 final (word-timed reveals) | 8.62 | 9.4 |

Everything is pushed to `new-proj`.

### B.20 · 18:07:38 · plan for step-by-step (start of turn)

I'll do both. The skill will get a step-by-step section that makes Claude run it one stage at a time: announce the stage, do it, show its checks, then move on, never skipping a stop. I'll also add `GUIDE.md`, a plain step-by-step guide for you on using it. Then I'll repackage it.

### B.21 · 18:08:52 · v1.2.0 step-by-step + guide

I've updated the master skill to version 1.2.0, and it now runs step by step. I can't change the copy in your claude.ai account myself, so you need to re-upload it: Settings → Capabilities → Skills, remove the old `stickman-srt-video`, then upload the `.skill` file I just sent. The repo copy in `new-proj` is already updated.

#### How the skill now runs
- **One stage at a time.** Each stage opens with one line, `Stage N/8 · name: what I'm doing`, and ends with a short report:
  ```
  Stage N/8 · <name>: done
  Made: <files/links>
  Checks: <check> PASS/FAIL (numbers)
  Next: Stage N+1 · <name>
  ```
- **It never skips a stop or a failed check.** If a check fails, Claude fixes it and re-runs it before moving on.
- **It stops for you only twice:**
  - at the storyboard approval, with the link and what to do;
  - at delivery, with the MP4, scorecard, check results and cost.
- **Change requests go to the right stage.** A change to a finished scene is redone from the polish stage and re-scored. A storyboard-level change goes back to the approval page.
- **Each video keeps a `STATUS.md`,** so a new chat can say "continue the … video" and pick up at the right stage.

#### How you use it (`GUIDE.md`, in the skill and sent separately)
1. **Install or update:** upload the `.skill` file in Settings → Capabilities → Skills.
2. **Prepare three files:**
   - the script (any language);
   - the SRT, made from the same voiceover so its timing matches;
   - the voiceover (MP3 or WAV).
3. **Start:** upload the files and send this message:
   ```
   Use stickman-srt-video for a new video.
   Title: <short title>
   Script: attached     SRT: attached     Voiceover: attached
   - Storyboard approval: on
   - Visual ideation: off
   - Format: 16:9, 1920 x 1080, 30 fps
   - Subtitles in the video: off
   - Background music: auto      - Sound effects: on
   ```
4. **Watch stages 0–3:** intake, understanding the script, design, then the storyboard. Nothing for you to do.
5. **Approve the storyboard:**
   - Open the link and, on each board, press Approve, or Needs changes plus a comment.
   - Reply "reviewed" or "APPROVED".
   - Claude changes only the boards you flagged and returns them at the same link.
6. **Wait for the final video:** polish, checks and render take about 2–3 minutes of rendering for a 100-second video.
7. **Receive:** the MP4, the wow/understanding scorecard (per scene, overall, change since the last version, why anything is below 10, and the muted test), what the checks found, and the token cost.
8. **Ask for changes** by scene or time (for example "at 1:04 …"). You get a new render and a new scorecard showing what changed.

Everything is pushed to `new-proj`.
