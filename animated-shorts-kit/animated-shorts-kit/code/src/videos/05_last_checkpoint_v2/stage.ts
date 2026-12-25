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
  return [
    {who: 'kid', p: [-2.7, 0, step * 0.8], ry: Math.PI / 2, t, blink: true, expr: step > 0.5 ? 'worried' : 'scared', nod: 0.08},
    {who: 'sam', p: [2.4, 0, 0], ry: -Math.PI / 2, t, blink: true, expr: 'worried'},
  ];
}
