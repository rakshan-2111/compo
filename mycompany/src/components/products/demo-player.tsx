'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import { DEMO_EASE } from '@/components/products/demos/ui-primitives';
import { useMotionCapabilities } from '@/hooks/use-motion-capabilities';
import { cn } from '@/lib/utils';

interface DemoPlayerProps {
  scenes: DemoScene[];
  productName: string;
  compact?: boolean;
  className?: string;
}

export function DemoPlayer({
  scenes,
  productName,
  compact = false,
  className,
}: DemoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionCapabilities();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [showCaptions, setShowCaptions] = useState(true);

  const activeScene = scenes[sceneIndex] ?? scenes[0];
  const canAutoAdvance = isPlaying && isInView && !prefersReducedMotion;

  // Pause automatically when scrolled out of view; resume when back in view
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Reset to scene 0 when scenes array changes (e.g. hover preview switching products)
  useEffect(() => {
    setSceneIndex(0);
  }, [scenes]);

  // Master timeline timer advancing scenes smoothly in sequence
  useEffect(() => {
    if (!canAutoAdvance || !activeScene) return;

    const timer = window.setTimeout(() => {
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, activeScene.durationMs);

    return () => window.clearTimeout(timer);
  }, [canAutoAdvance, activeScene, scenes.length]);

  const handleRestart = () => {
    setSceneIndex(0);
    if (!prefersReducedMotion) {
      setIsPlaying(true);
    }
  };

  return (
    <div
      ref={containerRef}
      aria-label={`${productName} interactive product demonstration`}
      className={cn(
        'border border-rule bg-obsidian text-ivory',
        compact ? 'p-3' : 'p-4 sm:p-6 lg:p-8',
        className
      )}
    >
      {/* Stage */}
      <div
        className={cn(
          'relative w-full overflow-hidden border border-rule-dark bg-paper',
          compact ? 'h-[270px]' : 'h-[360px] sm:h-[440px] lg:h-[480px]'
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: DEMO_EASE }}
            className="h-full w-full"
          >
            {activeScene.render({ isReducedMotion: prefersReducedMotion, compact })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption strip */}
      {showCaptions && (
        <div
          aria-live="polite"
          className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-rule-dark pt-3"
        >
          <p className="text-xs leading-relaxed text-ivory sm:text-sm">
            <span className="mr-3 text-[10px] uppercase tracking-[0.2em] text-gold">
              0{sceneIndex + 1} / 0{scenes.length} · {activeScene.label}
            </span>
            <span className="text-ivory-muted">{activeScene.caption}</span>
          </p>
        </div>
      )}

      {/* Scene progress segments (clickable) */}
      <div
        role="tablist"
        aria-label="Demo scenes"
        className="mt-3 grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${scenes.length}, minmax(0, 1fr))` }}
      >
        {scenes.map((scene, idx) => {
          const isCurrent = idx === sceneIndex;
          const isCompleted = idx < sceneIndex;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Scene ${idx + 1}: ${scene.label}`}
              onClick={() => setSceneIndex(idx)}
              className="group py-1.5 text-left"
            >
              <span className="block h-[2px] w-full overflow-hidden bg-rule-dark">
                {isCurrent && canAutoAdvance ? (
                  <motion.span
                    key={`${scene.id}-fill-${sceneIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: scene.durationMs / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="block h-full w-full bg-gold"
                  />
                ) : (
                  <span
                    className={cn(
                      'block h-full transition-colors',
                      isCurrent || isCompleted ? 'w-full bg-gold' : 'w-0'
                    )}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Minimal hairline controls */}
      {!compact && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-dark pt-4 text-[11px] uppercase tracking-[0.2em]">
          <div className="flex flex-wrap items-center gap-2">
            {prefersReducedMotion ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSceneIndex((prev) => (prev - 1 + scenes.length) % scenes.length)
                  }
                  className="border border-rule-dark px-3.5 py-2 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setSceneIndex((prev) => (prev + 1) % scenes.length)}
                  className="border border-rule-dark px-3.5 py-2 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  Next →
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="border border-rule-dark px-4 py-2 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            )}

            <button
              type="button"
              onClick={handleRestart}
              className="border border-rule-dark px-4 py-2 text-ivory-muted transition-colors hover:border-ivory hover:text-ivory"
            >
              Restart
            </button>
          </div>

          <button
            type="button"
            aria-pressed={showCaptions}
            onClick={() => setShowCaptions((c) => !c)}
            className="border border-rule-dark px-4 py-2 text-ivory-muted transition-colors hover:border-ivory hover:text-ivory"
          >
            {showCaptions ? 'Hide captions' : 'Show captions'}
          </button>
        </div>
      )}
    </div>
  );
}
