import { useRef, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';
import SpaceCat from './SpaceCat';
import { useGameStore, inputState } from '@/store/gameStore';

const OBSTACLE_COUNT = 12;
const COLLECTIBLE_COUNT = 8;
const OBSTACLE_COLORS = ['#FF6B35', '#FF4444', '#E84855', '#FF4365', '#FF6B6B', '#F77F00'];

const GameWorld = () => {
  const gameState = useGameStore((s) => s.gameState);
  const addScore = useGameStore((s) => s.addScore);
  const endGame = useGameStore((s) => s.endGame);
  const incrementStreak = useGameStore((s) => s.incrementStreak);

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
          -20 - i * 5 - Math.random() * 3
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
          -15 - i * 7 - Math.random() * 4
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
        6 + Math.cos(t * 0.3) * 2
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
      // Lean into movement
      const targetLean = (left ? 0.15 : 0) + (right ? -0.15 : 0);
      catGroupRef.current.rotation.z += (targetLean - catGroupRef.current.rotation.z) * 5 * dt;
    }

    // Camera follow
    state.camera.position.x += (catPos.current.x * 0.3 - state.camera.position.x) * 3 * dt;
    state.camera.position.y += (2 + catPos.current.y * 0.2 - state.camera.position.y) * 3 * dt;
    state.camera.position.z = 6;
    state.camera.lookAt(catPos.current.x * 0.4, catPos.current.y * 0.3, -5);

    // Move obstacles
    for (let i = 0; i < OBSTACLE_COUNT; i++) {
      const obj = obstacleRefs.current[i];
      if (!obj || !obj.visible) continue;
      obj.position.z += speed * dt;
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

      if (obj.position.z > 8) {
        obj.position.set(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
          -50 - Math.random() * 20
        );
      }
    }

    // Move collectibles
    for (let i = 0; i < COLLECTIBLE_COUNT; i++) {
      const obj = collectibleRefs.current[i];
      if (!obj || !obj.visible) continue;
      obj.position.z += speed * dt;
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
          -50 - Math.random() * 20
        );
      }

      if (obj.position.z > 8) {
        obj.position.set(
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3,
          -50 - Math.random() * 20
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
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ec4899" />
      <pointLight position={[-10, -5, -10]} intensity={0.5} color="#22d3ee" />

      {/* Cat */}
      <group ref={catGroupRef}>
        <SpaceCat />
      </group>

      {/* Obstacles - goofy faced asteroids */}
      {Array.from({ length: OBSTACLE_COUNT }).map((_, i) => (
        <group
          key={`obs-${i}`}
          ref={(el) => { obstacleRefs.current[i] = el; }}
        >
          <mesh>
            <dodecahedronGeometry args={[0.4 + (i % 3) * 0.12]} />
            <meshStandardMaterial color={OBSTACLE_COLORS[i % OBSTACLE_COLORS.length]} />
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

      {/* Collectibles - spinning golden stars */}
      {Array.from({ length: COLLECTIBLE_COUNT }).map((_, i) => (
        <mesh
          key={`col-${i}`}
          ref={(el) => { collectibleRefs.current[i] = el; }}
        >
          <octahedronGeometry args={[0.3]} />
          <meshStandardMaterial
            color="#fcd34d"
            emissive="#fcd34d"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Stars background */}
      <Stars radius={100} depth={50} count={3000} factor={4} fade speed={1} />

      {/* Floating planets */}
      <Float speed={0.3} rotationIntensity={0.1}>
        <mesh position={[-18, 8, -45]}>
          <sphereGeometry args={[4, 16, 16]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.1} />
        </mesh>
      </Float>

      <Float speed={0.2} rotationIntensity={0.05}>
        <group position={[22, -6, -55]}>
          <mesh>
            <sphereGeometry args={[6, 16, 16]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.1} />
          </mesh>
          {/* Planet ring */}
          <mesh rotation={[0.5, 0, 0.2]}>
            <torusGeometry args={[8, 0.3, 8, 32]} />
            <meshStandardMaterial color="#22d3ee" transparent opacity={0.4} />
          </mesh>
        </group>
      </Float>

      {/* Small asteroid field decoration */}
      <Float speed={0.5} rotationIntensity={0.3}>
        <mesh position={[-10, -8, -35]}>
          <sphereGeometry args={[1.5, 8, 8]} />
          <meshStandardMaterial color="#78716c" />
        </mesh>
      </Float>

      {/* Easter egg: Dabbing space frog on asteroid */}
      <group position={[16, 10, -50]}>
        <mesh>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#78716c" />
        </mesh>
        {/* Frog body */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.4, 8, 8]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
        <mesh position={[0, 1.6, 0]}>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshStandardMaterial color="#4ade80" />
        </mesh>
        {/* Frog eyes */}
        <mesh position={[-0.1, 1.75, 0.2]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.1, 1.75, 0.2]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        {/* Dab arm */}
        <mesh position={[0.35, 1.5, 0]} rotation={[0, 0, -1.2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
      </group>

      {/* Neon billboard: "You're built different" */}
      <group position={[-12, 5, -38]}>
        <mesh>
          <boxGeometry args={[6, 1.5, 0.1]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[5.6, 1.1, 0.02]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Another billboard */}
      <group position={[14, -3, -48]} rotation={[0, -0.3, 0]}>
        <mesh>
          <boxGeometry args={[5, 1.2, 0.1]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[4.6, 0.8, 0.02]} />
          <meshStandardMaterial color="#a3e635" emissive="#a3e635" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </>
  );
};

export default GameWorld;
