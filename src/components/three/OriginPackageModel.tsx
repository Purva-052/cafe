import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface OriginPackageProps {
  scrollProgress?: number;
}

export const OriginPackageModel: React.FC<OriginPackageProps> = ({ scrollProgress = 0 }) => {
  const bagRef = useRef<THREE.Group>(null);
  const constellationRef = useRef<THREE.Points>(null);

  // Constellation Particles
  const particleCount = 120;
  const { positions, colors } = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const terracotta = new THREE.Color('#C86D51');
    const copper = new THREE.Color('#D49B5E');
    const cream = new THREE.Color('#F7F4EF');

    for (let i = 0; i < particleCount; i++) {
      // Sphere distribution around package
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.2 + Math.random() * 1.5;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const colorChoice = i % 3 === 0 ? terracotta : i % 3 === 1 ? copper : cream;
      col[i * 3] = colorChoice.r;
      col[i * 3 + 1] = colorChoice.g;
      col[i * 3 + 2] = colorChoice.b;
    }
    return { positions: pos, colors: col };
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!bagRef.current) return;

    // Slow organic float
    bagRef.current.rotation.y += delta * 0.4;
    bagRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    bagRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.12;

    // Scroll progress influence
    if (scrollProgress > 0) {
      bagRef.current.rotation.y = scrollProgress * Math.PI * 2 + state.clock.elapsedTime * 0.2;
    }

    // Orbit constellation
    if (constellationRef.current) {
      constellationRef.current.rotation.y -= delta * 0.25;
      constellationRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 3D COFFEE BAG PACKAGE */}
      <group ref={bagRef} scale={[0.85, 0.85, 0.85]}>
        {/* Main Bag Body */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[1.4, 2.2, 0.9, 16, 16, 16]} />
          <meshStandardMaterial
            color="#C86D51"
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>

        {/* Sealed Top Fold */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <boxGeometry args={[1.45, 0.3, 0.12]} />
          <meshStandardMaterial
            color="#2A201A"
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>

        {/* Brushed Copper Label Plate */}
        <mesh position={[0, 0.1, 0.46]}>
          <planeGeometry args={[1.1, 1.4]} />
          <meshStandardMaterial
            color="#1E1713"
            roughness={0.3}
            metalness={0.4}
          />
        </mesh>

        {/* Gold Emblem accent */}
        <mesh position={[0, 0.4, 0.47]}>
          <circleGeometry args={[0.22, 32]} />
          <meshStandardMaterial
            color="#D49B5E"
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </group>

      {/* PARTICLE CONSTELLATION */}
      <points ref={constellationRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          vertexColors
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
