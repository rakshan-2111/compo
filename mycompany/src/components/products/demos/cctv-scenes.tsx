'use client';

import { motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import {
  BrowserMockup,
  CountUpValue,
  DEMO_EASE,
  DemoCursor,
} from '@/components/products/demos/ui-primitives';

export const cctvScenes: DemoScene[] = [
  {
    id: 'cctv-health',
    label: 'Camera Matrix',
    caption: 'Concept view: camera and NVR uptime loads across branch locations.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="security-concept / camera-health">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Camera &amp; NVR Status</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Concept UI</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { label: 'Active Feeds', value: 47 },
              { label: 'Alerts', value: 1 },
              { label: 'Retention', value: 30 },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.14, duration: 0.6, ease: DEMO_EASE }}
                className="min-w-0 border border-rule p-2 sm:p-3"
              >
                <span className="block truncate text-[9px] uppercase tracking-[0.14em] text-ink-muted sm:text-[10px] sm:tracking-[0.18em]">
                  {stat.label}
                </span>
                <span className="mt-1.5 block font-serif text-lg font-light text-ink sm:text-2xl">
                  <CountUpValue
                    target={stat.value}
                    formatIndian={false}
                    isReducedMotion={isReducedMotion}
                  />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'cctv-alert',
    label: 'Zone Alert',
    caption: 'Offline camera or storage threshold triggers a clear operational alert.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="security-concept / alerts">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Active Telemetry Alerts</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Priority Queue</span>
          </div>
          <motion.div
            initial={isReducedMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: DEMO_EASE }}
            className="border border-gold bg-gold/10 p-4 text-xs"
          >
            <div className="flex justify-between">
              <span className="font-medium text-ink">CAM-09 · Warehouse East Gate</span>
              <span className="text-gold">Signal Lost · 11:04 AM</span>
            </div>
            <p className="mt-1.5 text-ink-muted">
              PoE link heartbeat missed on NVR-02 · Suggested check: cable or injector power.
            </p>
          </motion.div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'cctv-storage',
    label: 'NVR Storage',
    caption: 'Recorder drive health and retention capacity remain visible at a glance.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="security-concept / nvr-storage">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Recorder Storage Health</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">4 NVRs</span>
          </div>
          <div className="space-y-3 text-xs">
            {[
              { name: 'NVR-01 Main Office', used: 68 },
              { name: 'NVR-02 Warehouse', used: 82 },
              { name: 'NVR-03 Perimeter', used: 54 },
            ].map((nvr, idx) => (
              <div key={nvr.name} className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-ink">{nvr.name}</span>
                  <span className="text-ink-muted">{nvr.used}% Allocated</span>
                </div>
                <div className="h-1.5 bg-rule">
                  <motion.div
                    initial={isReducedMotion ? { width: `${nvr.used}%` } : { width: '0%' }}
                    animate={{ width: `${nvr.used}%` }}
                    transition={{ delay: idx * 0.15, duration: 0.85, ease: DEMO_EASE }}
                    className={idx === 1 ? 'h-full bg-gold' : 'h-full bg-ink'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'cctv-incident',
    label: 'Incident Log',
    caption: 'Supervisors log verified events and dispatch maintenance tickets.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="security-concept / incidents">
        <div className="relative space-y-4">
          <DemoCursor x="76%" y="76%" clickAtDelay={1.0} isReducedMotion={isReducedMotion} />
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Incident Entry #INC-204</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Logged</span>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            CAM-09 offline event escalated to Service &amp; AMC queue for same-day hardware
            inspection.
          </p>
          <div className="flex justify-end">
            <motion.span
              initial={isReducedMotion ? false : { backgroundColor: '#F5F3EE', color: '#111111' }}
              animate={{ backgroundColor: '#111111', color: '#F5F3EE' }}
              transition={{ delay: 1.15, duration: 0.4 }}
              className="border border-ink px-4 py-2 text-[10px] uppercase tracking-[0.2em]"
            >
              Dispatch Created →
            </motion.span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'cctv-summary',
    label: 'Daily Digest',
    caption: 'Automated daily security health summary archives cleanly for review.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="security-concept / daily-digest">
        <motion.div
          initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: DEMO_EASE }}
          className="space-y-4"
        >
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">24-Hour Health Report</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">All Sites</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            <div className="flex justify-between py-2.5">
              <span className="text-ink-muted">Camera Availability</span>
              <span className="text-ink">98.4%</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-ink-muted">Fire &amp; Alarm Panel Heartbeat</span>
              <span className="text-gold">Nominal</span>
            </div>
          </div>
        </motion.div>
      </BrowserMockup>
    ),
  },
];
