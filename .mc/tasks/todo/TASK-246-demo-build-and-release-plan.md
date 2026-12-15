---
id: TASK-246
aliases:
- TASK-246
title: Demo build for 21 Dec and public release on 1 Jan 2027
slug: demo-build-and-release-plan
status: todo
priority: 1
owner: ''
projects: []
customers: []
tags:
- demo
- release
- playtest
sprint: ''
milestone: '1.0'
depends_on: []
due_date: 2026-12-21
created: 2026-12-14
updated: 2026-12-15
---

# Demo build for 21 Dec and public release on 1 Jan 2027

An external demo is on **Monday 21 Dec 2026**: a first-time player plays the game **themselves on a
laptop** (keyboard and mouse), nobody explains anything. The public release (1.0.0) follows on
**Fri 1 Jan 2027**, the day the Stollreither translation of the Mannlich quotes becomes public
domain (PRD Q-10), so the echo quotes stay as they are.

Scope of the demo: title → tour (Kapitel 1) → the first time shift → „Der Hof“ up to the first
Schuldbuch fight, about 30–40 minutes. Chapters 2–4, the Festsaal fire and the endings are not part
of the demo; nobody steers the player there.

Nearly every open item in TASK-241…245 and TASK-202 is a hand-play check, not code. So the plan
is: play the demo path early, turn what is found into small fix PRs, freeze, rehearse.

## Week plan

| Day | Who | What |
| --- | --- | --- |
| Mon 14 | agent | This plan. Automated rehearsal of the demo path on the reference GPU (Apple M5 Pro): tour-slice, prologue, chapter 1 and the GPU specs, frame times at the deer photo and the Quelle, screenshots of every hint a new player sees; findings go to the fix list below. |
| Tue 15 | owner | **Playthrough 1** on the demo laptop, in the demo browser, fresh profile, sound on, from the title to the Schuldbuch fight, including one knockout and retry. Note every stall, confusing hint, dead wait and ugly frame in the fix list (clip or screenshot + position from the debug HUD). Confirm TASK-087 (Quelle side and look). |
| Tue 15 – Thu 17 | agents | Fix PRs from the list, at most three in parallel, split so they do not touch the same files: (A) tour and „Der Hof“ story and pacing (`content/story/00-tour…`, `01-kapitel-1…`, the builders, `src/systems/story`), (B) HUD and hints on the laptop (`src/ui`, layout specs), (C) performance on the demo path if playthrough 1 shows a frame problem. Each PR: four gates green, the matching e2e specs green, reviewed, merged. |
| Thu 17 | owner + a fresh player | **Playthrough 2**: someone who has never seen the game plays on the demo laptop, the owner watches and does not help. Every moment they stop and ask goes to the fix list as Must. |
| Fri 18 | agents, owner | Last Must fixes only. **Code freeze 18:00**: write the player notes `content/release-notes/vX.Y.Z.md` into the release PR's branch (docs/RELEASE.md), merge the release-please PR → the release build is deployed to Pages; that SHA is the demo build. No merges to `main` until after the demo. |
| Sat 19 – Sun 20 | — | Buffer. Only a Must fix that playthrough 2 proves, then re-release. |
| Mon 21 | owner | Morning: **dress rehearsal** with the Morning checklist below. Demo. Afterwards: write down what the player did and said. |
| Tue 22 – Wed 30 | agents, owner | Release preparation: TASK-202 checks on the reference GPU and a landscape phone, demo feedback, TASK-098 ruleset, decision on voice (ship partial voices or murmur, TASK-014), landing page with the trailer v3. |
| Thu 31 | owner | Release candidate signed off. A commit on `main` with the footer `Release-As: 1.0.0` makes release-please open the 1.0.0 release PR; `content/release-notes/v1.0.0.md` goes into that PR's branch. |
| Fri 1 Jan | owner | Merge → 1.0.0, Pages deploy, landing page live. |

## Fix list

Severity: **Must** (blocks or confuses a first-time player in the demo scope), **Should** (visible
polish), **Later** (outside the demo scope, carried to the release or after).

From the automated rehearsal on the reference GPU (14 Dec; e2e and GPU specs on the demo path,
frame times, screenshots). No Must was found; the e2e specs on the demo path pass and the frame
cost stays far below 16.7 ms (p95 ≤ 8.5 ms uncapped, the 1789 scenes ≤ 4.1 ms).

- [x] Should: the Ehrenhof facade in 1789 whited out by bloom and clipped plaster (#261).
- [x] Should: the fight camera cropped the player at the Quelle headwall in the first fight (#263).
- [x] Should: the title card covered the avatar at 1280×800 and on phones (#263).
- [x] Should: the fog and „Achtung“ start the moment Laub's introduction ends (#262); stale
  expectations in `tour-slice` (desktop card) and `arrival.gpu.ts` (tour ends after the fight) fixed.
- [x] Should: about 28 s from the shift to the fog are Laub's two lines (`laub.t.1789` 7.1 s,
  `laub.t.intro.b` 16.6 s). Decided (rehearsal 2): keep. The player is not frozen: the arrival
  shot of the palace plays, the world has just changed (light, no group, the palace on the
  hill, `A-037-beat-t18.png`), and the player can walk and look; a shorter text would need a
  re-record. `t18` took 31 s in the run and the first fight follows at once.
- [x] Should: `t16` waited 9 s on a timer before the glint („Am Trog verschnaufen“). It was a
  design pause (docs/design/tour/sources.md): the group walks off up the path and the player
  gets the trough to themselves, but a player who is already at the trough (the bot was, 1 m
  away) watches nothing happen for 9 s with only the birds. Cut to 5 s (`timer` and the
  player's „Was liegt denn da im Wasser?“ delay in `00-tour.story.json`); at 2.5 s the group is
  still dissolving on the left (`A-035-beat-t16.png`), at 5 s it is gone.
- [ ] Later: at the Quelle in 1789 the camera cuts in past the spring-house wall corner on a 2° turn
  (turn-luma jump of about 19). Needs a sliding camera sweep; not before the freeze.
- [ ] Later: the first fight starts next to the Quelle headwall, so the fight camera falls back to a
  steep view there; starting it a few metres out on the meadow would avoid that (content).
- [ ] Later: the 1789 bloom threshold is now 1.8; check that the fireworks finale (which copies the
  1789 look) still sparkles enough.
- [ ] Later: `src/ui/titleFraming.ts` uses a hard overlap threshold, so the title camera can step
  when the window is resized across it.
- [ ] Not measured: the deer-photo frame stall on a slower device (the Küchenhof and first Schuldbuch
  fights were played live in rehearsal 2, see below).

## Rehearsal 2 (15 Dec, automated)

A keyboard bot (`kq.pilot.observe` only to read the objective bearing, prompt and dialogue; all
input is real key presses in real time) played the demo path on the reference GPU (Apple M5 Pro,
ANGLE Metal, Hoch, 1440 × 900, `?nosave`, from „Neues Spiel“, name card, to the Schuldbuch).
Navigation aid only: two `kq.teleport` hops where the bot could not path round walls in K1
(Küchenhof return, Bauplatz after the knockout); the chapter itself was reached through
`?kapitel=2` for the K1 half, so the hand-over from the tour to „Der Hof“ is measured in the
tour run (`A`) and the K1 run (`C`) separately. Frame times and idle: runs under the exclusive
heavy lock. Shots, logs and the per-line voice record: `../kq-rehearsal-shots/2026-12-15/`
(`A-*` tour, `C-*` Der Hof, `T-*`/`TT-*` 667 × 375, `kb-*`/`full1-*`/`k1*` earlier runs).

| Section (beat) | Seconds | Notes |
| --- | --- | --- |
| Title → name card → `t1` | 6 | five hitches of 150–300 ms while the world builds |
| Tour `t1`–`t15` (walk, stops, deer) | 500 | `t13` Weiher 38 s and `t15` Quelle 29 s end within 1–2 s of the last line |
| `t16`–`t18` (pause, Bussole, shift) | 6 + 24 + 31 | `t16` 5 s after the fix |
| `t19` first fight | 12 | Laub's „Achtung“ + attack prompt |
| Der Hof `k1_0` … `k1_1` (Bleiche, coat, letter, Gitter) | 45 + 60 + 53 + 20 | Laub speaks while the player walks 70 m |
| `k1_2` Registratur, Küchenhof | 116 | Mahnbriefe objective 44 s |
| `k1_3` Hanne, Quader, Schuldbuch | 285 | fight 49 s to a knockout, retry 17 s |

- Title to Der Hof: 594 s; the full path to the Schuldbuch handover about 20 min for a bot that
  never reads or looks around, so 30–40 min for a human is plausible.
- Frames: the tour run reads 14.2–14.6 ms average and 17–20 ms p95 per beat from `kq.perf` (vsync,
  about 70 fps); an rAF probe was only in the 60 s tour start (nothing over 33 ms after the first 6 s)
  and in the Der Hof run: 43 frames over 33 ms in 576 s, the worst 517 ms at the Q return to 1789,
  267 and 183 ms at transitions. `kq.perf`'s own p95 is unreliable in some sections (see TASK-245).
- Console: 0 errors, 0 page errors in the runs; one debug-only `[nan-watch]` warning at the Ehrenhof.
- Voices: 72 line appearances in the tour run and 38 in Der Hof, every one played a clip; three
  tour lines and one K1 line read as unvoiced only because they are later pages of a long clip.
  Before the fix, the first line of `t2`, `t2b`, `t3` and the Laub brief in `k1_0c` murmured: a
  beat's clips were fetched when the beat opened, too late for its first line.
- Stuck states: none on the path. The bot waited 80 s at the Bleiche marker without a prompt
  (TASK-245) and had to be steered round walls twice; a human sees the wall.
- Fixed (PR below): beat-start lines murmuring (the next beat's clips are warmed when a beat opens;
  unit test), the first fight's attack/dodge prompt hidden behind Laub's „Achtung“ strip
  (`styles.css`), `t16` 9 s to 5 s. Deferred to TASK-245: bark preload, the Bleiche prompt reach,
  transition hitches on a weaker device, the nan-watch warning, `kq.perf` window.
- TASK-087: ticked with screenshots (the spring house, wall and trough are on the right of the
  path when walking up from the Weiher).

## Rehearsal 3 (final, automated)

Same keyboard bot as rehearsal 2, on `origin/main` 7dbe8f52 (all demo fixes #266 to #278 in), reference GPU
(Apple M5 Pro, ANGLE Metal), Hoch, `?nosave` only, under `heavy.sh --exclusive`, one continuous run
from the title („Neues Spiel“, name card) through the tour, the shift, „Der Hof“ and the Schuldbuch
fight to the beat after it (`k1_5`). Two full runs: 1440 × 900 (`A2`) and 1366 × 768 (`B`).
Shots and logs: `../kq-rehearsal-shots/2026-12-15-final/` (outside the repo; `A2-*`, `B-*`, and the
first, abandoned 1440 run `A-*`).

| Check | 1440 × 900 | 1366 × 768 |
| --- | --- | --- |
| Title → Der Hof (`k1_0`) | 667 s | 632 s |
| Schuldbuch fight (Laub's brief to the Lohnzettel) | about 80 s (54 s to a knockout, retry 19 s) | knockout at 1152 s, hand-over done at 1201 s |
| Whole run to `k1_5` | 1234 s | 1201 s |
| Console errors, page errors, rejections | 0 | 0 |
| Line appearances / unvoiced | 102 / 4 | 100 / 5 |
| Era shift to 1789 (slowest frame) | 117 ms | 117 ms |
| Return to 1789 after the knockout (slowest frame) | 133 ms | 133 ms |
| Bleiche prompt „Rock nehmen“ | on arrival at the marker, no wait | same |
| Fight prompt above Laub's strip (t19) | prompt 768–808, strip 806–890: visible, above | prompt 636–676, strip 674–758: visible, above |

- **Voice:** the first lines of `t2`, `t2b`, `t3` and `k1_0c` all played a clip within 0.1 s of
  appearing. The unvoiced readings are later pages of a long Laub clip (`t18` ×2, `k1_0`, `k1_0c`),
  each with a clip started 1–7 s earlier; in `B` one more is `t11`'s first line, which the bot
  skipped into (see below). No murmur found.
- **Frames:** the 10 slowest rAF frames over the run are the world build right after „Neues Spiel“
  (233, 233, 233, 200, 183 ms in the first 6 s), the Bleiche pickup (167 ms) and then the era
  shifts (117 ms to 1789, 133 ms back), 100–83 ms at the Ehrenhof gate. Over the whole run 47 (A2)
  and 50 (B) frames took more than 33 ms after the first 6 s. 150 ms was the previous worst; the
  shift is now 117 ms. `kq.perf`'s per-beat average is still unreliable (TASK-245).
- **Trail and way marker:** at the tour shift `kq.travel.trail()` reads empty (0 points, hidden) from
  the start of the shift (`t18`) until after it and returns (2 points, visible) in `t20`; the same on
  the return after the knockout. No old-era trail shows in the new era.
- **Navigation aids (logged):** `kq.teleport` 1× (A2: after the knockout, Bauplatz, 142 m), 3× in B
  (Hang `t9` 17 m, Küchenhof 19 m, Bauplatz); `kq.story.goto('tour','t11')` 1× in B (see below).
- **Tour `t10` (Ricke und Kitz) is the one fragile stop for the bot:** it must crouch, frame both
  deer in the photo mode and the chestnut hint („F Wirf eine Kastanie …“) appears; the bot only
  manages it by luck (A2 passed in 42 s, the abandoned first run `A` stood 14 min in the stop, B
  needed a skip). A player sees the deer, so this is not a stuck state, but nothing advances
  until the photo is taken: the 60 s tip says „Gleich gehen wir weiter“ and then nothing happens.
  For TASK-245: a timeout that sets `tour.reh.weg`, or the presenter knows to take the photo.
- **Cosmetic (TASK-245):** the fight prompt „Maus links Zuschlagen“ is faint on the bright
  meadow and touches the strip (2 px overlap at 1440 × 900); Laub's strip shows only „Ac“ at that
  moment (typewriter); the `A`/`B` first minute has hitches of 200–233 ms while the world builds.
- Verdict: no demo-breaking problem found; no code change.

## Demo morning checklist (21 Dec)

- [ ] Demo laptop on power, display sleep off, notifications off, browser updated the day before.
- [ ] Fresh browser profile or a private window; the release URL opens; the title loads within
  a reasonable time on the venue network (otherwise: `pnpm build && pnpm preview` from the frozen
  SHA, offline).
- [ ] Graphics tier and reduced motion as in playthrough 2; fullscreen; sound on, volume checked.
- [ ] Start with „Neues Spiel“ from the title (no URL flags): the player sees the real start.
- [ ] Fallback ready: a save at the Quelle and one at the start of „Der Hof“ (`?kapitel=2`), and
  the trailer, in case the network or the machine fails.

## Done when

- [ ] Playthrough 2 finished the demo scope without help and without a Must left open.
- [ ] The demo build is a tagged release; its SHA is recorded here.
- [ ] The dress rehearsal on 21 Dec passed.
- [ ] 1.0.0 is released on 1 Jan 2027 (TASK-202 checks done or consciously deferred).
