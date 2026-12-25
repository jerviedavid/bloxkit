import {WORDS} from './words';
export const FPS = 30;
export const OLD_TOTAL = 2700;
export {WORDS};
export const CAPS: [number, number][] = WORDS.map((_, i) => [i, i]);
export const SHOT_REAL: Record<string, number> = {
  plate: 0, friend: 0.9, bridge: 2, testfoot: 5, testbridge: 6.1, reaction: 7.5, restore: 9.2,
  race: 12, racing: 15, arrival: 18, sign: 20, reading: 23, decision: 26,
  press: 28, crossing: 30, halfway: 33, finished: 36,
  stuck: 38, retry: 40, gap: 41.5, return: 43.5, maxalone: 45.5,
  kai: 48, solo: 50.8, hesitation: 54, maxsad: 58, kaisad: 62, apart: 66,
  search: 68, flag: 70, switch: 72, locked: 74.5,
  waiting: 78, reunion: 79.5, crossingback: 82, together: 85, ending: 88,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([name, time]) => [name, Math.round(time * FPS)]),
);
export const WORDS_REAL = WORDS;
export const END_REAL = 90;
export const VOICE_END = 90;
export const WARP: [number, number][] = [[0, 0], [90, 90]];
export const warp = (t: number) => t;
