import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SpaceCat = () => {
  const bodyRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  const flame1Ref = useRef<THREE.Mesh>(null);
  const flame2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Idle bob
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 2) * 0.05;
      bodyRef.current.rotation.z = Math.sin(t * 1.5) * 0.02;
    }
    // Tail swish
    if (tailRef.current) {
      tailRef.current.rotation.x = Math.sin(t * 3) * 0.3 + 0.5;
      tailRef.current.rotation.z = Math.sin(t * 2) * 0.2;
    }
    // Flame flicker
    if (flame1Ref.current) {
      flame1Ref.current.scale.y = 0.8 + Math.sin(t * 20) * 0.4;
    }
    if (flame2Ref.current) {
      flame2Ref.current.scale.y = 0.8 + Math.cos(t * 20) * 0.4;
    }
  });

  return (
    <group ref={bodyRef}>
      {/* Body */}
      <mesh>
        <capsuleGeometry args={[0.3, 0.3, 8, 16]} />
        <meshStandardMaterial color="#9b87f5" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.55, 0.1]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#b4a0f7" />
      </mesh>

      {/* Left Eye */}
      <mesh position={[-0.12, 0.6, 0.38]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <mesh position={[-0.09, 0.63, 0.44]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
      </mesh>

      {/* Right Eye */}
      <mesh position={[0.12, 0.6, 0.38]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <mesh position={[0.15, 0.63, 0.44]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 0.5, 0.42]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#f472b6" />
      </mesh>

      {/* Left Ear */}
      <mesh position={[-0.22, 0.88, 0.05]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.1, 0.22, 4]} />
        <meshStandardMaterial color="#b4a0f7" />
      </mesh>
      <mesh position={[-0.22, 0.85, 0.07]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.06, 0.14, 4]} />
        <meshStandardMaterial color="#f472b6" />
      </mesh>

      {/* Right Ear */}
      <mesh position={[0.22, 0.88, 0.05]} rotation={[0, 0, 0.3]}>
        <coneGeometry args={[0.1, 0.22, 4]} />
        <meshStandardMaterial color="#b4a0f7" />
      </mesh>
      <mesh position={[0.22, 0.85, 0.07]} rotation={[0, 0, 0.3]}>
        <coneGeometry args={[0.06, 0.14, 4]} />
        <meshStandardMaterial color="#f472b6" />
      </mesh>

      {/* Cape */}
      <mesh position={[0, 0.1, -0.35]} rotation={[0.2, 0, 0]}>
        <planeGeometry args={[0.6, 0.7]} />
        <meshStandardMaterial color="#ec4899" side={THREE.DoubleSide} />
      </mesh>

      {/* Tail */}
      <mesh ref={tailRef} position={[0, -0.2, -0.35]}>
        <cylinderGeometry args={[0.04, 0.02, 0.5, 8]} />
        <meshStandardMaterial color="#9b87f5" />
      </mesh>

      {/* Goggles */}
      <mesh position={[0, 0.62, 0.1]}>
        <torusGeometry args={[0.25, 0.02, 8, 24]} />
        <meshStandardMaterial color="#fcd34d" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Jetpack */}
      <mesh position={[0, 0, -0.35]}>
        <boxGeometry args={[0.25, 0.3, 0.15]} />
        <meshStandardMaterial color="#6366f1" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Jetpack flames */}
      <mesh ref={flame1Ref} position={[-0.07, -0.22, -0.35]}>
        <coneGeometry args={[0.05, 0.2, 8]} />
        <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={2} />
      </mesh>
      <mesh ref={flame2Ref} position={[0.07, -0.22, -0.35]}>
        <coneGeometry args={[0.05, 0.2, 8]} />
        <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={2} />
      </mesh>
    </group>
  );
};

export default SpaceCat;
