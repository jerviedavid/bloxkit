type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-4.5, -1.5, -0.4, -0.03, -1.5, 1.5, 'start platform'],
  [-9, -4.5, -0.4, -0.03, -1.5, 1.5, 'course runway'],
  [1.5, 4.5, -0.4, -0.03, -1.5, 1.5, 'finish platform'],
];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
