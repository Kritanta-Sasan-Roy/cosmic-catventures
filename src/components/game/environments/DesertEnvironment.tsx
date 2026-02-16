import { Float } from '@react-three/drei';

const DesertEnvironment = () => {
  return (
    <>
      {/* Warm desert lighting */}
      <pointLight position={[10, 15, 5]} intensity={1.5} color="#f59e0b" />
      <pointLight position={[-10, -5, -10]} intensity={0.4} color="#06b6d4" />

      {/* Ground plane - sandy dunes */}
      <mesh position={[0, -5, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 120]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>

      {/* Pyramids with cartoon faces */}
      <Float speed={0.1} rotationIntensity={0.02}>
        <group position={[-16, -1, -40]}>
          <mesh>
            <coneGeometry args={[5, 8, 4]} />
            <meshStandardMaterial color="#e8b84b" />
          </mesh>
          {/* Face on pyramid */}
          <mesh position={[0, 1, 3.5]}>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
          <mesh position={[1.2, 1, 3.2]}>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
          {/* Smile */}
          <mesh position={[0.6, -0.2, 3.8]} rotation={[0, 0, 0.1]}>
            <torusGeometry args={[0.5, 0.08, 8, 12, Math.PI]} />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
        </group>
      </Float>

      <Float speed={0.15} rotationIntensity={0.02}>
        <group position={[20, -2, -55]}>
          <mesh>
            <coneGeometry args={[7, 12, 4]} />
            <meshStandardMaterial color="#daa520" />
          </mesh>
        </group>
      </Float>

      {/* Palm trees with sunglasses */}
      {[[-8, -3, -25], [12, -3, -35], [-14, -3, -50]].map((pos, i) => (
        <group key={`palm-${i}`} position={pos as [number, number, number]}>
          {/* Trunk */}
          <mesh position={[0, 1.5, 0]}>
            <cylinderGeometry args={[0.2, 0.3, 4, 8]} />
            <meshStandardMaterial color="#8B6914" />
          </mesh>
          {/* Leaves */}
          {[0, 1.2, 2.4, 3.6, 4.8].map((rot, j) => (
            <mesh key={j} position={[0, 3.5, 0]} rotation={[0.5, rot, 0.3]}>
              <planeGeometry args={[0.5, 2]} />
              <meshStandardMaterial color="#22c55e" side={2} />
            </mesh>
          ))}
          {/* Sunglasses on first palm */}
          {i === 0 && (
            <group position={[0, 3.8, 0.3]}>
              <mesh>
                <boxGeometry args={[0.6, 0.15, 0.05]} />
                <meshStandardMaterial color="#1a1a2e" />
              </mesh>
              <mesh position={[-0.18, 0, 0.03]}>
                <boxGeometry args={[0.2, 0.15, 0.02]} />
                <meshStandardMaterial color="#3b82f6" />
              </mesh>
              <mesh position={[0.18, 0, 0.03]}>
                <boxGeometry args={[0.2, 0.15, 0.02]} />
                <meshStandardMaterial color="#3b82f6" />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* "Sus" detective cactus easter egg */}
      <group position={[18, -2, -42]}>
        {/* Cactus body */}
        <mesh position={[0, 1, 0]}>
          <capsuleGeometry args={[0.4, 1.5, 8, 16]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
        {/* Arms */}
        <mesh position={[-0.5, 1.2, 0]} rotation={[0, 0, -0.8]}>
          <capsuleGeometry args={[0.15, 0.6, 8, 8]} />
          <meshStandardMaterial color="#16a34a" />
        </mesh>
        <mesh position={[0.5, 0.8, 0]} rotation={[0, 0, 0.8]}>
          <capsuleGeometry args={[0.15, 0.6, 8, 8]} />
          <meshStandardMaterial color="#16a34a" />
        </mesh>
        {/* Detective hat */}
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.45, 0.5, 0.15, 16]} />
          <meshStandardMaterial color="#4a3728" />
        </mesh>
        <mesh position={[0, 2.35, 0]}>
          <cylinderGeometry args={[0.25, 0.3, 0.3, 16]} />
          <meshStandardMaterial color="#5a4738" />
        </mesh>
        {/* Eyes (suspicious) */}
        <mesh position={[-0.12, 1.6, 0.35]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0.12, 1.6, 0.35]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        {/* Mustache */}
        <mesh position={[0, 1.4, 0.38]} rotation={[0, 0, 0.1]}>
          <torusGeometry args={[0.1, 0.025, 8, 12, Math.PI]} />
          <meshStandardMaterial color="#3a2a1a" />
        </mesh>
      </group>

      {/* Sign: "Touch sand, not rage quit" */}
      <group position={[-6, 0, -32]} rotation={[0, 0.2, 0]}>
        {/* Post */}
        <mesh position={[0, -1, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 3, 8]} />
          <meshStandardMaterial color="#8B6914" />
        </mesh>
        {/* Sign board */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[3, 0.8, 0.08]} />
          <meshStandardMaterial color="#daa520" />
        </mesh>
        <mesh position={[0, 0.5, 0.05]}>
          <boxGeometry args={[2.8, 0.6, 0.02]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.15} />
        </mesh>
      </group>

      {/* Sand dunes in background */}
      {[[-15, -4, -60], [10, -4.5, -70], [0, -3.5, -50]].map((pos, i) => (
        <mesh key={`dune-${i}`} position={pos as [number, number, number]}>
          <sphereGeometry args={[6 + i * 2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#d4a574' : '#c9956a'} />
        </mesh>
      ))}
    </>
  );
};

export default DesertEnvironment;
