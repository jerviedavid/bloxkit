import {writeFileSync} from 'node:fs';

const output = process.argv[2];
if (!output) throw new Error('Usage: node soundtrack.mjs <new-output.wav>');
const rate = 24000;
const samples = rate * 10;
const data = Buffer.alloc(44 + samples * 2);
data.write('RIFF', 0); data.writeUInt32LE(data.length - 8, 4); data.write('WAVEfmt ', 8);
data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
data.writeUInt32LE(rate, 24); data.writeUInt32LE(rate * 2, 28);
data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34); data.write('data', 36);
data.writeUInt32LE(samples * 2, 40);

const notes = [330, 392, 440, 392, 294, 349, 392, 330];
const events = [4.85, 5.1, 5.35, 7.95, 8.2];
let seed = 1234567;
for (let i = 0; i < samples; i++) {
  const t = i / rate, beat = t % 0.5, note = notes[Math.floor(t / 0.5) % notes.length];
  const fade = Math.min(1, t / 0.25, (10 - t) / 0.6);
  const tension = t >= 4.8 && t < 7.5 ? 0.45 : 1;
  const melody = Math.sin(2 * Math.PI * note * beat) * Math.exp(-beat * 5) * 0.035;
  const bass = Math.sin(2 * Math.PI * (t < 5 ? 110 : 98) * t) * 0.025;
  let effects = 0;
  seed = (1664525 * seed + 1013904223) >>> 0;
  const noise = seed / 0x80000000 - 1;
  for (const start of events) {
    const age = t - start;
    if (age >= 0 && age < 0.16) effects += noise * Math.exp(-age * 25) * 0.12;
  }
  const value = Math.max(-1, Math.min(1, fade * tension * (melody + bass) + effects));
  data.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
}
writeFileSync(output, data, {flag: 'wx'});
