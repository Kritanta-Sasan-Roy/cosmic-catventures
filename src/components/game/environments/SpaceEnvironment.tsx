import { Float } from '@react-three/drei';
import * as THREE from 'three';

const SpaceEnvironment = () => {
  return (
    <>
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
          <mesh rotation={[0.5, 0, 0.2]}>
            <torusGeometry args={[8, 0.3, 8, 32]} />
            <meshStandardMaterial color="#22d3ee" transparent opacity={0.4} />
          </mesh>
        </group>
      </Float>

      <Float speed={0.5} rotationIntensity={0.3}>
        <mesh position={[-10, -8, -35]}>
          <sphereGeometry args={[1.5, 8, 8]} />
          <meshStandardMaterial color="#78716c" />
        </mesh>
      </Float>

      {/* Dabbing space frog */}
      <group position={[16, 10, -50]}>
        <mesh>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#78716c" />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.4, 8, 8]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
        <mesh position={[0, 1.6, 0]}>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshStandardMaterial color="#4ade80" />
        </mesh>
        <mesh position={[-0.1, 1.75, 0.2]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.1, 1.75, 0.2]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.35, 1.5, 0]} rotation={[0, 0, -1.2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
      </group>

      {/* Neon billboards */}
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

      {/* Extra lighting for space */}
      <pointLight position={[10, 10, 10]} intensity={1} color="#ec4899" />
      <pointLight position={[-10, -5, -10]} intensity={0.5} color="#22d3ee" />
    </>
  );
};

export default SpaceEnvironment;
