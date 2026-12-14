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
updated: 2026-12-14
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

- [ ] _(filled from the automated rehearsal, playthrough 1 and playthrough 2)_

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
