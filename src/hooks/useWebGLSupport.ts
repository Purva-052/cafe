import { useState, useEffect } from 'react';

export type QualityTier = 'HIGH' | 'MEDIUM' | 'LOW' | 'FALLBACK';

export interface WebGLState {
  supported: boolean;
  tier: QualityTier;
  dpr: number;
  isMobile: boolean;
}

export function useWebGLSupport(): WebGLState {
  const [state, setState] = useState<WebGLState>({
    supported: true,
    tier: 'HIGH',
    dpr: 1.5,
    isMobile: false,
  });

  useEffect(() => {
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

    // Check WebGL context support
    let isSupported = false;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      isSupported = !!gl;
    } catch {
      isSupported = false;
    }

    if (!isSupported) {
      setState({
        supported: false,
        tier: 'FALLBACK',
        dpr: 1,
        isMobile: isMobileDevice,
      });
      return;
    }

    // Determine performance tier
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    let calculatedTier: QualityTier = 'HIGH';
    let targetDPR = Math.min(devicePixelRatio, 1.5);

    if (isMobileDevice) {
      if (hardwareConcurrency <= 4) {
        calculatedTier = 'LOW';
        targetDPR = 1;
      } else {
        calculatedTier = 'MEDIUM';
        targetDPR = 1.25;
      }
    } else {
      if (hardwareConcurrency >= 8) {
        calculatedTier = 'HIGH';
        targetDPR = Math.min(devicePixelRatio, 1.75);
      } else {
        calculatedTier = 'MEDIUM';
        targetDPR = 1.25;
      }
    }

    setState({
      supported: true,
      tier: calculatedTier,
      dpr: targetDPR,
      isMobile: isMobileDevice,
    });
  }, []);

  return state;
}
