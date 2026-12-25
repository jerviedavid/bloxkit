import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'plate', why: 'show Max holding the plate', keys: [
    K(0, ['pos:-2.7,0.65,0,0.65'], 'FS', 28, 12, 42, {push: 1.04}),
  ]},
  {name: 'friend', why: 'show Kai at the finish', keys: [
    K(0.9, ['pos:2.4,0.7,0,0.7'], 'FS', -45, 10, 42, {push: 1.04}),
  ]},
  {name: 'finish', why: 'reveal Kai and the bridge between them', keys: [
    K(2, ['pos:0,0.55,0,2.4'], 'WS', 18, 30, 42, {push: 1.03}),
  ]},
  {name: 'flashback', why: 'make the plate and retracting bridge visible together', keys: [
    K(3.9, ['pos:0,0.55,0,2.4'], 'WS', 18, 30, 42, {push: 1.03}),
  ]},
  {name: 'reaction', why: 'show Kai reacting to the vanished bridge', keys: [
    K(6.4, ['pos:2.4,0.7,0,0.7'], 'FS', -45, 10, 42, {push: 1.04}),
  ]},
  {name: 'restore', why: 'show the bridge returning when Max steps back', keys: [
    K(7.5, ['pos:0,0.55,0,2.4'], 'WS', 18, 30, 42, {push: 1.03}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
