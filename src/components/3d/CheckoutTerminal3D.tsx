import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export function CheckoutTerminal3D() {
  const scanRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!scanRef.current) return;
    const y = Math.sin(state.clock.elapsedTime * 2) * 1.2;
    scanRef.current.position.y = y;
  });

  return (
    <group position={[0, 0, -2]}>
      <RoundedBox args={[2.5, 4.0, 0.3]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color="#0a1a1a" emissive="#00f5ff" emissiveIntensity={0.2} metalness={0.8} roughness={0.2} />
      </RoundedBox>
      <Text position={[0, 1.5, 0.16]} fontSize={0.2} color="#00f5ff" anchorX="center">CHECKOUT</Text>
      <Text position={[0, 1.1, 0.16]} fontSize={0.2} color="#00f5ff" anchorX="center">TERMINAL</Text>
      <mesh ref={scanRef} position={[0, 0, 0.16]}>
        <planeGeometry args={[2.2, 0.04]} />
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}
