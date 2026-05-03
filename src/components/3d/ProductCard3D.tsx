import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Product } from '../../models';

interface ProductCard3DProps {
  product: Product;
  position: [number, number, number];
  onClick: (product: Product) => void;
}

export function ProductCard3D({ product, position, onClick }: ProductCard3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const targetScale = useRef(1);

  useFrame(() => {
    if (!meshRef.current) return;
    const scale = hovered ? 1.08 : 1;
    targetScale.current += (scale - targetScale.current) * 0.1;
    meshRef.current.scale.setScalar(targetScale.current);
    if (clicked) {
      meshRef.current.scale.setScalar(1.15);
    }
  });

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 200);
    onClick(product);
  };

  const color = new THREE.Color(product.imageColor);
  const emissiveColor = new THREE.Color(product.imageColor);

  return (
    <group position={position}>
      <RoundedBox
        ref={meshRef}
        args={[1.6, 2.0, 0.12]}
        radius={0.08}
        smoothness={4}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={color}
          emissive={emissiveColor}
          emissiveIntensity={hovered ? 0.5 : 0.15}
          metalness={0.3}
          roughness={0.4}
          transparent
          opacity={0.85}
        />
      </RoundedBox>

      <Text
        position={[0, 0.5, 0.07]}
        fontSize={0.18}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.4}
        textAlign="center"
      >
        {product.name}
      </Text>

      <Text
        position={[0, 0.1, 0.07]}
        fontSize={0.22}
        color="#00f5ff"
        anchorX="center"
        anchorY="middle"
      >
        {`$${product.price.toFixed(2)}`}
      </Text>

      <Text
        position={[0, -0.2, 0.07]}
        fontSize={0.12}
        color="rgba(255,255,255,0.6)"
        anchorX="center"
        anchorY="middle"
      >
        {product.sku}
      </Text>

      <Text
        position={[0, -0.55, 0.07]}
        fontSize={0.13}
        color={product.stock < 10 ? '#ff4444' : '#00ff88'}
        anchorX="center"
        anchorY="middle"
      >
        {`Stock: ${product.stock}`}
      </Text>

      {hovered && (
        <mesh position={[0, 0, -0.07]}>
          <planeGeometry args={[1.7, 2.1]} />
          <meshBasicMaterial color={product.imageColor} transparent opacity={0.15} />
        </mesh>
      )}
    </group>
  );
}
