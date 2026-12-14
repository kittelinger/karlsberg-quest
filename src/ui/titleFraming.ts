/**
 * Title backdrop framing (demo rehearsal, TASK-246): the card sits at the left (or across the top on a
 * phone in landscape) and used to cover the avatar's head and shoulders. The title camera turns a
 * little so the avatar's head stands clear of the card. Pure; boot.ts applies the angles.
 */
export interface TitleRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Most the view may turn for this (rad). */
export const TITLE_BIAS_MAX_YAW = 0.4;
export const TITLE_BIAS_MAX_PITCH = 0.4;
/** Clear space between the card and the avatar's head (normalised screen units, −1 … 1). */
const MARGIN_X = 0.3;
const MARGIN_Y = 0.12;

/**
 * Extra camera yaw (turn left, rad) and pitch (look up, rad) that put the avatar's head (normalised
 * screen position headX, headY; −1 … 1, y up) beside or below the card. `tanV` is the tangent of
 * half the vertical fov, `aspect` width / height; `vw`, `vh` the viewport in pixels.
 */
export function titleBias(headX: number, headY: number, card: TitleRect, vw: number, vh: number, tanV: number, aspect: number): { yaw: number; pitch: number } {
  const none = { yaw: 0, pitch: 0 };
  if (!(vw > 0 && vh > 0 && tanV > 0 && aspect > 0 && Number.isFinite(headX + headY + card.left + card.right + card.top + card.bottom))) return none;
  if (card.right <= card.left || card.bottom <= card.top) return none;
  const right = (2 * card.right) / vw - 1;
  const bottom = 1 - (2 * card.bottom) / vh;
  const left = (2 * card.left) / vw - 1;
  const top = 1 - (2 * card.top) / vh;
  // the avatar's head is under (or behind) the card: its column and its height both meet it
  const overlapsX = headX > left - 0.12 && headX < right + MARGIN_X;
  const overlapsY = headY < top + 0.1 && headY > bottom - 0.15;
  if (!overlapsX || !overlapsY) return none;
  if (card.right <= 0.6 * vw) {
    // a card at the side: turn the view so the avatar stands to its right
    const dx = right + MARGIN_X - headX;
    return { yaw: Math.min(TITLE_BIAS_MAX_YAW, Math.max(0, Math.atan(dx * tanV * aspect))), pitch: 0 };
  }
  // a card across the width: lower the avatar below it
  const dy = headY - (bottom - MARGIN_Y);
  return { yaw: 0, pitch: Math.min(TITLE_BIAS_MAX_PITCH, Math.max(0, Math.atan(dy * tanV))) };
}
