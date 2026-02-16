import { Float } from '@react-three/drei';

const OceanEnvironment = () => {
  return (
    <>
      {/* Ocean lighting - soft teals and pinks */}
      <pointLight position={[10, 10, 5]} intensity={0.8} color="#06b6d4" />
      <pointLight position={[-10, -5, -10]} intensity={0.6} color="#ec4899" />
      <pointLight position={[0, 15, -20]} intensity={0.4} color="#a78bfa" />

      {/* Sea floor */}
      <mesh position={[0, -6, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 120]} />
        <meshStandardMaterial color="#1a5c5c" />
      </mesh>

      {/* Coral reefs */}
      {[
        { pos: [-8, -4, -20], color: '#f472b6', size: 1.2 },
        { pos: [6, -4.5, -30], color: '#c084fc', size: 1.5 },
        { pos: [-12, -4, -45], color: '#fb7185', size: 1 },
        { pos: [14, -4, -38], color: '#e879f9', size: 1.3 },
        { pos: [0, -4.5, -55], color: '#f472b6', size: 1.8 },
      ].map((coral, i) => (
        <group key={`coral-${i}`} position={coral.pos as [number, number, number]}>
          {/* Coral branches */}
          <mesh>
            <cylinderGeometry args={[0.1, coral.size * 0.3, coral.size * 2, 8]} />
            <meshStandardMaterial color={coral.color} emissive={coral.color} emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[-0.3, coral.size * 0.6, 0]} rotation={[0, 0, -0.4]}>
            <cylinderGeometry args={[0.06, 0.2, coral.size, 8]} />
            <meshStandardMaterial color={coral.color} emissive={coral.color} emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[0.3, coral.size * 0.5, 0]} rotation={[0, 0, 0.5]}>
            <cylinderGeometry args={[0.06, 0.18, coral.size * 0.8, 8]} />
            <meshStandardMaterial color={coral.color} emissive={coral.color} emissiveIntensity={0.1} />
          </mesh>
        </group>
      ))}

      {/* Cute jellyfish with smiley faces */}
      {[
        [-6, 4, -25],
        [8, 6, -35],
        [-10, 2, -50],
      ].map((pos, i) => (
        <Float key={`jelly-${i}`} speed={0.5 + i * 0.2} rotationIntensity={0.1} floatIntensity={1.5}>
          <group position={pos as [number, number, number]}>
            {/* Bell */}
            <mesh>
              <sphereGeometry args={[0.6, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial 
                color={['#c4b5fd', '#fbcfe8', '#a5f3fc'][i]} 
                transparent 
                opacity={0.7}
                emissive={['#c4b5fd', '#fbcfe8', '#a5f3fc'][i]}
                emissiveIntensity={0.2}
              />
            </mesh>
            {/* Smiley face */}
            <mesh position={[-0.15, -0.05, 0.45]}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshStandardMaterial color="#1a1a2e" />
            </mesh>
            <mesh position={[0.15, -0.05, 0.45]}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshStandardMaterial color="#1a1a2e" />
            </mesh>
            <mesh position={[0, -0.18, 0.5]} rotation={[0.2, 0, 0]}>
              <torusGeometry args={[0.08, 0.02, 8, 12, Math.PI]} />
              <meshStandardMaterial color="#1a1a2e" />
            </mesh>
            {/* Tentacles */}
            {[-0.3, -0.1, 0.1, 0.3].map((x, j) => (
              <mesh key={j} position={[x, -0.5 - j * 0.05, 0]}>
                <cylinderGeometry args={[0.03, 0.01, 0.8, 8]} />
                <meshStandardMaterial 
                  color={['#c4b5fd', '#fbcfe8', '#a5f3fc'][i]} 
                  transparent 
                  opacity={0.5} 
                />
              </mesh>
            ))}
          </group>
        </Float>
      ))}

      {/* Big soft fish */}
      {[
        { pos: [15, 2, -40], color: '#fb923c', scale: 2 },
        { pos: [-14, -1, -55], color: '#4ade80', scale: 1.5 },
      ].map((fish, i) => (
        <Float key={`fish-${i}`} speed={0.3} rotationIntensity={0.05}>
          <group position={fish.pos as [number, number, number]} scale={fish.scale}>
            {/* Body */}
            <mesh>
              <sphereGeometry args={[0.5, 12, 12]} />
              <meshStandardMaterial color={fish.color} />
            </mesh>
            {/* Tail */}
            <mesh position={[-0.6, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
              <coneGeometry args={[0.3, 0.4, 4]} />
              <meshStandardMaterial color={fish.color} />
            </mesh>
            {/* Eye */}
            <mesh position={[0.25, 0.1, 0.35]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.28, 0.1, 0.4]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial color="#1a1a2e" />
            </mesh>
          </group>
        </Float>
      ))}

      {/* Bubble columns */}
      {[-5, 3, 10, -12].map((x, i) => (
        <group key={`bubbles-${i}`}>
          {[0, 1, 2, 3, 4].map((j) => (
            <Float key={j} speed={1 + j * 0.3} floatIntensity={2}>
              <mesh position={[x, -3 + j * 2, -20 - i * 10]}>
                <sphereGeometry args={[0.08 + j * 0.02, 8, 8]} />
                <meshStandardMaterial color="#a5f3fc" transparent opacity={0.4} />
              </mesh>
            </Float>
          ))}
        </group>
      ))}

      {/* Cat paw rock easter egg */}
      <group position={[-16, -4, -48]}>
        <mesh>
          <sphereGeometry args={[1.5, 8, 8]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
        {/* Paw pad shapes */}
        <mesh position={[0, 0.8, 1]}>
          <sphereGeometry args={[0.4, 8, 8]} />
          <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={0.3} />
        </mesh>
        {[-0.35, 0, 0.35].map((x, i) => (
          <mesh key={i} position={[x, 1.3, 0.8 + Math.abs(x) * 0.3]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={0.3} />
          </mesh>
        ))}
      </group>

      {/* Sign: "You're swimming in pure drip" */}
      <group position={[10, -3, -30]} rotation={[0, -0.3, 0]}>
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 2, 8]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[3.5, 0.8, 0.08]} />
          <meshStandardMaterial color="#1e3a5f" />
        </mesh>
        <mesh position={[0, 0.5, 0.05]}>
          <boxGeometry args={[3.3, 0.6, 0.02]} />
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Seaweed patches */}
      {[[-4, -5, -22], [7, -5, -40], [-9, -5, -35]].map((pos, i) => (
        <Float key={`weed-${i}`} speed={0.8} rotationIntensity={0.05} floatIntensity={0.3}>
          <group position={pos as [number, number, number]}>
            {[0, 0.3, -0.3].map((x, j) => (
              <mesh key={j} position={[x, 1 + j * 0.2, 0]}>
                <cylinderGeometry args={[0.05, 0.08, 2 + j * 0.3, 8]} />
                <meshStandardMaterial color={j % 2 === 0 ? '#22c55e' : '#16a34a'} />
              </mesh>
            ))}
          </group>
        </Float>
      ))}
    </>
  );
};

export default OceanEnvironment;
