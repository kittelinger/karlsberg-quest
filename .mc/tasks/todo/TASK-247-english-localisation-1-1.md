---
id: TASK-247
aliases:
- TASK-247
title: English localisation for 1.1
slug: english-localisation-1-1
status: todo
priority: 3
owner: ''
projects: []
customers: []
tags:
- i18n
- release
sprint: ''
milestone: '1.1'
depends_on: []
due_date: ''
created: 2026-12-15
updated: 2026-12-15
---

# English localisation for 1.1

Decided 2026-12-15 (PRD D-013, Q-7): version 1.0.0 (1 Jan 2027) is German-only. English follows in
1.1. This task holds the plan. Nothing here blocks 1.0.

Why it moved: the PRD cut order puts English right after voice acting; all voice acting is German
and was only just finished; a rushed translation of all story, quest and codex text in the last two
weeks is a quality risk; the setting and first audience are regional.

## Plan

- [ ] Scope and inventory: count the strings (`src/i18n/de.ts`, `src/i18n/de.content.ts`,
  `src/systems/story/strings.ts`, `content/story`, `content/quests`, `content/packs`, `content/party`,
  the tour narration, `index.html`), and list what must stay German on purpose (place names,
  period quotes, the Mannlich echoes).
- [ ] Locale plumbing: widen `Locale` in `src/i18n/index.ts`, a language setting kept with the
  other settings, a `?lang=` URL flag, `<html lang>`, fallback to German per key.
- [ ] Content pipeline: decide how story, quest and codex JSON carry a second language (sibling
  files or per-field text), extend `content/schema` and the validators, keep the fiction/fact
  labels and source lines in sync.
- [ ] Translation: UI first, then the tour and chapters 1 to 4, the quests, the codex, the endings
  and the credits. Keep the tone rules (PRD §4.4). The Mannlich quotes (Q-10) need their own
  approach: quote the German original or translate from it.
- [ ] Review: a native-speaker read of all text and a historian check of facts and terms (Q-8).
- [ ] Voice: German voices with English subtitles by default; new English clips only if wanted.
  Subtitles must follow the language setting. The `public/voice/` size budget (warn 60 / fail 80
  MB) applies.
- [ ] Tests: key parity between languages, a subtitle and voice-line test per language, an e2e spec
  that plays the tour in English, text-overflow checks on the HUD and the touch layout.
- [ ] Docs and release: README and landing page in English, PRD changelog row, release as 1.1.0.
