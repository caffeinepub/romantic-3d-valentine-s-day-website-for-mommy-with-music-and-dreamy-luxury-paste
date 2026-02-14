import { Suspense } from 'react';
import { Environment } from '@react-three/drei';
import CameraRig from './CameraRig';
import FloatingHearts from './FloatingHearts';
import HeartParticles from './HeartParticles';
import RoseDecal from './RoseDecal';

interface ValentineSceneProps {
  started: boolean;
  currentBeat: number;
}

export default function ValentineScene({ started, currentBeat }: ValentineSceneProps) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#ffd7ba" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#ffc0cb" />
      <spotLight
        position={[0, 15, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#ffe4e1"
        castShadow
      />

      {/* Fog for dreamy atmosphere */}
      <fog attach="fog" args={['#ffe4e1', 5, 25]} />

      {/* Environment */}
      <Environment preset="sunset" />

      {/* Camera Animation */}
      <CameraRig started={started} currentBeat={currentBeat} />

      {/* 3D Elements */}
      <Suspense fallback={null}>
        <FloatingHearts started={started} />
        <HeartParticles started={started} />
        <RoseDecal started={started} currentBeat={currentBeat} />
      </Suspense>
    </>
  );
}
