import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingHeartsProps {
  started: boolean;
}

export default function FloatingHearts({ started }: FloatingHeartsProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Create heart shape
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.5, y + 0.5);
    shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
    shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1.0, y);
    shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);
    return shape;
  }, []);

  // Generate heart positions
  const hearts = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ),
      scale: 0.3 + Math.random() * 0.4,
      speed: 0.5 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current || !started) return;

    const time = state.clock.getElapsedTime();
    groupRef.current.children.forEach((heart, i) => {
      const data = hearts[i];
      heart.position.y = data.position.y + Math.sin(time * data.speed + data.offset) * 1.5;
      heart.rotation.z = Math.sin(time * 0.5 + data.offset) * 0.3;
      
      // Gentle pulsing
      const pulse = 1 + Math.sin(time * 2 + data.offset) * 0.1;
      heart.scale.setScalar(data.scale * pulse);
    });
  });

  return (
    <group ref={groupRef}>
      {hearts.map((heart, i) => (
        <mesh key={i} position={heart.position}>
          <extrudeGeometry
            args={[
              heartShape,
              {
                depth: 0.3,
                bevelEnabled: true,
                bevelThickness: 0.1,
                bevelSize: 0.1,
                bevelSegments: 3
              }
            ]}
          />
          <meshStandardMaterial
            color="#ff69b4"
            emissive="#ff1493"
            emissiveIntensity={0.3}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}
