import { describe, expect, it } from 'vitest';
import { TITLE_BIAS_MAX_PITCH, TITLE_BIAS_MAX_YAW, titleBias } from '../src/ui/titleFraming';

const tanV = Math.tan((70 * Math.PI) / 360);

describe('title backdrop framing', () => {
  it('turns the view so the avatar stands right of a side card (1280x800)', () => {
    const card = { left: 60, right: 585, top: 150, bottom: 575 };
    const b = titleBias(-0.12, -0.45, card, 1280, 800, tanV, 1.6);
    expect(b.pitch).toBe(0);
    expect(b.yaw).toBeGreaterThan(0.1);
    expect(b.yaw).toBeLessThanOrEqual(TITLE_BIAS_MAX_YAW);
  });

  it('leaves a view alone when the avatar is already clear', () => {
    expect(titleBias(0.1, -0.4, { left: 40, right: 400, top: 100, bottom: 500 }, 1920, 1080, tanV, 16 / 9)).toEqual({ yaw: 0, pitch: 0 });
    expect(titleBias(0, -0.5, { left: 10, right: 430, top: 70, bottom: 225 }, 844, 390, tanV, 844 / 390)).toEqual({ yaw: 0, pitch: 0 });
  });

  it('lowers the avatar below a card that spans a phone landscape screen', () => {
    const b = titleBias(0, -0.1, { left: 10, right: 800, top: 70, bottom: 225 }, 844, 390, tanV, 844 / 390);
    expect(b.yaw).toBe(0);
    expect(b.pitch).toBeGreaterThan(0);
    expect(b.pitch).toBeLessThanOrEqual(TITLE_BIAS_MAX_PITCH);
  });

  it('ignores a missing or broken card', () => {
    expect(titleBias(0, 0, { left: 0, right: 0, top: 0, bottom: 0 }, 1280, 800, tanV, 1.6)).toEqual({ yaw: 0, pitch: 0 });
    expect(titleBias(Number.NaN, 0, { left: 1, right: 2, top: 1, bottom: 2 }, 1280, 800, tanV, 1.6)).toEqual({ yaw: 0, pitch: 0 });
  });
});
