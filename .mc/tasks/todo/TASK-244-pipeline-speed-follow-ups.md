---
id: TASK-244
aliases:
- TASK-244
title: Pipeline speed follow-ups
slug: pipeline-speed-follow-ups
status: todo
priority: 2
owner: ''
projects: []
customers: []
tags:
- dev
- testing
- env
sprint: ''
milestone: ''
depends_on: []
due_date: ''
created: 2026-12-08
updated: 2026-12-08
---

# Pipeline speed follow-ups

- [x] Measure post-split local `pnpm test` wall time in a separate session that can run the
      full suite again. Compare to the 73.96 s train 31 baseline at load below 8.
- [ ] Verify the measured browser weights across additional full-suite runs. Train 35
      took 10m44s and 10m06s on shards 11 and 6. The PR #243 recalibration uses the
      slowest successful sample per case across the train and HH2 timing artifacts.
      Keep comparing shard wall time, including setup and retries, with the ten-minute goal.
  In the first complete run with the new weights, shard 7 took 10m03s and shard 6 took
  9m15s. Check shard 7’s cases against the next full run before changing their estimates.

## Train 36 recalibration

- Recalibrated from full runs 48253003044, 48277578961 and 48290377844. New samples
  can lower an existing estimate only when all three are at least 30% faster.
- The planner schedules individual cases. The 17 regular shards carry 147.9 minutes
  total, so the 8.5-minute limit is below the 8.70-minute average even before packing.
  Splitting a spec file cannot reduce this total. Profile and shorten the slowest cases
  while retaining their assertions, then measure another full run.

- PR #248’s first full run (48297666691) planned 8.7 minutes. Shard 17
  reached 622 seconds in the Playwright step and 650 seconds including setup
  and artifact upload. Shard 11 spent 597 seconds in Playwright including a
  Festsaal layout retry. Quick took 62 seconds in Playwright.
- Review run on 4c65e635 (48314267033): Playwright step per shard 2–18 was 339, 510, 446,
  590, 399, 320, 511, 397, 291, 326, 376, 304, 508, 346, 537, 593 and 396 seconds; the
  slowest job (shard 17) took 624 s with setup and upload, shard 5 608 s. All under ten
  minutes, but shards 5 and 17 keep only about 30 s of margin.

## Measurements 2026-12-15

- Local `pnpm test` after the split (320 files, 5,084 passed, 4 skipped, 0 failed; train 31 had 302 files
  and 4,682 cases): 99.7 s at load average 7.9, 173.7 s while load rose to 26, 101.8 s at about 13.
  The machine was never idle (other projects' test jobs ran), so these are upper bounds. The
  cleanest run is 1.35x the 73.96 s baseline for 8.6% more cases; a rerun at load below 4 is still wanted.
- Hosted full-suite runs on main (merge queue, 17 Playwright shards, per-shard job wall time including
  setup): 49568068306 slowest 559 s (shards 6, 16, 14: 559, 559, 556); 49562621720 slowest 656 s (shard 17;
  also 645 shard 18, 626 shard 16, 603 shard 3); 49558964904 slowest 630 s (shard 18). Shard 7, which the
  weights note flagged, took 359 / 323 / 598 s, so it is not systematically slow; shard 17 and 18 went over
  ten minutes once each in three runs. Weights file: `scripts/ci/e2e-case-minutes.json`. No change made; the
  planner still lands most shards at 6 to 10.5 minutes with outliers from runner speed. Left open: needs
  several more runs before moving individual case weights.

## Progress

- Branch `test/split-hunt-walks` splits the 45 hunt cases into four files. The sorted full-name
  diff is empty. The balancer's five unit tests pass locally.
- Train 31's local baseline passed 302 files and 4,682 cases. The single allowed full local run
  took 73.96 s. The local default remains one command with the default fork pool.
- The [matching hosted train 31 baseline](https://github.com/schloss-karlsberg/karlsberg-quest/actions/runs/48102104629)
  took 237 s from dispatch to the Gates result. Its Vitest shard walls were
  123.4 / 55.2 / 90.8 / 105.4 s, and the final job waited 69 s after the slowest shard finished.
- [The first split run](https://github.com/schloss-karlsberg/karlsberg-quest/actions/runs/48103082517)
  checked all 305 expected files and passed 4,677 cases with five existing skips. Vitest shard
  walls were 93.0 / 69.0 / 60.9 / 52.3 s. The largest remaining file was indoor wayfinding at
  91.1 s. The July indoor case is now in its own file, with all five original names preserved
  across both files. Gates took 326 s, including 83 s to start shard 1 and 133 s of its setup.
- The [indoor split run](https://github.com/schloss-karlsberg/karlsberg-quest/actions/runs/48104456025)
  passed all 306 files, with 4,677 passes and five existing skips. Gates took 142 s.
  Vitest shard walls were 52.3 / 74.8 / 69.9 / 99.3 s. Measured weights place the two
  July patrol files on separate shards.
- The ten tightest cases from the first split run measured 1.69×–3.11× headroom.
  Their full simulations measured 4.00×–13.13× with the new timeouts across the three
  calibrated attempts. See the per-case ratios in the CI notes.
- The [three calibrated attempts](https://github.com/schloss-karlsberg/karlsberg-quest/actions/runs/48105179242)
  passed Gates in 140, 145 and 160 s. All shards finished within 110 s. Ten of twelve
  shard samples fell in the 60–110 s target band, with the other two finishing at
  55.2 and 54.4 s. The CI notes record startup and aggregate waits separately.
