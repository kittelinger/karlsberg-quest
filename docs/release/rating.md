# Rating self-check: draft answers for IARC and USK

**Status: DRAFT for the owner, written 2026-12-15 by an agent. Nothing has been submitted.** The
IARC questionnaire and any USK step need the owner's account (and, for the Google Play, Microsoft
or Nintendo storefront questionnaires, a store listing). This page collects the facts so the
owner can answer each question in a few minutes and check the result. The answers are the agent's
reading of the shipped game at `main` (7dbe8f5), not legal advice. Every row cites where to
check it.

Links: PRD [§1.2](../PRD.md) and Q-2 (rating target 16+), [RELEASE.md](../RELEASE.md),
[TASK-202](../../.mc/tasks/todo/TASK-202-person-release-checks.md).

## 1. What the game is (for the free-text boxes)

A German-language, single-player, first/third-person action RPG for the browser, set on the real
Karlsberg near Homburg. The player joins a guided tour, then travels between five eras (today,
1789, February 1793, July 1793, 1796). Quests, real-time melee fights against **invented spectral
creatures**, a hunt by a ghostly hound pack, and a 90-second escape from the burning palace on
28 July 1793. Grim tone, gallows humour aimed at power and bureaucracy. Free, open source, no
accounts, no online features. Sources: [README](../../README.md), [PRD §1](../PRD.md).

## 2. Answers by topic

| Topic | Draft answer | Evidence |
| --- | --- | --- |
| **Violence: against humans** | None as gameplay. The player never fights a person. No enemy stands for a real person or victim. Violence against people is implied in story text only (a fatal accident at the 1785 fireworks, unpaid workers, looting, the 1793 flight). | `src/rpg/enemies.ts` header ("everything here is fiction and spectral … No enemy stands for a real person"); PRD §1.3 non-goals, §4.4 rules 1 and 4; content note `story.warning.body1` in `src/systems/story/strings.ts` ("Gewalt gegen Menschen wird angedeutet. Blut ist nicht zu sehen.") |
| **Violence: fantasy / creatures** | Yes, repeated melee and ranged combat with a staff and the lantern's Bannlicht against 15 enemy types (mist balls, will-o'-the-wisps, hounds of smoke, paper "Mahnbriefe", grit, ash, ice, the ledger "Schuldbuch", a spectral rider, a straw man, a stone breaker). Attacks are telegraphed, hit-stop and knockback are the feedback. The enemies are not human and not realistic animals; the hound pack is a threat the Bannlicht scatters, not a target. | `src/rpg/enemies.ts` (roster, attacks, `dissolve`), [ACTION-RPG.md](../ACTION-RPG.md), PRD D-008 |
| **Blood and gore** | None. Enemies dissolve into mist, sparks, smoke, ash, paper or grit. Nothing bleeds. Death is implied, heard or found afterwards. | `src/rpg/enemies.ts` header; PRD §4.4 rule 4; `story.warning.body1` |
| **Death of the player** | A "knockout": the player is carried back or retries at a checkpoint. No death animation, no gore. | [ACTION-RPG.md](../ACTION-RPG.md); TASK-202 (knockout and retry checks) |
| **Animals** | The menagerie animals (jaguar, dromedaries, cassowary) are calmed, never hurt. The deer photo scene is photography only. The spectral hounds are enemies of the hunt, not real animals. | `src/rpg/enemies.ts` header; PRD §1.3 |
| **Fear / horror** | Yes, mild to moderate: scary moments, a ghostly pursuit at night, fog, a screaming horn, the palace fire. Sustained dread is allowed, jump scares at real victims are not. | `story.warning.body1`; PRD §1.2, §4.4 |
| **Fire and the Festsaal** | The July 1793 palace fire is a timed escape with a smoke gauge ("Rauch"), crouching to clear breath, and a choice in the Festsaal. No burning people are shown. The real victims of 1785 and 1945 are never monsters or puzzles. Reduced flash and reduced motion settings exist, the gentle mode thins the smoke. | `story.warning.body1` ("eine Szene in einem brennenden Gebäude"); PRD changelog 2026-12-09 "July fire", §4.4 rule 1; `src/i18n/de.ts` (`settings.gentle.help`, `settings.reducedFlash`, `settings.reducedMotion`) |
| **Distressing themes** | Poverty, unpaid labour, debt, a fatal accident (1785), looting, destruction, flight. Told as history with sources; fiction is labelled in the codex. | `story.warning.body1`; `content/bible/00-overview.md`; `docs/design/tour/sources.md` |
| **Language / profanity** | Mild only. Period German with archaic interjections ("Fluch" appears as a story word, the strongest hit for `verdammt` is a single mild use). No sexual or slur language found. Re-grep before submitting. | `grep -rn -i "verdammt\|scheiß\|Hure" content src/i18n` (checked 2026-12-15: one `verdammt`, no others); `content/story/*.json`, `content/quests/*.json`, `content/packs/*.json` |
| **Sexual content / nudity** | None. | PRD §1.3; no such assets in `public/assets/LICENSES.json` |
| **Alcohol, drugs, tobacco** | No use is depicted or encouraged. Mulled wine and a children's punch pot stand at the closing party, "nobody gets drunk", no brand on cups or pots. A historic cabinet of "Pfeifenköpfe" is mentioned in a quoted 18th-century travel text. **One thing to decide before submission:** the 24 hidden collectible bottles carry a text-only label of a real regional beer as a swappable placeholder, and the owner note says "replace or license before any public release". An IARC reviewer may count a real beer brand as alcohol reference. See "Open points". | `content/bible/06-enden.md` (party, no alcohol shown); `content/packs/codex.pack.json` (Pfeifenköpfe quote); `content/collectibles/flaschen.json` (`label.placeholder`, `fallback`); RELEASE.md §4 (label swap) |
| **Gambling** | None. No real or simulated gambling, no loot boxes, no random paid rewards. Loot drops are earned in play and cost nothing. | PRD §1.3 ("no currency, no shop, no crafting"); `src/rpg/items.ts` |
| **Purchases** | None. Free, no ads, no currency, no shop, no real-money items, no subscriptions, no paid unlocks. | PRD §1.3; README ("free, open-source") |
| **User interaction** | Single-player. No chat, no user-generated content shared with others, no multiplayer, no accounts, no location sharing, no social features, no links to unmoderated content from inside the game (the credits and licence screens link to licence and source pages). | PRD §1.3 (non-goals: multiplayer, accounts, servers); `grep` for network calls below |
| **Data and privacy** | Progress, settings, notes and photos stay in the browser (`localStorage` with the prefix in `src/core/save.ts`; IndexedDB for photos in `src/systems/photo/store.ts` and notes in `src/systems/notes/store.ts`). The only network requests are fetches of the game's own static files (data, assets, voice clips, `LICENSES.json`). No analytics, no tracking, no third-party scripts, no cookies set by the game. The page is hosted on GitHub Pages, which, like any host, sees ordinary request metadata. | `src/core/save.ts`, `src/systems/photo/store.ts`, `src/data/loader.ts`, `src/assets/loader.ts`, `src/systems/story/dialogue/voiceClips.ts`; `grep -rn "fetch(" src` shows only those; no hits for `sendBeacon`, `WebSocket`, `XMLHttpRequest` |
| **Real-world location / safety** | The map is a game map of a public forest. No real-world location mode, no instructions to dig or detect metal, unexploded ordnance appears only as a warning. | PRD §1.3, §4.4 rule 6 |
| **Photosensitivity** | "Weniger Lichtblitze" and "Weniger Bewegung" settings exist; the content note and the fire scene use them. | `src/i18n/de.ts`; PRD changelog "Motion and keyboard accessibility (TASK-032)" |
| **Accessibility** | Subtitles for all spoken lines, remappable keys, gentle mode, reduced motion and flash, touch controls. Not a rating item, useful in the store text. | PRD §7 (accessibility), `src/i18n/de.ts` |

## 3. Expected rating, with reasoning

- **IARC (generic and regional, which maps to PEGI 12 / ESRB Teen / USK 12 or 16):** the
  questionnaire counts fantasy violence against non-human creatures, mild fear and a themed
  fire. With "no blood, no realistic violence against humans, no gambling, no purchases, no user
  interaction" the usual outcome is **PEGI 12 / ESRB Teen (10+ with mild fantasy violence is
  possible) / USK 12**. Answering "Does the game contain frightening content" with yes
  (a pursuit and a burning building) can lift PEGI to 12 or 16. The expected range is **USK 12,
  at most USK 16**.
- **USK:** a free browser game is not rated by the USK in a test. Since the rating is voluntary
  online, the practical route is the IARC questionnaire, which issues USK for
  participating storefronts. For a self-hosted page the legal duty (JMStV) is a rating or a
  technical youth-protection measure for content that could impair minors; a game this tame is
  below that threshold on the facts above, but the owner decides (PRD Q-2, risk table row
  "German youth-protection rules").
- **The game's own label stays 16+.** The PRD target is 16+ (D-001), and the in-game content note
  says "16+" (`story.warning.age`). That is a design choice for tone and audience, stricter than
  the expected IARC result. If the questionnaire returns USK 12, either keep the in-game note as
  an audience recommendation ("empfohlen ab 16") or lower it; that is an owner decision and
  should be made once, before the press kit and landing page quote an age. This draft does not
  change it.

## 4. Open points for the owner

1. **Submit the questionnaire** (iarc coalition site via a participating storefront) with the
   answers above; record the result and certificate here and in TASK-246 or TASK-202.
2. **The bottle label.** `content/collectibles/flaschen.json` still has the real beer label as a
   placeholder with the note "replace or license before any public release". Decide before
   1 Jan: ship the fallback label ("Quellwasser / Probe") or have the permission in writing.
   Do this before answering the alcohol question.
3. **Age statement.** Keep "16+" in game, or align to the questionnaire result (section 3).
4. **JMStV.** Decide whether a rating label or a youth-protection measure on the landing page is
   wanted for a free browser game (PRD Q-2).
5. **Re-check** the language grep and the network grep above on the release candidate.
