/**
 * Mock-ups are drawn on a 580px-wide artboard and scaled with container
 * query units, so `u(12)` is "12px at full size" at any width.
 */
export const ARTBOARD = 580;
export const u = (px: number) => `${+((px / ARTBOARD) * 100).toFixed(3)}cqw`;
