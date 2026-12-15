/**
 * The external demo plays the tour and „Der Hof“ (k1). Every line spoken there by a cast voice must have a clip;
 * a line that falls out of the collector or is never generated would play as a silent murmur. The few
 * deliberate exceptions are listed with the reason.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { collectLines, loadContent } from '../scripts/voice/lib.ts';

const REPO = resolve(__dirname, '..');
const read = (p: string) => JSON.parse(readFileSync(resolve(REPO, p), 'utf8'));

/** Not voiced on purpose: a credit-spotlight line must fit the party timing (see tests/party.test.ts). */
const MURMUR = /\.fest(\.|$)/;
/** Mannlich's lines quote his memoirs; they stay murmur until 1 Jan 2027 (PRD Q-10). */
const HELD = new Set(['mannlich']);
/** The tour's walk remarks (`*.t.*`) sit in the tour pack, which has no chapter of its own. */
const onDemoPath = (l: { id: string; chapter: string | null }) => l.chapter === 'tour' || l.chapter === 'k1' || /\.t\./.test(l.id);

describe('voice clips on the demo path (tour + k1)', () => {
  const manifest = read('public/voice/manifest.json').lines as Record<string, unknown>;
  const cast = new Set(Object.keys(read('scripts/voice/voices.json').speakers));
  const lines = collectLines(loadContent(resolve(REPO, 'content'))).filter((l) => onDemoPath(l) && cast.has(l.speaker) && l.speaker !== 'player' && !HELD.has(l.speaker) && !MURMUR.test(l.id));

  it('finds the tour walk remarks and the kastanie12 line', () => {
    const ids = new Set(lines.map((l) => l.id));
    for (const id of ['solld.t.kastanie12', 'solld.t.walk.hang-ruhe', 'jostd.t.walk.wind-hunde', 'mats.t.walk.quelle-wasser']) expect(ids.has(id), id).toBe(true);
  });

  it('has a clip for every such line', () => {
    expect(lines.filter((l) => !manifest[l.id]).map((l) => `${l.id} (${l.speaker})`)).toEqual([]);
  });
});
