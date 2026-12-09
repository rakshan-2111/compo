'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useMotionCapabilities } from '@/hooks/use-motion-capabilities';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

interface MaskedLinesProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

export function MaskedLines({
  lines,
  className,
  lineClassName,
  delay = 0.08,
}: MaskedLinesProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  return (
    <span className={cn('block', className)}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]">
          {prefersReducedMotion ? (
            <span className={cn('block', lineClassName)}>{line}</span>
          ) : (
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.95,
                delay: delay + index * 0.12,
                ease: EASE,
              }}
              className={cn('block', lineClassName)}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  );
}

interface EditorialFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function EditorialFade({ children, className, delay = 0 }: EditorialFadeProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialImageRevealProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
  sizes?: string;
}

export function EditorialImageReveal({
  src,
  alt,
  priority = false,
  className,
  aspectClassName = 'aspect-[16/10]',
  sizes = '(max-width: 768px) 100vw, 75vw',
}: EditorialImageRevealProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  if (prefersReducedMotion) {
    return (
      <div className={cn('relative overflow-hidden bg-ink/5', aspectClassName, className)}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover grayscale contrast-[1.04]"
        />
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-ink/5', aspectClassName, className)}>
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        {...(priority
          ? { animate: { opacity: 1, scale: 1 } }
          : {
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true, amount: 0.05 },
            })}
        transition={{ duration: 1.05, ease: EASE }}
        className="relative h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover grayscale contrast-[1.04] transition-transform duration-700 ease-out"
        />
      </motion.div>
    </div>
  );
}
