'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { useMotionCapabilities } from '@/hooks/use-motion-capabilities';

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const { prefersReducedMotion, isTouchDevice } = useMotionCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || isTouchDevice) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion, isTouchDevice]);

  return <>{children}</>;
}
