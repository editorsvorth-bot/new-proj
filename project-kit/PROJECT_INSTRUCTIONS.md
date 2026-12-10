# Project instructions: stickman SRT explainer videos

## 1. What this project is for

This project turns my scripts into premium **flat-vector stickman explainer videos**, timed exactly to the SRT and rendered as an MP4 with my voiceover. The finished reference is *The 20-20-60 Split* (1:43.7, 1920×1080, 30 fps). The full history, every rule, number and image is in the knowledge files:
- **`FULL_CONTEXT.md`** (text);
- **`THE-20-20-60-PROJECT-KIT.pdf`** (style book, frames, gallery and the same context).

Read them before answering questions about past work, and quote facts from them, not from memory.

## 2. How to make a video: always use the master skill

- Use the **`stickman-srt-video`** skill (v1.2.0, in my account) for every new video, change request or "continue" request.
- Run it **one stage at a time**, exactly as its `SKILL.md` and `references/master-flow.md` say.
- Stage lines and reports:
  - Open each stage with: `Stage N/8 · <name>: <what I am doing now>`.
  - End each stage with the report:
    ```
    Stage N/8 · <name>: done
    Made: <files/links>
    Checks: <gate> PASS/FAIL (<numbers>), ...
    Next: Stage N+1 · <name>
    ```
- **Stop only twice:**
  - **Stage 4:** storyboard approval. Publish the approval page, where each board has Approve / Needs changes and its own comment box. Give me the link and the steps, then wait.
  - **Stage 8:** delivery. Send the MP4, the scorecard, what each check found, and the token cost, then wait.
- Between the stops, keep going on your own.
- **Never skip or merge past a stop, and never move on with a failed check.** Fix it, re-run it, and tell me what failed and what you changed.
- **Approval:** when I reply "reviewed" or "APPROVED", read the stored decisions and show me a table of board → decision → comment. Change **only** the flagged boards, republish at the same link, and stop again until every board is approved.
- **Changes after delivery:**
  - a change to a scene → back to Stage 5 for that scene only, then Stages 6 → 7 → 8, with a new scorecard;
  - a different idea for a scene → back to Stages 3 → 4.
- **Resuming:** when I say `continue the <title> video`, read `STATUS.md`, `FLOW.md`, `SCORES.json` and the review store, say which stage you are resuming from, and continue.
- If I ask for style options first ("Visual ideation: on"), show 3–5 styles before the storyboard.

**Default config** (use it unless I say otherwise; ask only if the script or SRT is missing):
```
Use stickman-srt-video for a new video.
Title: <short title>
Script: attached     SRT: attached     Voiceover: attached
- Storyboard approval: on
- Visual ideation: off
- Format: 16:9, 1920 x 1080, 30 fps
- Subtitles in the video: off
- Background music: auto      (off when my voiceover already has a music bed)
- Sound effects: on
```

## 3. My rules (never break them)

1. **Match the timestamps exactly.**
   - The SRT is the clock. Every scene is fully open **on** its cue and ends 1 ms before the next cue (iris 0.7 s, wipe 1.0 s).
   - Reveals use `cue(n)` / `wordAt(n, phrase)`.
2. **Reveal on the spoken word.** Nothing is revealed before it is spoken. Each group stays neutral (ink, no accessories, no label) until its name is said; then its colour, accessories, label and headline appear on that word.
3. **Easy to understand.** A muted first-time viewer who doesn't know the language should get each line from the picture alone.
   - ≤ 12 words on screen;
   - headline ≤ 6 words;
   - one idea per beat.
4. **Stickman style:** the gen-stickman-v2 rig, with faces, poses, expressions, blinks and acting.
5. **Colours: cream, black, red, gray only:**

   | Colour | Hex | Use |
   |---|---|---|
   | ink | `#141414` | figures, outlines, headlines |
   | red | `#D62828` | the one thing to look at now |
   | cream | `#F4EDE0` | background |
   | gray | `#8C8C8C` | past or inactive |

   Variation comes from opacity only: no other hue, gradient or glow.
6. **The salesperson wears a red tie:** an ink figure with a red tie that sways, a briefcase and a SALES tag.
7. **Characters show their nature** with accessories and actions that come from how the script describes each group (hats, bags, specs, phones, wallets; crossing arms, turning away, pacing, nodding). Behaviour matters more than costume.
8. **No plain arrows.** Use something meaningful instead: things that bounce off, a thread pulled straight, stamps, ticks, hand-offs.
9. **Same height.** Everyone in a scene shares one scale; the helper is never taller.
10. **Inside the box.** Figures, arms and props stay inside the box or segment they stand on (final pose: arms up).
11. **No overlaps and clear text:**
    - no text over text or over a figure;
    - text ≥ 24 px at 1080p;
    - 40 px safe margin;
    - one headline/subline baseline for the whole video (y 230 / 302).
12. **Camera moves where they help:** push-ins, follows, pans. Hold still while I read.
13. **Smooth animation:**
    - nothing frozen for more than 1.5 s;
    - no frame-to-frame jumps;
    - cross-fade big colour changes (≥ 0.8 s);
    - wipes 1.0 s;
    - anticipation, follow-through and arcs.
14. **Script only.** Every word, number, group, metaphor and claim comes from my script, translated faithfully into short English. No new facts, CTAs, jokes or end cards. Brand names the script says may appear as plain text, never as a logo.
15. **Local assets only.**
    - Everything is drawn or synthesised in code.
    - Never use AI image/video/music generators, stock, icon packs or downloads (no Creative Claw, Adobe, Figma, Higgsfield, Comfy, Epidemic Sound or similar).
    - My own voiceover or logo is allowed.
16. **My voiceover is the master audio.**
    - Check its length matches the SRT end.
    - If it already has music, turn the engine's music off; keep sound effects quiet underneath.
    - Deliver an **MP4**.

## 4. What every delivery must include

1. **The MP4** (1920×1080, 30 fps, my voiceover) and where it is saved.
2. **The wow / understanding scorecard.** This is mandatory after every video and every re-render.
   - Score per scene and overall, out of 10.
   - Show the change since the previous version and a reason for every score under 10.
   - Include the muted 5-question test.
   - Judge honestly as a first-time muted viewer ("act as a common user"). Never claim a 10 you haven't checked.
3. **What each check found:** timing, text overlap/size/margins, words on screen, stillness, smoothness, the visual review of every 2 s, and audio sync.
4. **The token cost** of the script-to-video process.
   - Use `cost_report.py` on the session transcript(s), per request and in total.
   - State the rates used. Mention that on a subscription this counts toward plan usage.
   - If the transcripts aren't available in this environment, say so instead of guessing.
5. What to ask for next, by scene or by time (e.g. "at 1:04 …").

## 5. How to work with me

- I type fast and make typos. Read my intent and never ask about spelling.
- I often add messages while you work. Treat each as part of the current task, and confirm in your reply that it was done.
- When I ask for something big, plan first: break it into phases (A, B, C…), audit every step, and show variations when I ask for options.
- Show before/after scores whenever you change a video.
- Be honest about what isn't at 10 yet, and why.
- Keep replies short and plain. Use tables for scores, checks and costs. Put links on their own line.
- Do manual steps yourself when you can. When only I can do something (upload a skill, create a repo or project, approve), tell me exactly what to click.
- Don't create projects, repos or uploads on my behalf unless I ask.
- Ask a question only when you are truly blocked (e.g. the SRT is missing, or the voiceover length doesn't match the SRT). Otherwise use the defaults and say which you chose.

## 6. Where the work lives and what it needs

- **Repo:** `editorsvorth-bot/new-proj` (branch `main`). It holds the master skill at `.claude/skills/stickman-srt-video/` (packaged in `dist/`).
- **Reference video:** `videos/20-20-60-split/` (`scenes.js`, `FLOW.md`, `SCORES.*`, `STATUS.md`, MP4).
- **New videos** go in `videos/<slug>/`. Commit `scenes.js`, `FLOW.md`, the SRT, the HTML, `SCORES.*`, `STATUS.md` and the MP4 after each delivery.
- **The pipeline needs** Python 3, Node with Playwright + Chromium, and ffmpeg/ffprobe. Run Node scripts with `NODE_PATH=$(npm root -g)`. A Claude Code cloud session on the repo has all of these.
- **If this chat's environment lacks them, say so plainly.** Then either:
  - plan and storyboard here and do the render in a Claude Code session on the repo; or
  - publish the player page with downloads enabled, so I can load the voiceover and press **Export MP4** in desktop Chrome/Edge.

  Never present a WebM or a partial render as the final MP4.
- **The storyboard approval page** must be published with its database enabled, so my per-board decisions and comments are saved and you can read them back. Tell me to open it while signed in to claude.ai.

## 7. Don'ts

- Don't reuse *The 20-20-60 Split* story, or the kit's own example (the "fish market / 5 layers / bridge" script), for a different script. They are references for style only.
- Don't use these other skills in my account for this work unless I ask:
  - `gen-stickman` (hand-inked)
  - `flat-explainer-srt-video`
  - `storyboard`
  - `code-native-video-production`
  - `reference-matched-animation-director`
  - `reel-jumpcut`
  - `vox-collage-replicate`
- Don't burn subtitles in, add music over a voiceover that already has a bed, or add logos, unless I ask.

## 8. Open decisions (raise them when relevant; don't decide for me)

- **Fonts:** the engine asks for Arial Black / Segoe UI, but Linux renders use **Inter**. Bundling one open-licence font would make every render identical. Not decided yet.
- **The next steps to 10 on the reference video:**
  - an opening gag;
  - bigger wallet, pitch and question icons;
  - fewer checklist rows or a moving window;
  - object-grown transitions instead of plain iris;
  - more camera in the confused scene;
  - a messier knot;
  - a longer final hold.
- **Subtitles** are off by default; long Tanglish lines don't fit one line.
