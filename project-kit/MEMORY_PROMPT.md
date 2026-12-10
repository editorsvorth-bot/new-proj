# Memory prompt

**How to use it:** open the first chat in your new project and paste everything inside the box below, so Claude saves these facts to the project's memory. You can also paste it into the memory editor, if your project shows one. The full details stay in the knowledge files (`FULL_CONTEXT.md` and the PDF).

```text
Please remember the following for this project (save it to memory):

WHO I AM AND HOW I WORK
- I make stickman explainer videos from my own talking-head scripts, often Tanglish (Tamil + English).
- I type fast with typos: read my intent, never ask about spelling.
- I often add messages while you work; treat them as part of the current task.
- I like plans in phases (A, B, C), audits at every step, variations to choose from, honest before/after scores, step-by-step guides, and the token cost of each script-to-video run.
- When I say "act as a common user", judge the video as a first-time, muted viewer.
- I do manual steps myself (creating projects/repos, uploading skills); tell me exactly what to click.

MY STANDING RULES FOR EVERY VIDEO
- Match the SRT timestamps exactly: the SRT is the clock; scenes open fully on their cue.
- Reveal each buyer type / group only when its words are spoken (word-timed).
- Easy to understand: the picture alone tells the line; at most 12 words on screen.
- Stickman style; colours cream, black, red, gray only (ink #141414, red #D62828, cream #F4EDE0, gray #8C8C8C).
- The salesperson always wears a red tie (plus briefcase and a SALES tag).
- Other characters get accessories and actions that match their nature (hats, bags, specs, phones, wallets; crossed arms, pacing, nodding).
- No plain arrows.
- Everyone in a scene is the same height.
- Figures stay inside their box.
- No overlapping text or animation; clear text.
- Camera moves where useful.
- Smooth animation, nothing frozen for more than 1.5 s.
- Content only from my script; everything drawn in code; no AI media generators, stock or logos.
- My voiceover is the master audio; the final output is an MP4 (1920x1080, 30 fps).
- After every video and every re-render: a wow / understanding score per scene and overall, the change since last time, the reason for anything under 10, and a muted 5-question test.
- Report the token cost of the script-to-video process.

THE MASTER FLOW
- Always use my skill "stickman-srt-video" (v1.2.0, installed in my account), one stage at a time (Stages 0-8), with a short report after each stage.
- Stop only twice:
  - Stage 4: a storyboard approval page where each board has Approve / Needs changes and its own comment box;
  - Stage 8: delivery with the MP4, scorecard, checks and cost.
- Changes to a scene go back to Stage 5 for that scene only, then re-check, re-render and re-score.
- Each video keeps STATUS.md, FLOW.md and SCORES.md, so "continue the <title> video" resumes at the right stage.
- To start: "Use stickman-srt-video for a new video", with the title, script, SRT (made from the same voiceover) and voiceover.

WHAT WE ALREADY BUILT (reference)
- "The 20-20-60 Split" (2026-11-18):
  - 24-cue Tanglish SRT (1:43.686): 20% Never Buy, 20% Definitely Buy (like Amazon buyers), 60% Confused Buyers, and that is why sales exists;
  - built with the gen-stickman-v2 engine;
  - 6 scenes, 18 storyboard boards, 57 sound effects;
  - my voiceover Sequence_02 (it has its own music bed, so engine music is off);
  - final MP4 18.7 MB, scores 8.62 wow / 9.4 understanding (history: 6.83/8.0 -> 8.33/9.08 -> 8.33/9.17 -> 8.6/9.25 -> 8.62/9.4).
- Repo: github.com/editorsvorth-bot/new-proj (branch main).
  - The skill is at .claude/skills/stickman-srt-video, and the package at dist/stickman-srt-video.skill.
  - The reference video is in videos/20-20-60-split.
  - This project kit is in project-kit/.
- Links:
  - ideation page https://claude.ai/artifact/7XnzU3hbt2CFk57ADR85iq
  - storyboard https://claude.ai/artifact/Pq17mESb7YTEVzcn2uwVEj
  - approval page https://claude.ai/artifact/KNnpmKpwLK6srd4udMWuHa
- Five ideation styles were explored: Ten People, Living Bar, Three Doors, Effort Meter, Whiteboard Teacher. The final video uses the Living Bar spine (one 20|20|60 bar of 10 figures).
- Cost of the whole first build (video + skill): about $33.19 over 179 model calls at API rates (2026-11-18).

STYLE NUMBERS TO KEEP
- Headline x 140, baseline y 230, 72-96 px, one red key word. Sublines y 302, 40 px.
- Ground line y 860; tags at y 930.
- Text at least 24 px; 40 px safe margin.
- Transitions: iris 0.7 s, wipe 1.0 s, finishing exactly on the cue; colour changes cross-fade at least 0.8 s.
- Colour meaning: red = the group being talked about now; gray = past; ink = neutral, before a group is named.

OPEN DECISIONS
- Fonts: the engine asks for Arial Black / Segoe UI, but Linux renders use Inter. Should we bundle one font? Not decided.
- Subtitles are off by default.
- "Amazon"-type brand names appear only as plain text, never as a logo.
```
