import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  started: boolean;
  currentBeat: number;
}

export default function CameraRig({ started, currentBeat }: CameraRigProps) {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 0, 8));
  const targetRotation = useRef(new THREE.Euler(0, 0, 0));

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (!started) {
      // Pre-start: gentle idle movement
      camera.position.x = Math.sin(time * 0.2) * 0.5;
      camera.position.y = Math.cos(time * 0.3) * 0.3;
      camera.lookAt(0, 0, 0);
    } else {
      // After start: dynamic camera based on beat
      const beatOffset = currentBeat * 0.5;
      targetPosition.current.set(
        Math.sin(time * 0.15 + beatOffset) * 2,
        Math.cos(time * 0.2 + beatOffset) * 1.5,
        8 - currentBeat * 0.5
      );

      // Smooth camera movement
      camera.position.lerp(targetPosition.current, delta * 0.5);
      
      // Gentle rotation
      targetRotation.current.set(
        Math.sin(time * 0.1) * 0.05,
        Math.cos(time * 0.15) * 0.05,
        0
      );
      camera.rotation.x += (targetRotation.current.x - camera.rotation.x) * delta;
      camera.rotation.y += (targetRotation.current.y - camera.rotation.y) * delta;

      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}
