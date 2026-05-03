import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useCartStore } from '../../stores/cartStore';

export function CartStation3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  const cart = useCartStore(s => s.cart);
  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
  });

  return (
    <group position={[7, 0, 0]}>
      <RoundedBox ref={meshRef} args={[1.8, 3.0, 0.2]} radius={0.1} smoothness={4}>
        <meshStandardMaterial
          color="#1a0a2e"
          emissive="#8b00ff"
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.3}
        />
      </RoundedBox>
      <Text position={[0, 1.0, 0.12]} fontSize={0.18} color="#00f5ff" anchorX="center">CART</Text>
      <Text position={[0, 0.5, 0.12]} fontSize={0.45} color="#ffffff" anchorX="center">{String(itemCount)}</Text>
      <Text position={[0, 0.0, 0.12]} fontSize={0.14} color="#8b00ff" anchorX="center">ITEMS</Text>
      <Text position={[0, -0.6, 0.12]} fontSize={0.16} color="#00ff88" anchorX="center">
        {`$${cart.total.toFixed(2)}`}
      </Text>
    </group>
  );
}
