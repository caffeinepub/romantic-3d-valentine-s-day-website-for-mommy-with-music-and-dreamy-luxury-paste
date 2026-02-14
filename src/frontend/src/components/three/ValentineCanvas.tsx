import { Canvas } from '@react-three/fiber';
import ValentineScene from './ValentineScene';

interface ValentineCanvasProps {
  started: boolean;
  currentBeat: number;
}

export default function ValentineCanvas({ started, currentBeat }: ValentineCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ValentineScene started={started} currentBeat={currentBeat} />
    </Canvas>
  );
}
