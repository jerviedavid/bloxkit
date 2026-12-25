export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [
  ['My', 0, 0.2], ['best', 0.2, 0.5], ['friend', 0.5, 0.72],
  ['reached', 0.72, 1.1], ['the', 1.1, 1.26], ['finish.', 1.26, 1.54],
  ['I', 2.08, 2.18], ['was', 2.18, 2.28], ['still', 2.28, 2.5],
  ['holding', 2.5, 2.82], ['up', 2.82, 2.96], ['the', 2.96, 3.08], ['bridge.', 3.08, 3.3],
  ['One', 3.9, 4.32], ['foot', 4.32, 4.5], ['off', 4.5, 4.64], ['this', 4.64, 4.84], ['button,', 4.84, 5.1],
  ['and', 5.38, 5.62], ['the', 5.62, 5.72], ['bridge', 5.72, 5.94], ['vanished.', 5.94, 6.28],
  ['I', 6.76, 6.96], ['knew,', 6.96, 7.18], ['because', 7.18, 7.52], ["I'd", 7.52, 7.72], ['already', 7.72, 7.96], ['tried.', 7.96, 8.26],
];
export const CAPS: [number, number][] = WORDS.map((_, i) => [i, i]);
export const SHOT_START: Record<string, number> = {plate: 0, friend: 27, finish: 60, flashback: 117, bridge: 147, reaction: 192, restore: 225};
export const SHOT_REAL: Record<string, number> = {plate: 0, friend: 0.9, finish: 2, flashback: 3.9, bridge: 4.9, reaction: 6.4, restore: 7.5};
export const WORDS_REAL = WORDS;
export const END_REAL = 10;
export const VOICE_END = 10;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
