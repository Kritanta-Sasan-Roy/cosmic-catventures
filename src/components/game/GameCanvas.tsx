import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import GameWorld from './GameWorld';

const GameCanvas = () => {
  return (
    <div className="fixed inset-0">
      <Canvas
        camera={{ position: [0, 2, -8], fov: 60 }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <GameWorld />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default GameCanvas;
