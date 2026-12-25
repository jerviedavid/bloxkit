import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {bridgeState, ROBLOX, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'last_checkpoint/narration_v1.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const {extension, step} = bridgeState(f);
  return <>
    <mesh position={[0, -6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[80, 80]} /><meshStandardMaterial color="#a9def0" />
    </mesh>
    {[-8, -4, 0, 4, 8].map((x, i) => <mesh key={x} position={[x, 1.5 + (i % 2), -8]}>
      <boxGeometry args={[2.8, 0.35, 0.9]} /><meshStandardMaterial color="#ffffff" />
    </mesh>)}
    <mesh position={[-3, -0.2, 0]} receiveShadow>
      <boxGeometry args={[3, 0.4, 3]} /><meshStandardMaterial color="#55c990" />
    </mesh>
    <mesh position={[3, -0.2, 0]} receiveShadow>
      <boxGeometry args={[3, 0.4, 3]} /><meshStandardMaterial color="#55c990" />
    </mesh>
    <mesh position={[-2.7, 0.015 - 0.01 * (1 - step), 0]} receiveShadow>
      <boxGeometry args={[0.8, 0.03, 0.7]} /><meshStandardMaterial color={step > 0.5 ? '#e65454' : '#f6d54a'} />
    </mesh>
    <mesh position={[-1.5 + 1.5 * extension, -0.07, 0]} scale={[Math.max(0.001, extension), 1, 1]} receiveShadow>
      <boxGeometry args={[3, 0.14, 1.05]} /><meshStandardMaterial color="#58adf4" />
    </mesh>
    <mesh position={[3.5, 1.1, -0.7]} castShadow>
      <boxGeometry args={[0.08, 2.2, 0.08]} /><meshStandardMaterial color="#e8e8e8" />
    </mesh>
    <mesh position={[3.25, 2, -0.7]}>
      <boxGeometry args={[0.5, 0.35, 0.03]} /><meshStandardMaterial color="#f6d54a" />
    </mesh>
    <mesh position={[3, 0.02, 0.8]} receiveShadow>
      <boxGeometry args={[1.1, 0.04, 0.25]} /><meshStandardMaterial color="#ffffff" />
    </mesh>
    {ROBLOX(f).map((c) => <Roblox key={c.who} c={c} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
