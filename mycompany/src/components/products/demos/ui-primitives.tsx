'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const DEMO_EASE = [0.22, 1, 0.36, 1] as const;

interface BrowserMockupProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function BrowserMockup({ title, children, className }: BrowserMockupProps) {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col overflow-hidden border border-rule bg-paper text-ink',
        className
      )}
    >
      {/* Slim monochrome chrome bar */}
      <div className="flex items-center justify-between border-b border-rule bg-[#ECE9E1] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full border border-ink/30" />
          <span className="h-2 w-2 rounded-full border border-ink/30" />
          <span className="h-2 w-2 rounded-full border border-gold bg-gold/60" />
        </div>
        <span className="truncate text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          {title}
        </span>
        <span className="text-[10px] tracking-[0.16em] text-gold">LIVE</span>
      </div>
      <div className="relative flex-1 overflow-hidden p-4 sm:p-6">{children}</div>
    </div>
  );
}

interface PhoneMockupProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function PhoneMockup({ title, children, className }: PhoneMockupProps) {
  return (
    <div
      className={cn(
        'mx-auto flex h-full w-full max-w-[290px] flex-col overflow-hidden border border-ink/25 bg-paper text-ink',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-rule bg-obsidian px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-ivory">
        <span>{title}</span>
        <span className="text-gold">09:30</span>
      </div>
      <div className="relative flex-1 overflow-hidden p-4">{children}</div>
    </div>
  );
}

interface CountUpValueProps {
  target: number;
  prefix?: string;
  suffix?: string;
  formatIndian?: boolean;
  isReducedMotion?: boolean;
}

export function CountUpValue({
  target,
  prefix = '',
  suffix = '',
  formatIndian = true,
  isReducedMotion = false,
}: CountUpValueProps) {
  const [value, setValue] = useState(isReducedMotion ? target : 0);

  useEffect(() => {
    if (isReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, isReducedMotion]);

  const formatted = formatIndian
    ? new Intl.NumberFormat('en-IN').format(value)
    : String(value);

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface TypedTextProps {
  text: string;
  delayMs?: number;
  isReducedMotion?: boolean;
  className?: string;
}

export function TypedText({
  text,
  delayMs = 250,
  isReducedMotion = false,
  className,
}: TypedTextProps) {
  const [shownCount, setShownCount] = useState(isReducedMotion ? text.length : 0);

  useEffect(() => {
    if (isReducedMotion) {
      setShownCount(text.length);
      return;
    }

    setShownCount(0);
    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setShownCount((prev) => {
          if (prev >= text.length) {
            if (intervalId) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 28);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, delayMs, isReducedMotion]);

  return (
    <span className={className}>
      {text.slice(0, shownCount)}
      {!isReducedMotion && shownCount < text.length && (
        <span className="ml-0.5 inline-block h-3.5 w-[1px] bg-gold align-middle" aria-hidden="true" />
      )}
    </span>
  );
}

interface DemoCursorProps {
  x: string;
  y: string;
  clickAtDelay?: number;
  isReducedMotion?: boolean;
}

export function DemoCursor({
  x,
  y,
  clickAtDelay = 0.9,
  isReducedMotion = false,
}: DemoCursorProps) {
  if (isReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ left: '16%', top: '72%', opacity: 0 }}
      animate={{
        left: x,
        top: y,
        opacity: 1,
        scale: [1, 1, 0.85, 1],
      }}
      transition={{
        left: { duration: 0.9, ease: DEMO_EASE },
        top: { duration: 0.9, ease: DEMO_EASE },
        opacity: { duration: 0.35 },
        scale: { times: [0, 0.72, 0.86, 1], duration: clickAtDelay + 0.45, ease: DEMO_EASE },
      }}
      className="pointer-events-none absolute z-20 -translate-x-1 -translate-y-1"
    >
      {/* Crisp editorial pointer */}
      <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
        <path
          d="M2 2L15 10L8.5 11.5L5.5 17.5L2 2Z"
          fill="#111111"
          stroke="#F5F3EE"
          strokeWidth="1.2"
        />
      </svg>
    </motion.div>
  );
}
