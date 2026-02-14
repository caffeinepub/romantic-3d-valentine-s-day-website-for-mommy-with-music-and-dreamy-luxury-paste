import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

interface HeartParticlesProps {
  started: boolean;
}

export default function HeartParticles({ started }: HeartParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Load heart particle texture
  const texture = useLoader(THREE.TextureLoader, '/assets/generated/heart-particles.dim_1024x1024.png');

  // Generate particle positions and data
  const [positions, scales, speeds] = useMemo(() => {
    const count = 100;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20;
      scales[i] = Math.random() * 0.5 + 0.2;
      speeds[i] = Math.random() * 0.5 + 0.3;
    }

    return [positions, scales, speeds];
  }, []);

  // Create geometry with attributes
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('scale', new THREE.BufferAttribute(scales, 1));
    return geo;
  }, [positions, scales]);

  useFrame((state) => {
    if (!pointsRef.current || !started) return;

    const time = state.clock.getElapsedTime();
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < positions.length; i += 3) {
      const speed = speeds[i / 3];
      positions[i + 1] += Math.sin(time * speed) * 0.01;
      positions[i] += Math.cos(time * speed * 0.5) * 0.005;

      // Reset particles that drift too far
      if (positions[i + 1] > 10) positions[i + 1] = -10;
      if (positions[i + 1] < -10) positions[i + 1] = 10;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = time * 0.05;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.5}
        map={texture}
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={false}
        sizeAttenuation
      />
    </points>
  );
}
