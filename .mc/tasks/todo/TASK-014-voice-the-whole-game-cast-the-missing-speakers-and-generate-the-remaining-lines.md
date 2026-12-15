---
id: TASK-014
aliases:
- TASK-014
title: 'Voice the whole game: cast the missing speakers and generate the remaining lines'
slug: voice-the-whole-game-cast-the-missing-speakers-and-generate-the-remaining-lines
status: todo
priority: 2
owner: ''
projects: []
customers: []
tags:
- dev
- audio
- voice
sprint: "[[SPR-001]]"
milestone: ''
depends_on: []
due_date: ''
created: 2026-11-25
updated: 2026-12-15
---

# Voice the whole game: cast the missing speakers and generate the remaining lines

> Core dev team task (not community).

## Progress 2026-12-15 (Laub, Marlene and Imhoff, local MOSS)

- [x] Demo path voiced (PR `feat/voice-laub-demo`): `laub.t.probe`, `marlene.t.messstab`, `marlene.t.stab`,
  `marlene.t.stab.b`, Imhoff's `imhoff.t.*` tour lines (group photo, rain walk, `walk.*`), every new K1 line of
  Laub and Marlene (`laub.k1.*` incl. `brief`, `erlaubnis`, `musterung`; `marlene.k1.*`; `quest.q.k1.*`), and
  `laub.combat.bossOpening.q.k1.lohn.buch`. The boss lesson is spoken from code, so `collectLines` now lists it
  (`CODE_LINES` in `scripts/voice/lib.ts`, checked against `bossOpeningLesson('schuldbuch', false)`); with
  Bullet-Time the longer text has no clip and murmurs.
- Marlene's voice got `postprocess.maxPauseSec` 0.45 like Laub and Imhoff.
- Each clip was checked by ASR (whisper-large-v3-turbo WER), speech duration per character, pauses, loudness
  and clipping instead of by ear; failing takes were re-rolled.

- [x] Rest of Laub and Marlene voiced (PR `feat/voice-laub-rest`): chapters 2 to 4, quest lines, Laub's barks and
  horn lines, Marlene's `marlene.gen.*` barks, endings, and the stale re-recordings `laub.k2.augen`,
  `laub.k2.augen.dunkel`, `laub.k2.sichern`, `laub.k2.gitter`, `laub.k3.draussen`, `laub.k3.jaguar`,
  `laub.k4.x.kuppe`, `laub.k4.x.relief`, `laub.k4.x.brecher`, `laub.k4.hof-retry`, `laub.k4.x.rueckweg`. The `speech.json` override of `laub.k4.x.allee` was dropped (its words differed from the
  subtitle). The orphaned entries
  `laub.k1.enge` and `laub.k2.sicher` are pruned. `laub.k4.graben.ambush` is no longer in the content.
- Skipped on purpose: `marlene.k4.ruf` (its `speech.json` override adds words the subtitle does not show, which
  `tests/campaign-text.test.ts` rejects; align override and subtitle first; Marlene's K4 present-day lines are
  on hold anyway), `marlene.end.morgen` and `marlene.end.behalten` (listed above for rewriting).
  `laub.k3.x.strohmann_2` and `laub.k3.x.hanne_pforte` were re-worded and re-recorded afterwards (see the audit below). Imhoff's lines outside `imhoff.t.*` are not part of
  this batch. Speakers without a cast voice are still open (another PR).

## Train 33 recording follow-up

- Record Mats's revised `mats.t.walk.quelle-wasser` line at the upper brook approach using the
  text in `content/packs/tour.pack.json`.
- Record Laub's revised Schuldbuch opening lesson for
  `laub.combat.bossOpening.q.k1.lohn.buch`. The shipped reveal uses the short
  `bossOpeningLesson('schuldbuch', false)` version in `src/systems/combat/strings.ts`.
  Check the finished clip against the protected reveal and both openings.


## Musterung recording follow-up

- Record the revised Laub lines `laub.k1.brief`, `laub.k1.erlaubnis` and
  `laub.k1.musterung` from the generated chapter pack. Listen in sequence at the
  writing table and on a walking approach to the guard.
- Record the shortened Hofgärtner line `hofgaertner.k1.04`. The two old answers are
  now one. „Genommen.“ is a pickup receipt and needs no clip.

## Description

Owner (2026-11-25): "we need more voices for the tour and game in general."

State on 2026-11-25 (`KQ_MOSS_MODE=service node scripts/voice/generate.mjs --dry-run --offline --max-lines 500`):
- 465 voiceable lines, 132 voiced. 333 lines of already cast speakers (mostly `laub`, some `marlene`) are not
  generated yet (~61 min model time, ~26.5 MB).
- Speakers with no voice at all (they still use the murmur): jost 53, soll 52, hanne 46, epilog 46, diener 15,
  mannlich 13, peter 11, liese 9, wache 8, gaertner 6, hofgaertner 6 and about 30 one- or two-line speakers.
  (`geraeusch` is sounds, not a voice.)
- Voice budget: warn at 60 MB, fail at 80 MB for `public/voice/` (`scripts/voice/assetRules.ts`).

Rules: synthetic MOSS voices only (CC0 output, credited in `LICENSES.json` `voices`), never ElevenLabs output, never
a real person except the consented player voice. Only text-final lines get clips. Model runs (`moss-run`) are
the owner's call; agents only submit. See `content/bible/08-stimmen.md` and `docs/VOICE-MEDIA-RESEARCH.md`.

### Tour lines queued for recording

Use the current text from `content/story/00-tour.story.json` with the existing cast voices.

| Beat | Line ID | Speaker | Text |
| --- | --- | --- | --- |
| `t13` | `marlene.t.messstab` | Marlene | Hier, nimm den Messstab mit. Beim Fest gibst du ihn mir zurück. |
| `t2b` | `imhoff.t.foto` | Gerold Imhoff | Und jetzt ein Gruppenfoto. Du in der roten Jacke: Machst du eins? |
| `t2b` | `imhoff.t.foto.danke` | Gerold Imhoff | Schön geworden. Danke! |
| `t2b` | `imhoff.t.foto.spaeter` | Gerold Imhoff | Na gut, dann später eins. |
| `t19` | `laub.t.probe` | Laub | Achtung. Das Wasser hat etwas mitgebracht. Den Stab, bitte. Schlagen Sie zu. |

Round twenty (2026-12-08, the tour's first fifteen minutes): the three lines above need a clip
and murmur until then. `laub.t.seite` left the tour (the page is announced by its pickup line),
so it no longer needs one. No voiced line changed its text: `laub.t.intro.b` moved from the
trough (`t17`) to the arrival (`t18`) and keeps its clip, and the stops' lines keep theirs.

### Round 22 lines without a clip

New in round 22 (2026-12-08, the Festsaal, the horn and the way back from the Kuppe). Each murmurs
until it has a clip; the Festsaal's explaining lines (`hanne.k3.05`, `laub.k3.festsaal_wahl`) kept
their words and their clips.

| Beat | Line ID | Speaker | Text |
| --- | --- | --- | --- |
| `k4_13b` | `jost.k4.09` | Jost (old, `pikeur`) | Tief Luft. Drei lange Töne, und jeden halten. Mehr ist es nicht. |
| `k4_3` exit | `laub.k4.x.rueckweg` | Laub | Soll sitzt unten am Taleingang, im Baumagazin. Den Weg dorthin kennen Sie schon. Die Karte bringt Sie hin, wenn Sie ihn nicht zweimal gehen wollen. |
| `q.k3.festsaal` turn-in | `turnin_lines.2` (flag `flag.k3_objekt` = `nichts`) | Hanne | Leere Hände. Dann behalten Sie den Saal im Kopf, so wie er war. Irgendwas soll übrig bleiben. |
| `q.k3.festsaal` turn-in | `history.1` (flag `flag.k3_objekt` = `nichts`) | Laub | Im Winter 2018 lagen in Saarbrücken in einer Vitrine: ein Türgriff, ein Dukat mit dem Schloss darauf, eine vergoldete Uhr mit Alabaster. Von Ihnen ist keines davon. Übrig geblieben sind sie trotzdem. |

Laub's voiced Keep line „Dann bleibt die Jagd offen“ now follows a horn the player has blown;
reassess its wording before the next chapter 4 batch.

### Re-recording requested

All re-recordings listed here earlier (`laub.k2.*`, `laub.k3.draussen`, `laub.k4.x.kuppe`,
`laub.k4.x.relief`, `laub.k4.x.brecher`, `laub.k4.hof-retry`, `jost.k2.03`, Soll's `q.k3.buch` offer) are done and
current; see "Recording follow-ups, audited 2026-12-15" at the end of this file.

### Proposed steps

1. Decide which lines are text-final (chapters 1–4, endings, epilogue), and list the rest as blocked.
2. Casting round for the main missing speakers (Jost, Soll, Hanne, Mannlich, Peter, Liese, epilogue narrator):
   2–3 MOSS candidates each, a listening page, and the owner picks by ear.
3. One shared voice per group of small speakers (guards, servants, gardeners, soldiers) to stay within budget.
4. Generate in batches by chapter through the moss-service, collect, listen, commit chapter by chapter.
5. Keep within the size budget; if needed, lower bitrates or skip barks.

## Acceptance Criteria
- [x] Every speaker with 3 or more text-final lines has a cast voice (agent-picked by objective metrics on the owner's delegation; the owner may override)
- [x] All text-final lines voiced; blocked lines listed (see "Casting result": skipped lines and speakers without a voice)
- [x] Credits per voice in `LICENSES.json`; `tests/voice-assets.test.ts` green; size under 60 MB (39 MB after #268, 50 MB after #269)
- [x] `pnpm typecheck`, `pnpm test`, `pnpm validate`, `pnpm build` pass

## Plan

_Status: draft_ (2026-11-25, core dev; the requested audit and local casting preparation are complete)

**Approach:** Slice 1 gives the owner ten synthetic voices to cast by ear. Use the live German line IDs and text at `9996dc8` as the recording baseline. Carry forward explicit story holds, identify the historical scenes that can be recorded, and keep the owner's auditions outside the game. The owner chooses a reference for each role after hearing it on more than one sentence.

**Files to touch:**

- This task file stores the chapter decisions, casting directions and owner handoff.
- Outside Git, `../karlsberg-quest-voices/casting-cast3/` holds the ID-by-ID `line-status.json`, `candidates.json`, `design-jobs.json`, its four batch files, `index.html` and `queue-picks.py`. The owner's runs write the design log, WAVs and selection receipts there. Selected synthetic WAVs are pinned under unique audition IDs in the local MOSS reference library.

**Steps:**

- [x] 1. Enumerate pack dialogue, story speech (including variants) and quest speech with `collectLines(loadContent('content'))`. Check the chapter bibles, tour replacements, quest catalogue, existing voice handoff and live manifest. Classify every ID before applying speaker or priority filters.
- [x] 2. Stage two reference-free German designs per role. Keep the instruction and read identical within each seed pair. Use invented vocal qualities throughout, including for the reader of Mannlich's attributed words.
- [x] 3. Prepare an offline page to compare both seeds and an owner-operated command to register the picks and queue two different readings per voice. Give each seed its own files and service IDs. Check the requests and selection flow without inference.
- [x] 4. (Agent, 2026-12-15, owner delegated) Owner runs the designs, listens, selects and queues the callbacks, then runs the service. Compare intelligibility and sentence endings on both reads. Listen for Matthes' name, Soll's sums, teenage Jost and Peter sounding distinct, and a recognisable voice across each shared group.
- [x] 5. Record the ten confirmed picks with design ID, seed, original instruction, model and tokenizer revisions, reference SHA-256 and callback IDs. Use the reference-only callback settings for production after adoption.

### Text decisions at `9996dc8`

The counts below cover the 847 distinct IDs returned **before** filtering by cast speakers. The 465 in the original task is a narrower pipeline estimate. The local `line-status.json` records chapter, ID, speaker, source file, display text, runtime text hash and reason for every decision. For a later recording batch, select the chapter's `final` rows and compare hashes to the then-current display text. Reassess changed wording before submission. Of the 320 final IDs in this task, 125 have matching Laub clips and 195 still need voices. Another 24 identical Imhoff texts are already in TASK-010's recording batch.

| Chapter / source | Final here | Blocked | TASK-010 | Excluded | Recording decision |
| --- | ---: | ---: | ---: | ---: | --- |
| Tour opening and pack | 0 | 28 | 15 | 0 | Defer the superseded station wording to the 19 reviewed subtitles on the guide branch. Other tour lines await the replay text lock. The consented player has a separate track. |
| Legacy prologue | 0 | 0 | 0 | 103 | Retired story, pack and quests. Old saves migrate to K1. |
| K1 · Der Hof | 96 | 73 | 0 | 2 | 25 Laub, the court workers and their quests, the gate echo and Mannlich's sourced fireworks paraphrase. Hold the arrival/disguise sequence, including Liese, the Hofgärtner and guard callouts. |
| K2 · Die Flucht | 65 | 41 | 0 | 3 | 34 Laub, Hanne and Jost, household and watch exchanges, Jost's hunt offer and the crate quest's servant. Hold the shortened historical speeches and the present-day return, including `quest.q.k2.parforce.turnin_lines.0` (“Feldstation”). |
| K3 · Die Nacht | 93 | 40 | 0 | 1 | 36 Laub, the historical NPC conversations, court and fire echoes and past-era quest speakers below. Hold `soll.k3.05` (addresses a surveyor), today's object scene and the gallery/König quote recordings. Peter's chair escort is in the live K3 quest catalogue (§11.3). |
| K4 · Der Steinbruch | 57 | 61 | 0 | 6 | 30 Laub, Soll and Peter in 1796, the carters and historical NPC quest exchanges. Hold Marlene, the present-day finale (including old Jost / `pikeur`) and the unidentified pre-reveal `stimme`. |
| Endings and party, excluding narrator | 0 | 40 | 9 | 0 | The staged party has distinct present-day speakers. Only the nine matching guide lines have a later recording decision. `marlene.end.morgen` assumes an overnight stay and `marlene.end.behalten` still places the horn in the Bauwagen. |
| Epilogue narrator | 0 | 46 | 0 | 0 | Four survey-slot lines and five object variants need rewriting. The other 37 retain the ending recording hold. The pack's `epilog:line` entries take precedence over the story fallback. Count them once. |
| Global voice pack | 9 | 59 | 0 | 0 | Three 1789 character barks each for Jost, Soll and Hanne. Hold Laub's generic barks and Marlene's hub lines, including the station/return rewrites. |
| **Total** | **320** | **388** | **24** | **115** | Excluded entries are retired content or sound captions. `geraeusch` has no cast voice. |

**Reconstructing the final IDs.** At this revision, keep the Laub manifest IDs in K1–K4 whose display hashes match the live lines. These are exactly the 125 IDs in the earlier recording handoff (`lists/laub-final-125.ids`, including the spoken override for `laub.k4.x.brecher`). The following are the additional 195 IDs. Quest names below mean the dialogue rows for that quest spoken by a listed chapter NPC. Laub's quest rows outside his release list remain blocked for text review.

- K1: `soll.k1.*`, `hanne.k1.*`, `jost.k1.*`, `echo.k1.wache.01–02`, `mannlich.07`; the Soll, Hanne, Jost, Gärtner and Diener rows of `registratur`, `lohn`, `zwinger`, `hundenamen`, `kasuar` and `festplaene`.
- K2: `jost.k2.01–07`, `hanne.k2.01–07`, `echo.k2.orangerie.01–03`, `echo.k2.wache.01–04`, `echo.k2.fackeln.02–04`, Jost's two `parforce.offer` rows and the Diener rows of `kisten`.
- K3: `hanne.k3.01–10`, `jost.k3.01–04`, `jost.k3.x.allein`, `soll.k3.01–04` and `.06–07`, `echo.k3.stroh.01–04`, `echo.k3.kuechenhof.01–05` and `echo.k3.fackel.02–03`. Keep the Hanne, Soll, Jost and Peter rows of `nachmittag`, `buch`, `festsaal`, `hunde`, `jaguar`, `kabinett` and `lehnstuhl`.
- K4: `soll.k4.01–07`, `peter.k4.01–05`, `echo.k4.karren.01–04` and the Soll/Peter rows of `baumagazin`, `zeichen` and `pacht`.
- Barks: `jost.bark.01–03`, `soll.bark.01–03`, `hanne.bark.01–03`.

**Basis and holds.** `content/story/README.md` gives the source precedence. The live K1–K4 story/pack files implement `content/bible/02-kapitel-1.md` through `05-kapitel-4.md`; the playable quest catalogue is in `docs/ACTION-RPG.md` §§11.1–11.4. No current playable chapter or beat carries the placeholder flag. A missing flag alone does not establish final wording. `docs/NEXT-SESSION.md` §7.3 and the voice team's external `HANDOFF.md` / `lists/voice-final-ids-9aac47b.json` document the recording holds. The guide exception uses the actual ID and text submitted on `feat/task-010-guide-voice` at `ec6078f`. A recording whose wording changed needs a new text decision.

- `docs/design/tour/bible/06-enden.md` §§3–6a retains the three choices and much of Laub's dialogue. It replaces `epilog.vermessung.{1,2,3,offen}` and the old object locations in `epilog.objekt.{tuergriff,dukat,uhr,nichts}.keep` and `epilog.objekt.uhr.burn`. The proposed Führung slot, party drafts and fallback strings must not create extra clip IDs.
- Historical voices use only attributed echo text. The pack and K1 bible agree on `mannlich.07` (M1910 p. 389, paraphrase). Hold direct quotations for the page-image check in `content/bible/08-stimmen.md` §7 and apply the release decision in `docs/PRD.md` Q-10 to long extracts. `mannlich.09` was cut. No invented transition goes into Mannlich's mouth.
- K1's code-only court subtitles (`src/systems/court-k1/index.ts`, inspect/refusal, suspicion and ejection variants) sit outside the collector. Hold them with the disguise sequence until wording and playback IDs are settled. Test fixtures, UI, codex entries, sound cues and duplicate fallback epilogue prose have no recording jobs.

### Casting round

| Role / game speaker IDs | Design seeds | Direction for listening |
| --- | --- | --- |
| Jost · `jost` | 7101 / 7102 | Kennel boy, 13 in 1789 and 17 in 1793. Quick images, direct address, tenderness with the dogs. Revisit slower, older Jost for the K4 reveal. |
| Kanzlist Soll · `soll` | 7201 / 7202 | Mid-forties in 1789, high and quick. Hear the pause to reckon and the care he gives a name. |
| Hanne · `hanne` | 7301 / 7302 | Mid-thirties, tired, direct, with dry humour and a light Palatine cadence. |
| Memoir reader · `mannlich` | 7401 / 7402 | An invented older reader, quietly recalling what he saw. Local audition excerpts keep their M1910 attribution. |
| Peter · `peter` | 7501 / 7502 | Hanne's son, 15 as a carter in 1796. Short phrases, pride in the stone his father cut. |
| Liese · `liese` | 7601 / 7602 | Warm, practical washerwoman. Work, weather and the court form of address “Er”. |
| Epilogue · `epilog` | 7701 / 7702 | Casting choice: an adult woman reading a first-person entry. Listen for a natural pause between memories and a voice that can sustain the assembled page. |
| Guards / soldiers · `wache`, `wache2`, `gardist`, `gardist-tor`, `soldat`, `soldat2` | 7801 / 7802 | One dry service voice for a sentry and a soldier, clear German, quieter when talking to a colleague. |
| Household · `diener`, `diener2`, `lakai` | 7901 / 7902 | One discreet working voice, precise in a message and brisk with another servant. |
| Gardeners · `gaertner`, `hofgaertner` | 8001 / 8002 | One measured tradesman's voice. Pride in his work, a short warning when needed. |

The modern doubles retain their own identities. All twenty designs start from a written description and seed alone. No design uses a person's recording or requests an imitation. Liese and the epilogue use original audition sides. Historical quotation samples are local readings only. After a pick the service receives the synthetic reference, German language, seed and a per-line cap. The design instruction stays with the design metadata. TASK-010's `ec6078f` sizes each cap as `min(1000, 32 + ceil(12.5 * (1 + n / 8)))`, where `n` is the prepared spoken text's Unicode code-point count. Integrate that fix before chapter production.

### Casting result (2026-12-15)

The owner authorised the agent to run the designs and pick by objective criteria instead of listening ("I don't need to hear samples, just pick fitting ones"). All 20 designs ran through `run_batch.sh` (heavy lock). Metrics: parselmouth F0 (median, 10th-90th percentile), whisper-large-v3-turbo (German) WER on the design line, characters per second of speech, longest internal pause, tail, and an MFCC-mean distance to the other picks and to the Laub, Marlene and Imhoff references. Picks are registered in the moss-service registry under the speaker ids (the synthetic reference WAVs stay in the local reference library, never in git). Model `OpenMOSS-Team/MOSS-TTS-v1.5@cdd3b911b1585e3f2dbc7775ef10f9926f58850a`, tokenizer `OpenMOSS-Team/MOSS-Audio-Tokenizer@3cd226ba2947efa357ef453bcad111b6eafba782`. Line seed = design seed; production uses reference-only settings with `scaleMaxTokensToText`.

| Role | Design id / seed | Reference SHA-256 | F0 median Hz | WER | Why |
| --- | --- | --- | ---: | ---: | --- |
| Jost | `kq014-jost-s7102` / 7102 | `b795ab556c819251f1a47c5b3045e241ed60107d0b639ac1323af066e2fd89b3` | 216 | 0.0 | Boy (13) must sit clearly above Peter and every adult: F0 216 Hz [185-299] vs 114 Hz for the other seed (adult-sounding). WER 0. Slow (7.5 cps) with a 2.3 s hesitation; the pipeline caps pauses. |
| Soll | `kq014-soll-s7201` / 7201 | `c6e213f8ddef9b05868db82aa751aabc62ca192a8dec3966ef50afe2d3ec0df6` | 155 | 0.048 | "High and quick": F0 155 Hz [124-220] vs 108 Hz; 13.7 cps; WER 0.05 (one word) vs 0. Distinct from Jost (MFCC 7.6) and Laub (7.5). Risk: MFCC close to Hanne (3.3), F0 gap tiny but male/female formants differ (F3 2849 vs 2754). |
| Hanne | `kq014-hanne-s7301` / 7301 | `98693f3d270cda9341a29f51ca4cb1b30dc2925190db06cea508857221b8372d` | 159 | 0.091 | Mid-thirties woman: F0 159 Hz [120-197], F3 2754 Hz; the other seed is 95 Hz (male-sounding, F0 range 80-105). WER 0.09 for both. Slow with a 2.7 s pause, capped in post. |
| Mannlich | `kq014-mannlich-s7401` / 7401 | `f6d3150c5df42874c517155ab52c31d413e1e34378cdbf04f290bfe043fa1d91` | 126 | 0.0 | Older male reader distinct from Laub: F0 125 Hz [99-192], 12.7 cps, longest pause 0.34 s, no tail; other seed is 95 Hz and fast (20.6 cps), MFCC distance to Laub 5.9 vs 7.1. |
| Peter | `kq014-peter-s7502` / 7502 | `958a3292a4641d55b79d3a4ff5925a8d521a7fe5a762bedac39e18f706f6e49c` | 111 | 0.0 | Jost must be higher than Peter: F0 111 Hz [86-136] (adolescent-low) vs 228 Hz, which would sit above Jost and collide with the women. WER 0. Slow (8.4 cps). |
| Liese | `kq014-liese-s7601` / 7601 | `c2ff5e6c128ab5b8ca7b0fc930dfe7fde39b06288ba1276541536c3d14887c28` | 177 | 0.0 | Warm working woman: F0 177 Hz [145-209], F3 2873 Hz vs the other seed at 103 Hz (male-sounding). WER 0. Slow (8.9 cps) with a 2.8 s pause, capped in post. Shares F0 with the epilogue voice; separated by pace and MFCC (5.1). |
| Epilog | `kq014-epilog-s7701` / 7701 | `6aabe91681085aeb3f991669ba1f7b540430f5ca9f1e3c152d29f6f2088826f3` | 177 | 0.0 | Adult woman: F0 177 Hz [144-213], F3 3008 Hz, 20 cps, WER 0, no tail; the other seed is 97 Hz. Distinct from Hanne (F0 159, MFCC 5.4) and Marlene (F0 195, MFCC 6.7). |
| Guards and soldiers | `kq014-wachen-s7801` / 7801 | `9bff596c052e3172cf57ede64040f152bea2fcbcf59b286dd53a08a543c15631` | 95 | 0.0 | Dry service voice: F0 95 Hz, WER 0, no tail (0.0 s), 12.2 cps; the other seed is 202 Hz (boy-like). MFCC 8.0 from Laub. |
| Household | `kq014-dienerschaft-s7902` / 7902 | `3a8c8001ad2afab44f8ad530285c56cf84903af8e0e56a6cb2d4c8d085afc87a` | 95 | 0.0 | Discreet servant: F0 95 Hz, 17.9 cps, longest pause 0.32 s, tail 0.02 s, WER 0; other seed has a 0.58 s pause. MFCC 7.0 from Laub (vs 5.9). |
| Gardeners | `kq014-gaertnerei-s8002` / 8002 | `b51bf7564e21ae3b0c9be101d0dd62da3c47f4a44e14749630ccb883de800134` | 149 | 0.0 | Tradesman: F0 149 Hz [107-199], WER 0, picked over the 113 Hz seed for pitch diversity from the guards and servants (both ~95 Hz). Slow (11.2 cps) with a 3.3 s pause, capped in post. |

Instructions are the ones in `design-jobs.json` (kept verbatim in `scripts/voice/voices.json` under `$designInstruction`).

**Shared and unmapped speakers.** Guards group (`wache`, `wache2`, `soldat`, `soldat2`, `gardist`, `gardist-tor`) plus `kommissaer`, `menge` and `fuhrmann2`; household (`diener`, `diener2`, `lakai`, `hoefling`); gardeners (`gaertner`, `hofgaertner`) plus `fuhrmann`, `mann`, `feuerwerker`, `handwerker`; `frau` uses Liese's voice, `junge` Jost's. No voice (murmur stays): `esebeck`, `schuegens`, `pfeffel`, `landremont`, `herzog` (named historical persons, no individual voice, no group voice implying a different identity), `stimme`, `pikeur` and `jost.k4.01`-`09` (old Jost in the finale, no older-Jost casting), and the modern doubles `hanned`, `peterd`, `liesed`, `mannd`, `herzogd` (own identities, not cast yet).

**Skipped lines.** `epilog.vermessung.{1,2,3,offen}`, `epilog.objekt.{tuergriff,dukat,uhr,nichts}.keep`, `epilog.objekt.uhr.burn` (marked for rewriting), `soll.k3.05`, `jost.end.keep`, and every Mannlich line except the sourced paraphrase `mannlich.07` (page-image check / PRD Q-10).

**Test plan:** Validate the combined batch and both choices for each role, recorded source strings, WAV paths, registry settings, generated commands and retry behaviour against an isolated service inbox. Owner listens for clipped words, extra syllables, long tails and consistent character between reads. For adoption run `pnpm exec vitest run tests/voice-pipeline.test.ts tests/voice-service.test.ts tests/voice-assets.test.ts`, then `pnpm typecheck`, `pnpm test`, `pnpm validate`, `pnpm build`. Check in-game playback, subtitle skip and the voice slider through `scripts/dev/heavy.sh -- pnpm exec playwright test e2e/voice.spec.ts --workers=1` in the integration slice.

**Risks:** A reference plus a design instruction and fixed 1000-token limit caused repeated speech and long tails in TASK-010. Verify the first short and long reads before scaling up. Shared roles sometimes answer one another in an echo. Listen for speaker separation and keep their subtitle speaker IDs. Reference and audio files remain outside Git until approved production encodes are collected.

**Open questions:** Owner selections and the production holds listed above remain pending. The two seeds per role have equal standing.

**Acceptance criteria coverage:**

| Epic criterion | Slice 1 coverage |
| --- | --- |
| Cast for speakers with at least three final lines | Partial. Seven featured roles and three shared pools have designs. Owner selection and registry adoption follow. |
| All final lines voiced and blocked lines listed | Partial. The text inventory is complete at the pinned revision. Chapter generation follows. |
| Per-voice credits, asset tests, under 60 MB | Follow-up. Credit each adopted speaker/reference under `public/assets/LICENSES.json` → `voices`, validate Opus/AAC pairs and count bytes per chapter. Target under 60 MB. The hard failure is 80 MB. |
| Four repository gates | Follow-up before an integration PR. This planning commit changes task tracking only. |

**Follow-up slices:**

- Adopt the owner-confirmed seeds and SHA-256 values. Map the three shared references to the listed game speaker IDs, retain the design provenance and enable text-scaled reference-only synthesis on both pipeline paths.
- Record, collect and listen chapter by chapter, one PR per chapter, starting with K1's final IDs. Include remaining one-off speakers and test names, speaker IDs, playback and size before moving to the next chapter.
- Re-audit the blocked K1 disguise, present-day, Marlene, hub, finale and party text when the relevant scripts settle. Reconcile the tour and player work with their existing tracks.
- Record the resolved epilogue variants and connect the selected blocks to audible playback on the ending page. Verify Museum, Verbrennen and Behalten, skip/exit and the handoff to party credits.

- Re-record `laub.k2.gitter` for the Wachhaus approach through the Küchenhof. The stale recording is rejected by the text hash.

## Progress

- 2026-11-25 — Core dev, `feat/task-014-casting`. The 20 design jobs are staged outside Git in four heavy-lock batches (6, 6, 6, 2). The page has 20 design players and two callback reads per role. All selections await the owner.
- Validated 847 unique collector IDs, the 125 approved Laub hashes, source text and membership of the ten roles. With temporary WAV fixtures in an isolated service home, both seed sets registered and queued correctly. Repeating the same picks left exactly 20 inbox entries. A missing log and a reference-conditioned design were rejected before registration. Checked the generated selection command, callback paths, re-selection and saved choices without a browser. MissionControl validation passed. No model ran, no live request was submitted and no game asset changed.
- The plan was staged. The sandbox denied creation of the worktree’s `index.lock` during `git commit`. Stage this final progress note together with the plan and commit locally with the requested co-author trailer.

### Owner commands

From a terminal, render the four design batches, then open the offline comparison: (`<voices-worktree>` is your local voices checkout, `<moss-service>` your local MOSS service checkout):

```sh
cd "<voices-worktree>/casting-cast3"
(
  for batch in "$PWD"/batches/design-*.json; do
    "$HOME/kq-models/scripts/run_batch.sh" "$batch" "$PWD/raw/design" || exit $?
  done
) && open ./index.html
```

Select one seed per role. Copy the exact `python3 queue-picks.py --jost …` command shown under **Auswahl in die Warteschlange legen** and execute it. From the same directory, `python3 queue-picks.py` also accepts the ten choices interactively. The helper checks each raw WAV against the pinned, reference-free MOSS design log, registers its hash, submits 20 audition jobs and writes `submission.json` with the selected references, requests and receipts.

```sh
<moss-service>/bin/moss-run
open ./index.html
```

Review the whole service queue at the runner prompt. Use **Sprechproben zur gewählten Stimme** to hear each selected reference on fresh text. If a take runs on or loses the character, select the other seed and repeat the page command. Only the confirmed picks proceed to chapter recording.

## Remaining (audit 2026-11-28)

Blocked on the owner. Only the casting preparation (PR #43) is merged; `public/voice/` holds clips
for laub, imhoff, player and a few single lines (13 MB). Jost, Soll, Hanne, Mannlich, Peter, Liese
and the epilogue narrator have no voice yet. Next step is the owner's: render the four design
batches, pick one seed per role by ear and run `moss-run` for the auditions (commands under
"Owner commands"). After that, agents can queue chapter batches; the 333 ungenerated lines of the
already cast speakers also need an owner `moss-run`.
- 2026-12-15 — Agent run on the owner's delegation. 20 designs rendered, 10 picks registered, 253 lines voiced (K1 91 in #268; K2-K4 116, barks 9, epilogue 37 in #269), 22 clips re-rolled once and 2 twice. `public/voice/` is about 39 MB after #268 and about 50 MB after #269. `hanne`'s reference carries a long hesitation that sometimes shows up as 1-3 s pauses below the -50 dB pause-cap threshold; re-rolls fixed them. `peter.k4.05` („Hü.“) and `echo.k3.fackel.03` („Ça ira!“) could not be voiced (a spoken-form override must keep the subtitle's letters), so they stay murmur. Still open: older Jost (`jost.k4.*`), modern doubles, named historical persons, Mannlich quotations (page-image check).

%% mc-links: [[SPR-001]] %%

### Recording follow-ups, audited 2026-12-15 (after #266 to #269)

Checked with `KQ_MOSS_MODE=service node scripts/voice/generate.mjs --dry-run --offline --max-lines 2000 --ids '*'`:
a line is current when its manifest `textHash` equals the live display text.

- [x] Done in #266 to #269 and current: `laub.k1.enge.kreis`,
  `laub.combat.bossOpening.q.k1.lohn.buch`, `laub.k3.jaguar` and Hanne's jaguar quest lines,
  `laub.k3.draussen`, the `q.k3.strohmann` offer lines, `laub.k3.festsaal` (words unchanged, clip kept),
  `laub.k4.x.brecher` (re-recorded without the opening „Hinter Ihnen.“), `laub.k2.augen`,
  `laub.k2.sichern`, `laub.k2.gitter`, `laub.k4.x.kuppe`, `laub.k4.x.relief`, `laub.k4.x.rueckweg`,
  `laub.k4.hof-retry`, `hofgaertner.k1.04`, `laub.k1.brief`, `laub.k1.erlaubnis`, `laub.k1.musterung`.
  The February and July radio takes of TASK-243 are the `laub.k2.augen`, `laub.k2.sichern` and
  `laub.k3.draussen` clips above.
- [x] Retired, no clip needed: `laub.tut.foliant` (no longer in the content), `laub.k4.graben.ambush`,
  `marlene.k3.morgen`.
- [x] `laub.return.deadline` (from `story.return.warning`) and `laub.skill.relief.3` are spoken from
  code strings. `CODE_LINES` in `scripts/voice/lib.ts` lists them now (checked against the strings in
  `tests/voice-pipeline.test.ts`) and both have clips.
- [x] Control names left the spoken text: `laub.k3.x.hanne_pforte`, `laub.k3.x.jost`,
  `laub.k3.x.strohmann_2`, `laub.k4.x.kuppe_2`, `laub.k4.x.rueckwaerts`, `laub.k4.x.ruhe`,
  `laub.k4.x.grau_2` and `laub.bark.lantern_low.03` no longer say „E“ or „Q“ (the on-screen prompts
  carry the key). `laub.k1.flug` keeps „Taste 1“ on purpose: the story system swaps in the live
  binding or the touch wording, and the spoken clip names the default key.
- [x] Ending and epilogue text, rewritten against `content/bible/06-enden.md` and voiced:
  `epilog.vermessung.{1,2,3,offen}` now tell the Führung (the old „Im November vermaß ich“ frame
  belonged to the retired surveyor prologue; the three deeds keep their old-save flags, the default
  line is „Ich war auf einer Führung. Das Reh habe ich fotografiert, den Rest habe ich mir gemerkt.“),
  `epilog.objekt.{tuergriff,dukat,uhr,nichts}.keep` and `epilog.objekt.uhr.burn` say Rucksack instead of
  Schublade or Haus (the keep ending carries Chronik and Bussole in the rucksack). Also voiced:
  `marlene.end.morgen` (dawn at the Quelle, no overnight stay in the current text) and
  `marlene.end.behalten` (the current text no longer places the horn in the Bauwagen), the party lines
  `jostd.end.*`, `solld.end.nach`.
- Left as murmur on purpose, with reasons: the five credit-spotlight lines `jostd.fest`, `solld.fest`,
  `mats.fest.*` (the credits plan holds each spotlight 3.75 s and `tests/party.test.ts` requires the clip
  plus the display time to fit; the clips ran 2.1 to 2.8 s plus 2.4 s display time), `jost.end.keep`
  (a handwritten note signed by Jost, not speech), `marlene.k4.ruf` (override and subtitle differ),
  `soll.k3.05` (addresses a surveyor), the Mannlich quotations (held until 1 Jan 2027, PRD Q-10) and the
  tour walk lines `solld.t.*`, `jostd.t.*`, `mats.t.*` (demo path, separate change).

### Casting round 2 (2026-12-15, agent on the owner's delegation, picks by objective metrics)

Written description plus seed only, no reference, no real person. Candidates were rendered through
`run_batch.sh` (heavy lock) and ranked on F0 (parselmouth), whisper-large-v3-turbo WER, characters per second,
tail, longest pause, and the z-scored MFCC 1-12 distance to every cast voice (clip means over up to 30
production clips per speaker; median between-voice distance in the cast 4.16, 10th percentile 3.07).

| Role | Pick | F0 Hz | WER | Nearest cast voices (distance) | Why |
| --- | --- | ---: | ---: | --- | --- |
| Old Jost (`pikeur`, `jost.k4.01` to `09`, `stimme`) | `kq014b-jostalt-s8101` | 86 | 0.06 | diener 3.15, gaertner 3.8, laub 5.16 | The only one of three seeds that sounds old: the other two were 176 Hz (female range) and 260 Hz (a boy, 2.25 from the young Jost). The 0.06 is „bin's“ heard as „Just“. Same character, fifty years on, so deep and slow rather than close to the boy's MFCC (7.3). |
| `hanned` (Hanne Matz, mother) | `kq014b-hanned-s8202` | 118 | 0.00 | hanne 3.69, gaertner 3.79 | The other seed was 94 Hz (male range). |
| `peterd` (Peter Matz, 15) | `kq014b-peterd-s8302` | 142 | 0.09 | solld 3.31, laub 3.42 | Natural pace (14.6 cps), no tail; the other seed sat 2.58 from the gardener voice. |
| `liesed` (Liese Wendling) | `kq014b-liesed-s8402` | 150 | 0.07 | gaertner 3.55, soll 4.04 | The other seed was 88 Hz (male range). |
| `mannd` (Christian Mann) | `kq014b-mannd-s8502` | 156 | 0.11 | solld 2.93, gaertner 3.16 | Four seeds, all with WER 0.11 to 0.17 (the ASR writes „habe“ for „hab“); this one has the shortest pause and a natural pace. |
| `herzogd` (Carl Herzog) | `kq014b-herzogd-s8603` | 114 | 0.00 | diener 2.94, gaertner 3.22 | Four seeds; the first two sat 2.3 and 2.9 from the servants, this one has the retired dealer's rough voice and the best separation with WER 0. |

Mapped without a new voice: `schuegens` uses the guards' voice (a Leibjäger's sourced paraphrase, M1910 p. 422 f.)
and `pfeffel` the household voice (one urgent official paraphrase, p. 423). `esebeck`, `landremont` and
`herzog` quote Mannlich verbatim and stay on hold with the other Mannlich quotations (PRD Q-10, 1 Jan 2027).
`stimme` („Leg dich hin.“) uses old Jost's voice: the finale reveals that it is him. The `jost.k4.*` lines now
carry the speaker `pikeur` (display name unchanged: „Jost“), so they take the old voice.
The credit spotlight lines of the modern doubles (`*.fest`) stay murmur, see the audit above.

ASR cannot judge `peter.k4.05` („Hü.“) and `echo.k3.fackel.03` („Ça ira!“), and a spoken-form override must keep
the subtitle's letters. They are accepted as takes if the duration (0.3 to 3 s) and loudness are sane and the take is
not noise, a tail or a repeat. This is a documented exception to the WER rule, nothing else.

Result: 24 lines voiced in this round (`jost.k4.01` to `09`, `pikeur` quest lines, `stimme`, the five doubles' „nach“ and
museum lines, `echo.k2.warnung.01` and `.05`, `peter.k4.05`, `echo.k3.fackel.03`); ASR WER 0.00 to 0.14 (the 0.14 are
spellings such as „Matthes“ → „Mattes“); `jost.k4.*` lines run 10 to 18 cps and every pause is capped at 0.45 s.
`peter.k4.05` („Hü.“, 0.38 s) and `echo.k3.fackel.03` („Ça ira!“, 1.9 s, ASR hears „Sa'ira“) are the documented
ASR exceptions: duration, peak (−5.5 and −2.5 dBFS) and the absence of tails were checked, nothing else can be.
`scripts/voice/audio.ts` `measureR128` now measures a clip shorter than 400 ms as a repeat: R128 reads such a
one-word bark as −70 LUFS and the processing gave it the +30 dB maximum gain (the first „Hü.“ take peaked at +2.8 dBFS).
Still murmur: the Mannlich quotations, `esebeck`, `landremont`, `herzog`, `soll.k3.05`, `marlene.k4.ruf`,
the spotlight `*.fest` lines, `jost.end.keep`, and the tour walk lines of `solld`, `jostd` and `mats`.
Soll and Liese are re-cast in the next change (their pair distances are measured there).

### Soll and Liese re-cast (measured 2026-12-15 on production clips)

Before: Soll to Liese 1.63 (the smallest pair in the cast), Soll to Hanne 2.14, Soll to the epilogue voice 2.10,
Liese to the epilogue voice 2.61, all well under the between-voice median of 4.16 (10th percentile 3.07); Liese was
confused with Peter in 18 % of clips. Cause: Soll (158 Hz) and Liese (173 Hz) sat in the women's F0 range with Hanne
(152 Hz) and the epilogue voice (174 Hz). Soll and Liese were re-cast (`kq014c-soll-s9104`, 172 Hz; `kq014c-liese-s9202`,
122 Hz, WER 0.00 both as candidates) and all 64 Soll, Liese and Frau lines were re-recorded.

After (z-scored MFCC 1 to 12 centroid distance, 40 clips per speaker): Soll to Hanne 3.31, Soll to Liese 3.09,
Soll to the epilogue voice 3.31, Liese to the epilogue voice 3.50, Liese to Peter 3.04, Liese to Hanne 3.76.
The smallest pair in the cast is now Gärtner to Mannlich (2.60). Leave-one-out clip classification: Soll 97.5 %,
Liese 100 %, Hanne 92.5 %, all others 95 to 100 %. Four lines were re-rolled (peak above −0.5 dBFS after encoding or
a real mis-hearing); the remaining WER flags are digits and compound spellings in the ASR transcript.
Liese now speaks lower than before: the laundress and the kitchen-yard „Frau“ keep one voice, as before.

### Demo path and clip audit (2026-12-15)

- The nine tour lines `solld.t.kastanie12`, `solld.t.walk.*`, `jostd.t.walk.*` and `mats.t.walk.*` are voiced (WER 0.00,
  −17.5 to −18.0 LUFS). The collector already saw them: they live in `tour.pack.json` and the tour story, so the
  gap was never generated, not missed. `tests/voice-demo-path.test.ts` now fails when a line of the tour, k1 or a
  `*.t.*` id spoken by a cast voice has no clip (exceptions: Mannlich's quotations, the `*.fest` spotlights).
- Audit of every clip (not `player.*`) for the short-clip loudness bug: only `peter.k4.05` (378 ms) was under the
  400 ms R128 gate and it was fixed before. A decoded-peak scan found six clips above −0.45 dBFS
  (`jost.k4.02` +0.14, `.06`, `.08`, `echo.k2.warnung.05`, `echo.k4.laub_1840.07`, `quest.q.k4.stellen.progress.0`).
  The Opus peak guard now lowers the encode by 0.2 dB steps until the decoded peak is −0.5 dBFS or lower; the six
  were re-encoded from their raw take (peaks −0.6 to −1.2 dBFS, −18.8 to −19.3 LUFS).
