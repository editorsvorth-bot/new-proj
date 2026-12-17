# Why For Qualification: flow (Stage 1)

Source: Module 7 SRT cues 7-8 ("Adha full-a pesi 40 minutes..." / "...framework peru dhaan PACT"), re-timed to this 16.176 s
voiceover by its audio pauses (3.8, 6.9, 9.1, 12.1 s). The user chose this draft SRT (no exact SRT exists for this cut).
Context from Module 7 cue 6: the prospect doesn't know whether they need it.

| Cue | Time | Excerpt | Meaning | On-screen words (source) |
|---|---|---|---|---|
| 1 | 0.00-3.85 | Adha full-a pesi 40 minutes-ukku apparam kandupudichu, | Only after talking for a full 40 minutes do we find out (they don't need it). | TALK 40 MINUTES (pesi, 40 minutes) · ONLY THEN YOU FIND OUT (apparam kandupudichu) |
| 2 | 3.85-6.92 | namma energy and time-a waste pannaama, | ...that wastes our energy and time; we don't want that. | DON'T WASTE (waste pannaama) · ENERGY (energy) · TIME (time) |
| 3 | 6.92-9.15 | munnaadiye kandupudikkiradhukkaaga dhaan | So we find it out early, up front... | FIND OUT EARLY (kandupudikka, munnaadiye) |
| 4 | 9.15-12.15 | qualification-nu oru stage irukku. | ...there is a stage called qualification. | QUALIFICATION STAGE (qualification, stage) |
| 5 | 12.15-16.176 | And adhukku namma use panra framework peru dhaan PACT. | The framework we use for it is called PACT. | OUR FRAMEWORK (namma use panra framework) · P A C T (PACT) |

## Design (Stage 2)
- **Spine:** the call-time track along the bottom (y 1000) with a small clock riding it. Scene 1: it runs the full 40 minutes,
  then goes gray (time wasted). Scene 2: the clock stops early at the gate. Scene 3: the gate becomes the framework.
- **Cast (one scale s .9):** SALES = ink figure, red tie that sways, briefcase, SALES tag. Prospect = neutral ink, cap; when
  we "find out" they cross their arms and turn away. Scene 2 queue: two prospects (cap, beanie), neutral until the stage is named.
- **Props:** clock on the track (time), battery over the salesman (energy) that drains red to gray, a gate on the ground
  (the qualification stage) that stamps X / tick, the gate's frame split into 4 slots (framework) that receive P, A, C, T tiles.
- **Red = now:** the clock and track (cue 1), WASTE + battery (cue 2), EARLY + stopped clock (cue 3), the gate (cue 4), PACT (cue 5).
- **Transitions:** wipe 1.0 s into scene 2 (cause -> fix), iris 0.7 s out of the gate into scene 3 (the framework grows out of it).
- **No arrows:** the clock rides the track; prospects are stamped at the gate; tiles drop into slots.

## v2 design (2026-12-17, after "not relatable"; user chose Phone call)
- Scene 1: SALES and prospect on a phone call (split by a dashed line), wall clock runs to 40 min; prospect shakes head, hangs up (X);
  SALES slumps, phone battery drains (ENERGY), clock's 40 min turns gray (TIME).
- Scene 2: new call, clock stops at ~5 min; a checklist appears big then settles by SALES; on "qualification" its clip turns red;
  first prospect fails fast (X, hangs up), next passes (tick).
- Scene 3: iris out of the checklist; checklist fills the frame, red outline on "framework", P A C T stamp into the boxes; 1 s silent hold.
- Common animation rules taken from the flat-explainer skill: one focus per beat, dim finished parts, appear big then settle, clear final state.

## v3 (2026-12-17): the clip is Module 7 cues 13-16, not 7-8 (found from the user's board comments)
SRT redrafted: 0-5.1 cue 13 (energy, time, motivation) / 5.1-9.15 cue 14 (thappaana leads, "no", motivation adi vaangum) /
9.15-14.1 cue 15 (frustrate, can't perform with nalla leads) / 14.1-16.176 cue 16 (rejection there too). Last two are a guess by length.
User's design (boards 1-2 comments): figures jump up from below and land on the line; small zoom out from the start; no clock;
a wall between SALES and prospect; prospect walks about on the phone; phones on "when we are doing"; fixed title WHY PACT (user's
own wording); E T M volume columns on "sales", E/T blink on "energy and time", M appears on "adhe alavukku motivation";
2-3 red prospects walk in on "thappaana leads"; M drains on "motivation adi vaangum". 0:09-0:16 is my draft in the same style.

## v4 (2026-12-17): exact word times + round 2
- Word times now come from the forced aligner on the user's Mac (Desktop/AUDIO/WHY FOR QUALIFICATION/words.json, 46 words, copied to words.txt).
  The clip is Module 7 cues 13-15 only (ends "...perform panna mudiyaama pogum"); the "rejection" line is NOT in the clip (removed).
- SRT: 0-6.76 / 6.76-11.76 / 11.76-16.176. Visuals start ~0.45 s early so they are on screen on the word.
- Round 1 comments (boards 1, 2): jump-in, zoom out, wall, walking prospect, phones on "when we are doing", WHY PACT title, E/T/M columns,
  red wrong leads on "thappaana leads", M drains on "motivation ... adi vaangum". Round 2 (board 4): throw the phone down on "frustrate".
- Old comments deleted from the review store after fixing (user's rule).

## v5 (round 3, board 2 comment)
- Two red wrong leads (was three) + a third newcomer in black (specs) who walks in with them and stays.
- NO one by one: first prospect 8.46 s, red 1 8.71 s, red 2 8.96 s; they leave one by one from 9.51 / 10.06 / 10.61 s.
- Phone thrown on "frustrate" (11.98 s) now breaks in two with chips.
- Black prospect waits on the line, walks to x1300 by 13.56 s (tick on "nalla leads"), sad face + lowered phone from 15.0 s.
- Checks: timing_check errors []; frame_audit 1 small group (NO bubble 18 px while popping, 8.5-9 s).

## v6 (round 4, boards 3 and 4)
- Walking slowed to about 310 px/s (was 750-950): wrong leads start walking in at 5.0 s and are in place by 7.0 s; exits take 0.8-2.0 s.
- Order on the line: first prospect 1220, black prospect 1380, red 1560, red 1740, so the reds leave without crossing anyone. Leave order: far red 9.7, near red 10.1, first prospect 10.5.
- READY TO PAY tag above the black prospect from 7.1 s; turns red on "nalla leads" (replaces the tick).
- Checks: timing_check errors []; frame_audit only small NO bubbles while popping.

## v7 (round 5, board 3)
- Black prospect now comes in LAST, once everyone has left: walks in 11.56-13.46 s, READY TO PAY (red) on "nalla leads". Reds at 1400/1580; leave 9.51 / 9.86 / 10.21 s, all gone by 12.2 s.
- Checks: timing_check errors []; frame_audit only small pop-in frames.

## v8 (round 6, board 4)
- User rejected v7 (black prospect entering alone at the end). Back to: three newcomers walk in together, the black one third and last in the line (x1680, reds 1390/1540), walking in 6.0-6.8 s; he stays, READY TO PAY from 6.9 s, turns red on "nalla leads". Others pass behind him on the way out.
- Checks: timing_check errors []; frame_audit only small NO pop-in frames.

## v9 (user message, title + label)
- Title centred at x960: "WHY PACT?" (PACT? red).
- PROSPECT tag at x1440, y928 under the prospect side (same style as SALES), from 0.85 s.
- First NO fades as the third NO appears, to keep <=12 words on screen.
- Checks: timing_check errors []; frame_audit (0.1 s) only one-frame small pop-ins.

## v10 / MP4 v2 (after delivery)
- First prospect cross-fades ink -> red from 4.7 to 6.5 s (mid-call), fully red as the wrong leads walk in. Phone turns red with him.
- Gates all pass again; IN SYNC 0 ms, 0.983. Scores 7.5 / 8.7.
