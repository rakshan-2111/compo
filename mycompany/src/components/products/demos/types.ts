import type { ReactNode } from 'react';

export interface DemoScene {
  id: string;
  label: string;
  caption: string;
  durationMs: number;
  render: (opts: { isReducedMotion: boolean; compact?: boolean }) => ReactNode;
}
