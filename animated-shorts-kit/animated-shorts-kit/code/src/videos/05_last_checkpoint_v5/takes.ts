import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'plate', why: 'show Max holding the plate', keys: [K(0, ['pos:-2.7,0.65,0,0.65'], 'FS', 28, 12, 42, {push: 1.04})]},
  {name: 'friend', why: 'show Kai at the finish', keys: [K(0.9, ['pos:2.4,0.7,0,0.7'], 'FS', -45, 10, 42, {push: 1.04})]},
  {name: 'bridge', why: 'show the distance between the friends', keys: [K(2, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.07})]},
  {name: 'testfoot', why: 'show the foot leaving the button', keys: [K(5, ['pos:-2.7,0.12,0,0.38'], 'FS', 28, 24, 42, {push: 1.04})]},
  {name: 'testbridge', why: 'show the bridge retract', keys: [K(6.1, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.06})]},
  {name: 'reaction', why: 'show Kai react to the gap', keys: [K(7.5, ['pos:2.4,0.7,0,0.7'], 'FS', -45, 10, 42, {push: 1.04})]},
  {name: 'restore', why: 'show the bridge return', keys: [K(9.2, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.05})]},
  {name: 'race', why: 'establish the earlier race', keys: [K(12, ['pos:-6.6,0.65,0,1.2'], 'WS', -35, 18, 42, {push: 1.02})]},
  {name: 'racing', why: 'follow the racers toward the checkpoint', keys: [
    K(15, ['pos:-5.2,0.7,0,1.25'], 'WS', -35, 18, 42),
    K(15.15, ['pos:-3.8,0.7,0,1.25'], 'WS', -35, 18, 42, {move: 'dolly', lead: 0, dur: 2.4}),
  ]},
  {name: 'arrival', why: 'show the racers arrive at the plate', keys: [K(18, ['pos:-3.5,0.7,0,1.1'], 'FS', 35, 18, 42, {push: 1.04})]},
  {name: 'sign', why: 'show the rule sign', keys: [K(20, ['pos:-2.1,1.25,-1.15,0.62'], 'CU', 0, 5, 42, {push: 1.05})]},
  {name: 'reading', why: 'show Kai considering the sign', keys: [K(23, ['pos:-3.6,0.7,-0.5,0.68'], 'FS', -20, 10, 42, {push: 1.04})]},
  {name: 'decision', why: 'show Max ready to try the button', keys: [K(26, ['pos:-3.4,0.7,0.5,0.68'], 'FS', 30, 10, 42, {push: 1.05})]},
  {name: 'press', why: 'show Max step onto the button', keys: [K(28, ['pos:-2.9,0.2,0.2,0.65'], 'FS', 30, 22, 42, {push: 1.03})]},
  {name: 'crossing', why: 'show Kai crossing the bridge', keys: [K(30, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.03})]},
  {name: 'halfway', why: 'follow Kai across', keys: [
    K(33, ['pos:-0.8,0.7,0,0.65'], 'FS', -30, 14, 42),
    K(33.1, ['pos:1.6,0.7,0,0.65'], 'FS', -30, 14, 42, {move: 'dolly', lead: 0, dur: 2.3}),
  ]},
  {name: 'finished', why: 'show Kai reach the finish platform', keys: [K(36, ['pos:2.4,0.7,0,0.7'], 'FS', -45, 10, 42, {push: 1.04})]},
  {name: 'stuck', why: 'return to Max on the plate', keys: [K(38, ['pos:-2.7,0.65,0,0.65'], 'FS', 28, 12, 42, {push: 1.04})]},
  {name: 'retry', why: 'show the second attempt', keys: [K(40, ['pos:-2.7,0.12,0,0.38'], 'FS', 28, 24, 42, {push: 1.04})]},
  {name: 'gap', why: 'show the bridge retract again', keys: [K(41.5, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.04})]},
  {name: 'return', why: 'show Max restore the bridge', keys: [K(43.5, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.04})]},
  {name: 'maxalone', why: 'show Max realizes he is stuck', keys: [K(45.5, ['pos:-2.7,0.85,0,0.55'], 'MS', 25, 8, 42, {push: 1.05})]},
  {name: 'kai', why: 'show Kai notice the solo option', keys: [K(48, ['pos:2.65,0.8,0.2,0.8'], 'FS', -30, 12, 42, {push: 1.03})]},
  {name: 'solo', why: 'show the solo-win button', keys: [K(50.8, ['pos:3.6,0.8,0.65,0.55'], 'CU', 15, 15, 42, {push: 1.06})]},
  {name: 'hesitation', why: 'show Kai making the choice', keys: [K(54, ['pos:3.05,0.8,0.45,0.65'], 'FS', 90, 10, 42, {push: 1.06})]},
  {name: 'maxsad', why: 'show Max fear losing his friend', keys: [K(58, ['pos:-2.7,0.85,0,0.55'], 'MS', 25, 8, 42, {push: 1.07})]},
  {name: 'kaisad', why: 'show Kai look back', keys: [K(62, ['pos:3.05,0.8,0.45,0.65'], 'FS', -90, 10, 42, {push: 1.04})]},
  {name: 'apart', why: 'show the friends separated by the gap', keys: [K(66, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.03})]},
  {name: 'search', why: 'show Kai search behind the flag', keys: [K(68, ['pos:3.1,0.9,-0.15,0.9'], 'FS', -25, 10, 42, {push: 1.03})]},
  {name: 'flag', why: 'show the flag move aside', keys: [K(70, ['pos:3.15,1.15,-1.02,0.7'], 'MS', -20, 10, 42, {push: 1.04})]},
  {name: 'switch', why: 'reveal and operate the lock switch', keys: [K(72, ['pos:3.15,1.02,-1.12,0.5'], 'CU', -15, 12, 42, {push: 1.06})]},
  {name: 'locked', why: 'show the bridge locked open', keys: [K(74.5, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.03})]},
  {name: 'waiting', why: 'show Kai wait instead of pressing solo', keys: [K(78, ['pos:3.15,0.8,-0.65,0.68'], 'FS', -35, 10, 42, {push: 1.03})]},
  {name: 'reunion', why: 'follow Max as he leaves the plate safely', keys: [
    K(79.5, ['pos:-2.4,0.7,0,0.85'], 'FS', 30, 16, 42),
    K(79.65, ['pos:-0.5,0.7,0,0.85'], 'FS', 30, 16, 42, {move: 'dolly', lead: 0, dur: 2.1}),
  ]},
  {name: 'crossingback', why: 'show Max cross the locked bridge', keys: [K(82, ['pos:0,0.55,0,2.4'], 'WS', 55, 42, 42, {push: 1.04})]},
  {name: 'together', why: 'show the friends finish together', keys: [K(85, ['pos:2.65,0.75,0.1,1.1'], 'FS', 0, 12, 42, {push: 1.05})]},
  {name: 'ending', why: 'finish on their shared celebration', keys: [K(88, ['pos:2.65,0.8,0.1,1.05'], 'FS', 0, 8, 42, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
