import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

interface RoseDecalProps {
  started: boolean;
  currentBeat: number;
}

export default function RoseDecal({ started, currentBeat }: RoseDecalProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Load rose texture
  const texture = useLoader(THREE.TextureLoader, '/assets/generated/rose-decal.dim_1024x1024.png');

  // Generate rose positions
  const roses = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      position: new THREE.Vector3(
        Math.cos((i / 6) * Math.PI * 2) * 5,
        Math.sin((i / 6) * Math.PI * 2) * 3,
        -3 - Math.random() * 2
      ),
      rotation: Math.random() * Math.PI * 2,
      scale: 1.5 + Math.random() * 0.5
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current || !started) return;

    const time = state.clock.getElapsedTime();
    groupRef.current.children.forEach((rose, i) => {
      rose.rotation.z = roses[i].rotation + Math.sin(time * 0.3 + i) * 0.1;
      
      // Fade in based on beat
      const material = (rose as THREE.Mesh).material as THREE.MeshBasicMaterial;
      const targetOpacity = currentBeat >= i ? 0.6 : 0;
      material.opacity += (targetOpacity - material.opacity) * 0.05;
    });
  });

  return (
    <group ref={groupRef}>
      {roses.map((rose, i) => (
        <mesh key={i} position={rose.position} scale={rose.scale}>
          <planeGeometry args={[2, 2]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
