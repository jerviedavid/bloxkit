import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {bridgeState, ROBLOX, smooth, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'last_checkpoint/narration_v4.wav', bed: 'last_checkpoint/soundtrack_v4.wav'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

function makeSign(lines: string[], background: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create sign texture');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 512, 192);
  ctx.fillStyle = background; ctx.fillRect(12, 12, 488, 168);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
  ctx.font = `bold ${lines.length === 1 ? 86 : 60}px sans-serif`;
  lines.forEach((line, i) => ctx.fillText(line, 256, lines.length === 1 ? 124 : 82 + i * 70));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const SetBefore: React.FC<P> = ({f}) => {
  const {extension, step, lock} = bridgeState(f), t = f / 30;
  const signs = useMemo(() => ({
    finish: makeSign(['FINISH'], '#243b63'),
    rule: makeSign(['HOLD TO', 'OPEN'], '#255ea3'),
    solo: makeSign(['SOLO WIN'], '#9c6520'),
    lock: makeSign(['LOCK', 'BRIDGE'], '#188b5b'),
  }), []);
  return <>
    <mesh>
      <sphereGeometry args={[150, 32, 16]} /><meshBasicMaterial color="#77c8f2" side={THREE.BackSide} fog={false} />
    </mesh>
    <pointLight position={[-3, 2.4, 2.2]} intensity={1.4} distance={5} color="#fff4e0" />
    <pointLight position={[2, 2.4, 2.2]} intensity={1.4} distance={5} color="#fff4e0" />
    <mesh position={[0, -6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[80, 80]} /><meshStandardMaterial color="#85d7ef" />
    </mesh>
    {[-8, -4, 0, 4, 8].map((x, i) => <group key={x} position={[x, 2 + (i % 2), -8]}>
      <mesh><boxGeometry args={[2.8, 0.35, 0.9]} /><meshStandardMaterial color="#ffffff" /></mesh>
      <mesh position={[0.2, 0.22, 0]}><boxGeometry args={[1.3, 0.3, 0.8]} /><meshStandardMaterial color="#ffffff" /></mesh>
    </group>)}
    {[-6, -3, 0, 3, 6].map((x, i) => <mesh key={x} position={[x, -1.5 + (i % 2) * 0.45, -5]}>
      <boxGeometry args={[1.4, 0.25, 1.4]} /><meshStandardMaterial color={i % 2 ? '#f497df' : '#ffc766'} />
    </mesh>)}
    <mesh position={[-3, -0.2, 0]} receiveShadow>
      <boxGeometry args={[3, 0.4, 3]} /><meshStandardMaterial color="#47ca88" />
    </mesh>
    <mesh position={[-6.75, -0.2, 0]} receiveShadow>
      <boxGeometry args={[4.5, 0.4, 3]} /><meshStandardMaterial color="#54c1a0" />
    </mesh>
    <mesh position={[3, -0.2, 0]} receiveShadow>
      <boxGeometry args={[3, 0.4, 3]} /><meshStandardMaterial color="#47ca88" />
    </mesh>
    {[-3, 3].map((x) => [-1.4, 1.4].map((z) => <mesh key={`${x}-${z}`} position={[x, 0.015, z]}>
      <boxGeometry args={[3, 0.03, 0.12]} /><meshStandardMaterial color="#258e6e" />
    </mesh>))}
    <mesh position={[-2.1, 0.7, -1.25]}>
      <boxGeometry args={[0.08, 1.4, 0.08]} /><meshStandardMaterial color="#ffffff" />
    </mesh>
    <mesh position={[-2.1, 1.45, -1.2]}>
      <planeGeometry args={[1.3, 0.52]} /><meshBasicMaterial map={signs.rule} />
    </mesh>
    <mesh position={[-2.7, 0.015 - 0.01 * (1 - step), 0]} receiveShadow>
      <boxGeometry args={[0.8, 0.03, 0.7]} /><meshStandardMaterial color={step > 0.5 ? '#e65454' : '#f6d54a'} />
    </mesh>
    <group position={[-1.5 + 1.5 * extension, 0, 0]} scale={[Math.max(0.001, extension), 1, 1]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[3, 0.14, 1.05]} /><meshStandardMaterial color="#388de0" />
      </mesh>
      {[-1, -0.5, 0, 0.5, 1].map((x) => <mesh key={x} position={[x, 0.005, 0]}>
        <boxGeometry args={[0.05, 0.01, 1.02]} /><meshStandardMaterial color="#b4e5ff" />
      </mesh>)}
    </group>
    <mesh position={[3.5, 1.1, -0.7]} castShadow>
      <boxGeometry args={[0.08, 2.2, 0.08]} /><meshStandardMaterial color="#e8e8e8" />
    </mesh>
    <mesh position={[3.25, 2, -0.7]}>
      <boxGeometry args={[0.5, 0.35, 0.03]} /><meshStandardMaterial color="#f6d54a" />
    </mesh>
    {[2, 4].map((x) => <mesh key={x} position={[x, 1.2, -1.25]}>
      <boxGeometry args={[0.12, 2.4, 0.12]} /><meshStandardMaterial color="#ffffff" />
    </mesh>)}
    <mesh position={[3, 2.25, -1.24]}>
      <planeGeometry args={[1.8, 0.68]} /><meshBasicMaterial map={signs.finish} />
    </mesh>
    {Array.from({length: 6}, (_, i) => <mesh key={i} position={[3.05, 0.02, -0.5 + i * 0.2]} receiveShadow>
      <boxGeometry args={[0.25, 0.04, 0.2]} /><meshStandardMaterial color={i % 2 ? '#263c62' : '#ffffff'} />
    </mesh>)}
    <mesh position={[3.7, 0.38, 0.8]}>
      <boxGeometry args={[0.5, 0.76, 0.45]} /><meshStandardMaterial color="#687c9d" />
    </mesh>
    <mesh position={[3.7, 0.81, 0.8]}>
      <cylinderGeometry args={[0.19, 0.19, 0.1, 20]} /><meshStandardMaterial color="#ffd249" />
    </mesh>
    <mesh position={[3.7, 1.1, 0.57]}>
      <planeGeometry args={[0.85, 0.32]} /><meshBasicMaterial map={signs.solo} />
    </mesh>
    <group>
      <mesh position={[3.15, 1.02, -1.12]}>
        <boxGeometry args={[0.35, 0.35, 0.12]} /><meshStandardMaterial color="#30bc76" />
      </mesh>
      <mesh position={[3.15, 1.02, -1.03]} rotation={[lock * 0.65, 0, 0]}>
        <boxGeometry args={[0.07, 0.3, 0.07]} /><meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[3.15, 1.48, -1.1]}>
        <planeGeometry args={[0.8, 0.42]} /><meshBasicMaterial map={signs.lock} />
      </mesh>
    </group>
    <mesh position={[3.15 + 0.8 * smooth(69, 70, t), 1.3, -0.94]}>
      <boxGeometry args={[0.9, 0.85, 0.04]} /><meshStandardMaterial color="#ffd249" />
    </mesh>
    {ROBLOX(f).map((c) => <Roblox key={c.who} c={c} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
