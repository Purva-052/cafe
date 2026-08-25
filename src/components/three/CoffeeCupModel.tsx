import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CoffeeCupProps {
  scrollProgress?: number;
  interactive?: boolean;
}

export const CoffeeCupModel: React.FC<CoffeeCupProps> = ({ scrollProgress = 0, interactive = true }) => {
  const groupRef = useRef<THREE.Group>(null);
  const cupRef = useRef<THREE.Group>(null);
  const beansGroupRef = useRef<THREE.Group>(null);
  const steamRef = useRef<THREE.Points>(null);

  // Generate steam particle geometry
  const particleCount = 45;
  const steamPositions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.7; // x
      pos[i * 3 + 1] = Math.random() * 1.8 + 0.4; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.7; // z
    }
    return pos;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth continuous rotation
    groupRef.current.rotation.y += delta * 0.35;

    // Interactive mouse parallax tilt
    if (interactive) {
      const targetX = (state.pointer.y * 0.25);
      const targetY = (state.pointer.x * 0.35);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetY * 0.5, 0.05);
    }

    // Scroll progress influence
    if (cupRef.current) {
      cupRef.current.rotation.x = THREE.MathUtils.lerp(cupRef.current.rotation.x, scrollProgress * Math.PI * 0.5, 0.1);
      cupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    }

    // Orbiting beans rotation
    if (beansGroupRef.current) {
      beansGroupRef.current.rotation.y -= delta * 0.5;
    }

    // Animate steam particles rising
    if (steamRef.current) {
      const positions = steamRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += delta * 0.4;
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 2 + i) * 0.002;
        if (positions[i * 3 + 1] > 2.2) {
          positions[i * 3 + 1] = 0.4;
        }
      }
      steamRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* CUP ASSEMBLY */}
      <group ref={cupRef}>
        {/* Outer Ceramic Body */}
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.9, 0.6, 1.2, 32, 1, true]} />
          <meshStandardMaterial
            color="#2A201A"
            roughness={0.65}
            metalness={0.1}
            bumpScale={0.02}
          />
        </mesh>

        {/* Terracotta / Copper Band detail */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.76, 0.72, 0.15, 32]} />
          <meshStandardMaterial
            color="#C86D51"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Cup Inner Glaze */}
        <mesh position={[0, 0.51, 0]}>
          <cylinderGeometry args={[0.88, 0.58, 1.18, 32]} />
          <meshStandardMaterial
            color="#181310"
            roughness={0.2}
            metalness={0.3}
          />
        </mesh>

        {/* Ceramic Base */}
        <mesh position={[0, -0.12, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.62, 0.55, 0.08, 32]} />
          <meshStandardMaterial color="#1E1713" roughness={0.7} />
        </mesh>

        {/* Handle */}
        <mesh position={[0.95, 0.5, 0]} rotation={[0, 0, -Math.PI / 8]} castShadow>
          <torusGeometry args={[0.35, 0.09, 16, 32, Math.PI * 1.2]} />
          <meshStandardMaterial color="#2A201A" roughness={0.6} />
        </mesh>

        {/* Liquid Espresso Surface */}
        <mesh position={[0, 0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.84, 32]} />
          <meshStandardMaterial
            color="#25160E"
            roughness={0.15}
            metalness={0.4}
          />
        </mesh>

        {/* Golden Crema Ring */}
        <mesh position={[0, 0.96, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.5, 0.83, 32]} />
          <meshStandardMaterial
            color="#D49B5E"
            roughness={0.4}
            metalness={0.2}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Saucer Plate */}
        <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.55, 1.2, 0.12, 32]} />
          <meshStandardMaterial
            color="#1F1814"
            roughness={0.6}
            metalness={0.15}
          />
        </mesh>
      </group>

      {/* FLOATING ORBITING COFFEE BEANS */}
      <group ref={beansGroupRef}>
        {[0, 1.2, 2.4, 3.6, 4.8].map((angle, idx) => {
          const radius = 1.8 + (idx % 2) * 0.4;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = (idx % 3) * 0.4 - 0.2;

          return (
            <mesh key={idx} position={[x, y, z]} rotation={[idx, angle, idx * 0.5]} scale={[0.16, 0.22, 0.14]} castShadow>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial
                color="#3D281D"
                roughness={0.4}
                metalness={0.1}
              />
            </mesh>
          );
        })}
      </group>

      {/* RISING STEAM PARTICLES */}
      <points ref={steamRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[steamPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#F7F4EF"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};
