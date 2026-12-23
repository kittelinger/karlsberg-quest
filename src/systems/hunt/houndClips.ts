/**
 * The hounds' generated voices (public/sfx/hounds/, credited in LICENSES.json `sounds`): fetched and
 * decoded once, when the first hunt starts. Until a clip is there, and when it cannot be loaded at
 * all, `take()` returns null and the caller plays its synthesised voice.
 */
import type { AudioManager } from '../../audio/audio';
import { opusPlayable } from '../story/dialogue/voiceManifest';

export type HoundClip = 'bark' | 'howl' | 'growl' | 'sniff';

/** Takes per voice: `<name>-<1..n>.webm` (Opus), with an .m4a (AAC) of each for browsers without it. */
export const HOUND_CLIPS: Readonly<Record<HoundClip, number>> = { bark: 4, howl: 2, growl: 2, sniff: 1 };

/** Opus support, probed with an <audio> element (none outside a browser). */
function probeOpus(): boolean {
  if (typeof Audio === 'undefined') return false;
  const a = new Audio();
  return opusPlayable((t) => a.canPlayType(t));
}

export class HoundClips {
  private readonly buffers: Record<HoundClip, AudioBuffer[]> = { bark: [], howl: [], growl: [], sniff: [] };
  /** The take each voice played last, so that two in a row differ. */
  private readonly last: Partial<Record<HoundClip, AudioBuffer>> = {};
  private started = false;

  constructor(
    private readonly am: Pick<AudioManager, 'ctx' | 'unlocked'>,
    private readonly base: string = import.meta.env.BASE_URL,
    private readonly fetchFn: typeof fetch = (...a) => fetch(...a),
    private readonly opus: () => boolean = probeOpus,
  ) {}

  /** Start loading (once; a no-op while audio is locked). Settles when every clip is in or given up. */
  async load(): Promise<void> {
    const ctx = this.am.ctx;
    if (this.started || !ctx || !this.am.unlocked) return;
    this.started = true;
    const exts = this.opus() ? ['webm', 'm4a'] : ['m4a'];
    const names = (Object.keys(HOUND_CLIPS) as HoundClip[]).flatMap((kind) =>
      Array.from({ length: HOUND_CLIPS[kind] }, (_, i) => ({ kind, file: `${kind}-${i + 1}` })));
    await Promise.all(names.map(async ({ kind, file }) => {
      for (const ext of exts) {
        try {
          const res = await this.fetchFn(`${this.base}sfx/hounds/${file}.${ext}`);
          if (!res.ok) continue;
          this.buffers[kind].push(await ctx.decodeAudioData(await res.arrayBuffer()));
          return;
        } catch {
          // offline or not decodable here: the next format, then the synthesised voice
        }
      }
    }));
  }

  /** A random take of this voice, or null while there is none. */
  take(kind: HoundClip): AudioBuffer | null {
    const all = this.buffers[kind];
    const fresh = all.length > 1 ? all.filter((b) => b !== this.last[kind]) : all;
    const b = fresh[Math.floor(Math.random() * fresh.length)] ?? null;
    if (b) this.last[kind] = b;
    return b;
  }
}
