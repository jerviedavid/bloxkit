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

export const smooth = (a: number, b: number, t: number) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const movement = (a: number, b: number, t: number) =>
  smooth(a, a + 0.18, t) * (1 - smooth(b - 0.18, b, t));

export function bridgeState(f: number) {
  const t = f / 30;
  const firstStep = smooth(5.5, 6.1, t) * (1 - smooth(9.4, 10, t));
  const secondStep = smooth(40, 40.7, t) * (1 - smooth(43.2, 43.8, t));
  const step = t < 12 ? firstStep : t >= 38 && t < 48 ? secondStep : 0;
  const firstRelease = smooth(5.95, 6.6, t) * (1 - smooth(9.8, 10.3, t));
  const secondRelease = smooth(40.5, 41.3, t) * (1 - smooth(43.6, 44.1, t));
  const lock = smooth(72, 73, t);
  let extension = 1;
  if (t < 12) extension = 1 - firstRelease;
  else if (t < 28) extension = 0;
  else if (t < 29) extension = smooth(28.6, 29, t);
  else if (t < 48) extension = 1 - secondRelease;
  return {step, extension: Math.max(extension, lock), lock};
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30, {step} = bridgeState(f);
  let maxX = -2.7, maxZ = step * 0.8, maxRy = Math.PI / 2;
  let kaiX = 2.4, kaiZ = 0, kaiRy = -Math.PI / 2;
  let maxDistance = 0, kaiDistance = 0, maxStride = 0, kaiStride = 0;
  if (t < 12) {
    const turnOut = smooth(5.2, 5.5, t) * (1 - smooth(6.1, 6.4, t));
    const turnBack = smooth(9.4, 9.5, t) * (1 - smooth(10, 10.3, t));
    maxRy = Math.PI / 2 * (1 - turnOut + turnBack);
    maxDistance = 0.8 * (smooth(5.5, 6.1, t) + smooth(9.4, 10, t));
    maxStride = Math.max(movement(5.5, 6.1, t), movement(9.4, 10, t));
  } else if (t < 28) {
    const a = smooth(12.4, 18.3, t), b = smooth(12.6, 19, t);
    maxX = -6.2 + 2.8 * a; maxZ = 0.5;
    kaiX = -7.2 + 3.6 * b; kaiZ = -0.8; kaiRy = Math.PI / 2;
    maxDistance = 2.8 * a; kaiDistance = 3.6 * b;
    maxStride = movement(12.4, 18.3, t); kaiStride = movement(12.6, 19, t);
  } else if (t < 38) {
    const a = smooth(28, 29, t), b = smooth(30, 36.5, t);
    maxX = -3.4 + 0.7 * a; maxZ = 0.5 * (1 - a);
    kaiX = -3.6 + 6 * b; kaiZ = -0.8 * (1 - smooth(31.7, 32.7, t)); kaiRy = Math.PI / 2;
    maxDistance = 0.86 * a; kaiDistance = 6 * b;
    maxStride = movement(28, 29, t); kaiStride = movement(30, 36.5, t);
  } else if (t < 48) {
    const turnOut = smooth(39.7, 40, t) * (1 - smooth(40.7, 41, t));
    const turnBack = smooth(43.2, 43.3, t) * (1 - smooth(43.8, 44.1, t));
    maxRy = Math.PI / 2 * (1 - turnOut + turnBack);
    maxDistance = 0.8 * (smooth(40, 40.7, t) + smooth(43.2, 43.8, t));
    maxStride = Math.max(movement(40, 40.7, t), movement(43.2, 43.8, t));
  } else if (t < 68) {
    const a = smooth(49.5, 51, t);
    kaiX = 2.4 + 0.65 * a; kaiZ = 0.45 * a;
    kaiRy = Math.PI / 2 - Math.PI * smooth(56.5, 58, t) - Math.PI / 2 * smooth(67, 68, t);
    kaiDistance = 0.8 * a; kaiStride = movement(49.5, 51, t);
  } else {
    const a = smooth(68.3, 70, t), b = smooth(79, 85, t), reunion = smooth(83.5, 85, t);
    kaiX = 3.05 + 0.65 * a - 0.55 * reunion;
    kaiZ = 0.45 - 1.1 * a + 0.5 * reunion;
    kaiRy = -Math.PI * (1 - smooth(84.5, 85.5, t));
    kaiDistance = Math.hypot(0.65, 1.1) * a + Math.hypot(0.55, 0.5) * reunion;
    kaiStride = Math.max(movement(68.3, 70, t), movement(83.5, 85, t));
    maxX = -2.7 + 4.85 * b; maxZ = 0.35 * smooth(84, 85, t);
    maxRy = Math.PI / 2 * (1 - smooth(85, 86, t));
    maxDistance = 4.85 * b; maxStride = movement(79, 85, t);
  }
  const hand = smooth(70, 71, t) * (1 - smooth(74, 75, t));
  const concerned = (t >= 5.9 && t < 10) || (t >= 40.5 && t < 44) || (t >= 54 && t < 73);
  return [
    {who: 'kid', p: [maxX, 0, maxZ], ry: maxRy, t, blink: true, ikWalk: true,
      walk: maxDistance / 0.5, stepLen: 0.5, stride: maxStride,
      expr: t >= 85 ? 'smile' : step > 0.5 ? 'wow' : t >= 48 && t < 73 ? 'sad' : 'worried',
      nod: t >= 58 && t < 68 ? 0.22 : 0.08},
    {who: 'sam', p: [kaiX, 0, kaiZ], ry: kaiRy, t, blink: true, ikWalk: true,
      walk: kaiDistance / 0.48, stepLen: 0.48, stride: kaiStride,
      expr: t >= 78 ? 'smile' : concerned ? 'scared' : 'worried',
      hands: {l: {at: [3.15, 1.02, -1.03], palm: [0, 0, -1]}, space: 'world', k: hand}},
  ];
}
