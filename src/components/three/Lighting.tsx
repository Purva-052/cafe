import React from 'react';

export const StudioLighting: React.FC = () => {
  return (
    <>
      {/* Ambient warm fill */}
      <ambientLight intensity={0.8} color="#F5EFEB" />
      
      {/* Primary key light - Warm sun/studio spotlight */}
      <directionalLight
        position={[4, 6, 4]}
        intensity={2.2}
        color="#F0D9C0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0001}
      />
      
      {/* Warm Terracotta Rim light */}
      <directionalLight
        position={[-5, 3, -3]}
        intensity={1.8}
        color="#C86D51"
      />
      
      {/* Copper accent fill from bottom */}
      <pointLight position={[0, -3, 2]} intensity={1.2} color="#D49B5E" distance={10} />
    </>
  );
};
