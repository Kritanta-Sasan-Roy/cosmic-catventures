import { useRef, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import SpaceCat from './SpaceCat';
import SpaceEnvironment from './environments/SpaceEnvironment';
import DesertEnvironment from './environments/DesertEnvironment';
import OceanEnvironment from './environments/OceanEnvironment';
import { useGameStore, inputState, type MapType } from '@/store/gameStore';

const OBSTACLE_COUNT = 12;
const COLLECTIBLE_COUNT = 8;

const MAP_CONFIGS: Record<MapType, {
  obstacleColors: string[];
  collectibleColor: string;
  collectibleEmissive: string;
  fogColor: string;
  ambientColor: string;
  starsCount: number;
}> = {
  space: {
    obstacleColors: ['#FF6B35', '#FF4444', '#E84855', '#FF4365', '#FF6B6B', '#F77F00'],
    collectibleColor: '#fcd34d',
    collectibleEmissive: '#fcd34d',
    fogColor: '#0a0a1a',
    ambientColor: '#ffffff',
    starsCount: 3000,
  },
  desert: {
    obstacleColors: ['#22c55e', '#16a34a', '#65a30d', '#84cc16', '#4ade80', '#15803d'],
    collectibleColor: '#06b6d4',
    collectibleEmissive: '#06b6d4',
    fogColor: '#2a1a0a',
    ambientColor: '#f59e0b',
    starsCount: 500,
  },
  ocean: {
    obstacleColors: ['#f472b6', '#c084fc', '#e879f9', '#fb7185', '#a78bfa', '#818cf8'],
    collectibleColor: '#a5f3fc',
    collectibleEmissive: '#67e8f9',
    fogColor: '#0a2a3a',
    ambientColor: '#06b6d4',
    starsCount: 800,
  },
};

const GameWorld = () => {
  const gameState = useGameStore((s) => s.gameState);
  const currentMap = useGameStore((s) => s.currentMap);
  const addScore = useGameStore((s) => s.addScore);
  const endGame = useGameStore((s) => s.endGame);
  const incrementStreak = useGameStore((s) => s.incrementStreak);

  const config = MAP_CONFIGS[currentMap];

  const catGroupRef = useRef<THREE.Group>(null!);
  const catPos = useRef({ x: 0, y: 0 });
  const keys = useRef(new Set<string>());
  const gameStartTime = useRef(0);
  const scoreAccum = useRef(0);
  const gameEnded = useRef(false);

  const obstacleRefs = useRef<(THREE.Group | null)[]>([]);
  const collectibleRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Keyboard input
  useEffect(() => {
    const down = (e: KeyboardEvent) => keys.current.add(e.key.toLowerCase());
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  const resetObjects = useCallback(() => {
    catPos.current = { x: 0, y: 0 };
    gameStartTime.current = performance.now();
    scoreAccum.current = 0;
    gameEnded.current = false;
    keys.current.clear();
    inputState.left = inputState.right = inputState.up = inputState.down = false;

    if (catGroupRef.current) {
      catGroupRef.current.position.set(0, 0, 0);
      catGroupRef.current.rotation.set(0, 0, 0);
    }

    for (let i = 0; i < OBSTACLE_COUNT; i++) {
      const obj = obstacleRefs.current[i];
      if (obj) {
        obj.position.set(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
          20 + i * 5 + Math.random() * 3
        );
        obj.visible = true;
      }
    }
    for (let i = 0; i < COLLECTIBLE_COUNT; i++) {
      const obj = collectibleRefs.current[i];
      if (obj) {
        obj.position.set(
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3,
          15 + i * 7 + Math.random() * 4
        );
        obj.visible = true;
      }
    }
  }, []);

  const prevState = useRef(gameState);
  useEffect(() => {
    if (gameState === 'playing' && prevState.current !== 'playing') {
      resetObjects();
    }
    prevState.current = gameState;
  }, [gameState, resetObjects]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Menu / map select: orbit camera around cat
    if (gameState === 'menu' || gameState === 'mapselect') {
      const t = state.clock.elapsedTime;
      state.camera.position.set(
        Math.sin(t * 0.3) * 4,
        2 + Math.sin(t * 0.2) * 0.5,
        -6 - Math.cos(t * 0.3) * 2
      );
      state.camera.lookAt(0, 0.5, 0);
      if (catGroupRef.current) catGroupRef.current.position.set(0, 0, 0);
      return;
    }

    if (gameState !== 'playing' || gameEnded.current) return;

    const elapsed = (performance.now() - gameStartTime.current) / 1000;
    const speed = Math.min(20, 8 + elapsed * 0.12);
    const moveSpeed = 6;

    // Input
    const left = keys.current.has('a') || keys.current.has('arrowleft') || inputState.left;
    const right = keys.current.has('d') || keys.current.has('arrowright') || inputState.right;
    const up = keys.current.has('w') || keys.current.has('arrowup') || inputState.up;
    const down = keys.current.has('s') || keys.current.has('arrowdown') || inputState.down;

    if (left) catPos.current.x -= moveSpeed * dt;
    if (right) catPos.current.x += moveSpeed * dt;
    if (up) catPos.current.y += moveSpeed * dt;
    if (down) catPos.current.y -= moveSpeed * dt;

    catPos.current.x = Math.max(-4, Math.min(4, catPos.current.x));
    catPos.current.y = Math.max(-2.5, Math.min(3, catPos.current.y));

    if (catGroupRef.current) {
      catGroupRef.current.position.x = catPos.current.x;
      catGroupRef.current.position.y = catPos.current.y;
      const targetLean = (left ? 0.15 : 0) + (right ? -0.15 : 0);
      catGroupRef.current.rotation.z += (targetLean - catGroupRef.current.rotation.z) * 5 * dt;
    }

    // Camera follow - behind the cat looking forward (+Z)
    state.camera.position.x += (catPos.current.x * 0.3 - state.camera.position.x) * 3 * dt;
    state.camera.position.y += (2 + catPos.current.y * 0.2 - state.camera.position.y) * 3 * dt;
    state.camera.position.z = -6;
    state.camera.lookAt(catPos.current.x * 0.4, catPos.current.y * 0.3, 5);

    // Move obstacles toward player (from +Z toward -Z)
    for (let i = 0; i < OBSTACLE_COUNT; i++) {
      const obj = obstacleRefs.current[i];
      if (!obj || !obj.visible) continue;
      obj.position.z -= speed * dt;
      obj.rotation.x += dt * 0.5;
      obj.rotation.y += dt * 0.3;

      const dx = obj.position.x - catPos.current.x;
      const dy = obj.position.y - catPos.current.y;
      const dz = obj.position.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < 0.85) {
        gameEnded.current = true;
        endGame();
        return;
      }

      if (obj.position.z < -8) {
        obj.position.set(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
          50 + Math.random() * 20
        );
      }
    }

    // Move collectibles toward player
    for (let i = 0; i < COLLECTIBLE_COUNT; i++) {
      const obj = collectibleRefs.current[i];
      if (!obj || !obj.visible) continue;
      obj.position.z -= speed * dt;
      obj.rotation.y += dt * 3;

      const dx = obj.position.x - catPos.current.x;
      const dy = obj.position.y - catPos.current.y;
      const dz = obj.position.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < 1.2) {
        addScore(100);
        incrementStreak();
        obj.position.set(
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3,
          50 + Math.random() * 20
        );
      }

      if (obj.position.z < -8) {
        obj.position.set(
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3,
          50 + Math.random() * 20
        );
      }
    }

    // Distance score
    scoreAccum.current += dt;
    if (scoreAccum.current > 0.1) {
      addScore(1);
      scoreAccum.current = 0;
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} color={config.ambientColor} />

      {/* Cat - facing +Z (forward) */}
      <group ref={catGroupRef}>
        <SpaceCat />
      </group>

      {/* Obstacles */}
      {Array.from({ length: OBSTACLE_COUNT }).map((_, i) => (
        <group
          key={`obs-${i}`}
          ref={(el) => { obstacleRefs.current[i] = el; }}
        >
          <mesh>
            <dodecahedronGeometry args={[0.4 + (i % 3) * 0.12]} />
            <meshStandardMaterial color={config.obstacleColors[i % config.obstacleColors.length]} />
          </mesh>
          {/* Goofy eyes */}
          <mesh position={[-0.12, 0.15, 0.35]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh position={[0.12, 0.15, 0.35]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh position={[-0.12, 0.15, 0.4]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
          <mesh position={[0.12, 0.15, 0.4]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
        </group>
      ))}

      {/* Collectibles */}
      {Array.from({ length: COLLECTIBLE_COUNT }).map((_, i) => (
        <mesh
          key={`col-${i}`}
          ref={(el) => { collectibleRefs.current[i] = el; }}
        >
          <octahedronGeometry args={[0.3]} />
          <meshStandardMaterial
            color={config.collectibleColor}
            emissive={config.collectibleEmissive}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Stars background */}
      <Stars radius={100} depth={50} count={config.starsCount} factor={4} fade speed={1} />

      {/* Map-specific environment */}
      {currentMap === 'space' && <SpaceEnvironment />}
      {currentMap === 'desert' && <DesertEnvironment />}
      {currentMap === 'ocean' && <OceanEnvironment />}
    </>
  );
};

export default GameWorld;
