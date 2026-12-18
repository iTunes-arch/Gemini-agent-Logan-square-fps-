// Player presentation helpers, with no dependencies or per-frame DOM writes.
export function stickResponse(ratio) {
  const travel = Math.max(0, Math.min(1, (ratio - .10) / .90));
  return travel * (.65 + .35 * travel);
}
export function travelSteps(dx, dz) {
  return Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / .11));
}
export function motionPreset(id) {
  if (id === 'steady') return {bob:.08, roll:0, pulse:0, landing:.18};
  if (id === 'immersive') return {bob:1, roll:1, pulse:1, landing:1};
  return {bob:.48, roll:.55, pulse:.48, landing:.62};
}
export function catchStepOffset(offset, rise, dt) {
  if (!Number.isFinite(rise) || Math.abs(rise) > .26) return 0;
  return Math.max(-.12, Math.min(.12, (offset - rise) * Math.exp(-dt * 21)));
}
