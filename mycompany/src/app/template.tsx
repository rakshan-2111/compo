'use client';

import { motion } from 'framer-motion';
import { useMotionCapabilities } from '@/hooks/use-motion-capabilities';

export default function Template({ children }: { children: React.ReactNode }) {
  const { prefersReducedMotion } = useMotionCapabilities();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
