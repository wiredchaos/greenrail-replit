import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Stars } from '@react-three/drei';
import { ProductCard3D } from './ProductCard3D';
import { CartStation3D } from './CartStation3D';
import { Product } from '../../models';

interface Scene3DProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[-5, 5, 5]} color="#00f5ff" intensity={2} />
      <pointLight position={[5, 5, -5]} color="#ff00ff" intensity={1.5} />
      <pointLight position={[0, 8, 0]} color="#8b00ff" intensity={1} />
      <pointLight position={[0, -2, 0]} color="#00ff88" intensity={0.5} />
    </>
  );
}

function ProductGrid({ products, onProductClick }: { products: Product[]; onProductClick: (p: Product) => void }) {
  const cols = 4;
  const spacingX = 2.0;
  const spacingZ = 2.5;

  return (
    <>
      {products.map((product, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = (col - (cols - 1) / 2) * spacingX;
        const z = -row * spacingZ;
        return (
          <ProductCard3D
            key={product.id}
            product={product}
            position={[x, 0, z]}
            onClick={onProductClick}
          />
        );
      })}
    </>
  );
}

export function Scene3D({ products, onProductClick }: Scene3DProps) {
  return (
    <Canvas
      camera={{ position: [0, 4, 10], fov: 60 }}
      style={{ background: '#0a0a0f', height: '100%', width: '100%' }}
      shadows
    >
      <fog attach="fog" args={['#0a0a0f', 15, 40]} />
      <SceneLights />
      <Stars radius={100} depth={50} count={3000} factor={4} />
      <Suspense fallback={null}>
        <ProductGrid products={products} onProductClick={onProductClick} />
        <CartStation3D />
      </Suspense>
      <Grid
        position={[0, -1.2, 0]}
        args={[40, 40]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#1a1a3e"
        sectionSize={4}
        sectionThickness={1}
        sectionColor="#00f5ff"
        fadeDistance={30}
        fadeStrength={1}
      />
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={4}
        maxDistance={25}
      />
    </Canvas>
  );
}
