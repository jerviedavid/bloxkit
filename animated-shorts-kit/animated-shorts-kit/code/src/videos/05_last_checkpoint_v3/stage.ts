import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(_f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}

const smooth = (a: number, b: number, t: number) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

export function bridgeState(f: number) {
  const t = f / 30;
  const step = smooth(4.2, 4.9, t) * (1 - smooth(7.5, 8.0, t));
  const released = smooth(4.8, 5.7, t) * (1 - smooth(7.9, 8.3, t));
  return {step, extension: 1 - released};
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const {step} = bridgeState(f);
  const outward = smooth(4.2, 4.35, t) * (1 - smooth(4.75, 4.9, t));
  const returning = smooth(7.5, 7.6, t) * (1 - smooth(7.9, 8.0, t));
  const turnOut = smooth(3.9, 4.2, t) * (1 - smooth(5, 5.3, t));
  const turnBack = smooth(7.5, 7.55, t) * (1 - smooth(8, 8.3, t));
  const distance = 0.8 * (smooth(4.2, 4.9, t) + smooth(7.5, 8.0, t));
  return [
    {who: 'kid', p: [-2.7, 0, step * 0.8], ry: Math.PI / 2 * (1 - turnOut + turnBack), t, blink: true,
      walk: distance / 0.5, stepLen: 0.5, stride: Math.max(outward, returning), ikWalk: true,
      expr: step > 0.5 ? 'wow' : 'worried', nod: 0.08 + 0.08 * step, lean: 0.05 * step},
    {who: 'sam', p: [2.4, 0, 0], ry: -Math.PI / 2, t, blink: true,
      expr: t >= 5.3 && t < 8 ? 'scared' : 'worried',
      nod: t >= 5.3 && t < 8 ? 0.12 : 0.03, arms: {flex: 0.3, abd: 0.2, elbow: 0.6, k: t >= 5.3 && t < 8 ? 0.65 : 0}},
  ];
}
