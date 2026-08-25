import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { StudioLighting } from './Lighting';
import { CoffeeCupModel } from './CoffeeCupModel';
import { OriginPackageModel } from './OriginPackageModel';
import { WebGLFallback } from './WebGLFallback';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

interface CanvasContainerProps {
  sceneType?: 'cup' | 'package';
  scrollProgress?: number;
  interactive?: boolean;
  className?: string;
}

export const CanvasContainer: React.FC<CanvasContainerProps> = ({
  sceneType = 'cup',
  scrollProgress = 0,
  interactive = true,
  className = 'w-full h-full min-h-[350px]',
}) => {
  const { supported, dpr, isMobile } = useWebGLSupport();

  if (!supported) {
    return <WebGLFallback mode={sceneType} />;
  }

  // Adjust camera position based on screen width
  const cameraZ = isMobile ? 5.2 : 4.2;

  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 0, cameraZ], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: interactive ? 'auto' : 'none' }}
      >
        <StudioLighting />
        <Suspense fallback={null}>
          {sceneType === 'cup' ? (
            <CoffeeCupModel scrollProgress={scrollProgress} interactive={interactive} />
          ) : (
            <OriginPackageModel scrollProgress={scrollProgress} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
