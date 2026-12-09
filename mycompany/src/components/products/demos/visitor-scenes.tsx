'use client';

import { motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import {
  BrowserMockup,
  DEMO_EASE,
  DemoCursor,
  PhoneMockup,
  TypedText,
} from '@/components/products/demos/ui-primitives';

export const visitorScenes: DemoScene[] = [
  {
    id: 'vis-checkin',
    label: 'Gate Check-In',
    caption: 'Visitor details are entered quickly at reception or via gate QR.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="access / reception-desk">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Visitor Registration</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Main Gate</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-rule p-3">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Guest Name
              </span>
              <TypedText
                text="Prashanth Menon"
                delayMs={200}
                isReducedMotion={isReducedMotion}
                className="mt-1 block text-sm text-ink"
              />
            </div>
            <div className="border border-rule p-3">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Host &amp; Purpose
              </span>
              <TypedText
                text="R. Kumar · Server Room Audit"
                delayMs={550}
                isReducedMotion={isReducedMotion}
                className="mt-1 block text-sm text-ink"
              />
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'vis-approval',
    label: 'Host Approval',
    caption: 'The host receives a mobile prompt and approves entry in one tap.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <div className="flex h-full items-center justify-center p-4">
        <PhoneMockup title="Host Approval">
          <div className="relative flex h-full flex-col justify-between">
            <DemoCursor x="52%" y="78%" clickAtDelay={1.0} isReducedMotion={isReducedMotion} />
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                Lobby Request
              </span>
              <h4 className="mt-2 font-serif text-xl font-light text-ink">Prashanth Menon</h4>
              <p className="mt-1 text-xs text-ink-muted">Purpose: Server Room Audit</p>
            </div>
            <motion.div
              initial={isReducedMotion ? false : { backgroundColor: '#111111', color: '#F5F3EE' }}
              animate={{ backgroundColor: '#B89B5E', color: '#111111' }}
              transition={{ delay: 1.15, duration: 0.4 }}
              className="border border-ink py-2.5 text-center text-[10px] uppercase tracking-[0.2em]"
            >
              Entry Approved ✓
            </motion.div>
          </div>
        </PhoneMockup>
      </div>
    ),
  },
  {
    id: 'vis-pass',
    label: 'Digital Pass',
    caption: 'A time-bound zone pass is issued with photo and QR verification.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="access / issued-pass">
        <motion.div
          initial={isReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: DEMO_EASE }}
          className="mx-auto max-w-sm border border-ink p-5"
        >
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Visitor Pass #VP-092</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Valid 4 Hrs</span>
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
            <p className="text-ink">Prashanth Menon · Authorized Zone: Floor 02</p>
            <p>Host: R. Kumar · Issued 10:12 AM</p>
          </div>
        </motion.div>
      </BrowserMockup>
    ),
  },
  {
    id: 'vis-muster',
    label: 'Active Premises',
    caption: 'Security tracks active visitors on site across reception and gate points.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="access / on-premises">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Active Visitors</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">03 Inside</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            {[
              { name: 'Prashanth Menon', zone: 'Floor 02', state: 'Checked In · 10:12 AM' },
              { name: 'Meera Logistics', zone: 'Loading Bay', state: 'Checked In · 09:45 AM' },
              { name: 'K. Venkat', zone: 'Admin Block', state: 'Checked Out · 10:05 AM' },
            ].map((row, idx) => (
              <motion.div
                key={row.name}
                initial={isReducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.14, duration: 0.55, ease: DEMO_EASE }}
                className="flex items-center justify-between py-3"
              >
                <span className="text-ink">{row.name}</span>
                <span className="text-ink-muted">{row.zone}</span>
                <span className="text-gold">{row.state}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'vis-audit',
    label: 'Audit Archive',
    caption: 'Departure timestamps lock cleanly into searchable compliance logs.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="access / compliance-log">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Monthly Gate Audit</span>
            <motion.span
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="border border-gold px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink"
            >
              Exported PDF
            </motion.span>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            All entry timestamps, host approvals, zone permissions, and checkout records preserved
            for ISO and security audits.
          </p>
        </div>
      </BrowserMockup>
    ),
  },
];
