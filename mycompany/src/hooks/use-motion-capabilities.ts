'use client';

import { useEffect, useState } from 'react';

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  isLowPower: boolean;
  isTouchDevice: boolean;
  allowHeavy3D: boolean;
}

export function useMotionCapabilities(): MotionCapabilities {
  const [state, setState] = useState<MotionCapabilities>({
    prefersReducedMotion: false,
    isLowPower: false,
    isTouchDevice: false,
    allowHeavy3D: false,
  });

  useEffect(() => {
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mediaCoarse = window.matchMedia('(pointer: coarse)');

    const evaluate = () => {
      const reduced = mediaMotion.matches;
      const touch = mediaCoarse.matches || window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency ?? 8;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      const lowPower = cores <= 2 || memory <= 2;

      let hasWebGL = false;
      try {
        const canvas = document.createElement('canvas');
        hasWebGL = !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
      } catch {
        hasWebGL = false;
      }

      setState({
        prefersReducedMotion: reduced,
        isLowPower: lowPower,
        isTouchDevice: touch,
        allowHeavy3D: !reduced && !lowPower && !touch && hasWebGL,
      });
    };

    evaluate();
    mediaMotion.addEventListener('change', evaluate);
    mediaCoarse.addEventListener('change', evaluate);
    window.addEventListener('resize', evaluate, { passive: true });

    return () => {
      mediaMotion.removeEventListener('change', evaluate);
      mediaCoarse.removeEventListener('change', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, []);

  return state;
}
