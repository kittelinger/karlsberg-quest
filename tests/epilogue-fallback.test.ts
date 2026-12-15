import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => JSON.parse(readFileSync(new URL(`../content/${p}`, import.meta.url), 'utf8'));

describe('fallback epilogue', () => {
  it('keeps the object sentences in step with the endings pack (the pack wins at runtime)', () => {
    const pack = read('packs/enden.pack.json') as { dialogue: { id: string; text_de: string }[] };
    const text = new Map(pack.dialogue.map((l) => [l.id, l.text_de]));
    const story = read('story/05-enden.story.json') as { epilogue: { object: { text: Record<string, Record<string, string>> } } };
    for (const [value, byEnding] of Object.entries(story.epilogue.object.text))
      for (const [ending, sentence] of Object.entries(byEnding)) expect(sentence, `${value}.${ending}`).toBe(text.get(`epilog.objekt.${value}.${ending}`));
  });
});
