import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {bridgeState, ROBLOX, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'last_checkpoint/narration_v1.wav', bed: 'last_checkpoint/soundtrack_v3.wav'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const {extension, step} = bridgeState(f);
  const finishSign = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not create finish sign texture');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 512, 192);
    ctx.fillStyle = '#243b63'; ctx.fillRect(12, 12, 488, 168);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 86px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FINISH', 256, 124);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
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
    <mesh position={[3, -0.2, 0]} receiveShadow>
      <boxGeometry args={[3, 0.4, 3]} /><meshStandardMaterial color="#47ca88" />
    </mesh>
    {[-3, 3].map((x) => [-1.4, 1.4].map((z) => <mesh key={`${x}-${z}`} position={[x, 0.015, z]}>
      <boxGeometry args={[3, 0.03, 0.12]} /><meshStandardMaterial color="#258e6e" />
    </mesh>))}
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
      <planeGeometry args={[1.8, 0.68]} /><meshBasicMaterial map={finishSign} />
    </mesh>
    {Array.from({length: 6}, (_, i) => <mesh key={i} position={[2.45 + i * 0.2, 0.02, 0.8]} receiveShadow>
      <boxGeometry args={[0.2, 0.04, 0.25]} /><meshStandardMaterial color={i % 2 ? '#263c62' : '#ffffff'} />
    </mesh>)}
    {ROBLOX(f).map((c) => <Roblox key={c.who} c={c} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
