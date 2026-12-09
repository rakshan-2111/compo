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

export const serviceAmcScenes: DemoScene[] = [
  {
    id: 'amc-ticket',
    label: 'Customer Ticket',
    caption: 'A client raises a site fault ticket directly from their AMC portal.',
    durationMs: 4800,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="client-portal / raise-ticket">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">New Service Ticket</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">AMC-2026-19</span>
          </div>
          <div className="border border-rule p-3.5 text-xs">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              Reported Issue · Block B Lobby
            </span>
            <TypedText
              text="NVR Channel 04 signal drop & biometric sync check"
              delayMs={200}
              isReducedMotion={isReducedMotion}
              className="mt-1.5 block text-sm text-ink"
            />
          </div>
          <div className="flex justify-between text-xs text-ink-muted">
            <span>SLA Tier: Priority (Same Day)</span>
            <span className="text-ink">Ticket #ST-408</span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'amc-assign',
    label: 'Dispatch',
    caption: 'Operations assigns the ticket to the nearest qualified technician.',
    durationMs: 4800,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="service-desk / dispatch">
        <div className="relative space-y-4">
          <DemoCursor x="76%" y="62%" clickAtDelay={1.0} isReducedMotion={isReducedMotion} />
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Assign Technician</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Ticket #ST-408</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            <motion.div
              initial={isReducedMotion ? false : { backgroundColor: 'rgba(184,155,94,0)' }}
              animate={{ backgroundColor: 'rgba(184,155,94,0.16)' }}
              transition={{ delay: 1.1, duration: 0.45 }}
              className="flex items-center justify-between px-2 py-3"
            >
              <span className="font-medium text-ink">Arjun M. — Surveillance &amp; LAN</span>
              <span className="text-gold">Assigned · 2.4 km away</span>
            </motion.div>
            <div className="flex items-center justify-between px-2 py-3 text-ink-muted">
              <span>Suresh K. — Fire Safety &amp; PA</span>
              <span>On Site B</span>
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'amc-mobile',
    label: 'Field App',
    caption: 'The technician receives the job brief and asset serials on their phone.',
    durationMs: 4800,
    render: ({ isReducedMotion }) => (
      <div className="flex h-full items-center justify-center p-4">
        <PhoneMockup title="Field Ops">
          <motion.div
            initial={isReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: DEMO_EASE }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                Job #ST-408 · 11:15 AM
              </span>
              <h4 className="mt-2 font-serif text-xl font-light text-ink">
                Block B Lobby — NVR Check
              </h4>
              <ul className="mt-4 space-y-2 border-t border-rule pt-3 text-xs text-ink-muted">
                <li>— Inspect PoE port &amp; RJ45 termination</li>
                <li>— Verify camera #04 night IR feed</li>
                <li>— Capture signed handover photo</li>
              </ul>
            </div>
            <div className="border border-ink bg-ink py-2.5 text-center text-[10px] uppercase tracking-[0.2em] text-paper">
              Job Accepted
            </div>
          </motion.div>
        </PhoneMockup>
      </div>
    ),
  },
  {
    id: 'amc-complete',
    label: 'Completion',
    caption: 'Status turns to completed with a signed customer handover report.',
    durationMs: 4800,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="service-desk / ticket / ST-408">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Resolution Summary</span>
            <motion.span
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.45 }}
              className="border border-gold bg-gold/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink"
            >
              Completed
            </motion.span>
          </div>
          <div className="space-y-2 text-xs text-ink-muted">
            <p className="text-ink">
              Action: Replaced damaged Cat6 patch cord on switch port 04; live feed restored.
            </p>
            <p>Customer Sign-Off: Facility Supervisor · 01:40 PM</p>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'amc-renewal',
    label: 'AMC Renewal',
    caption: 'Upcoming annual maintenance contract renewals surface before expiry.',
    durationMs: 4800,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="service-desk / amc-contracts">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">AMC Renewal Queue</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Auto-Alert</span>
          </div>
          <motion.div
            initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: DEMO_EASE }}
            className="border border-gold bg-gold/10 p-4 text-xs"
          >
            <div className="flex justify-between">
              <span className="font-medium text-ink">Contract #AMC-2026-19 · Comprehensive</span>
              <span className="text-gold">Renews in 14 days</span>
            </div>
            <p className="mt-2 text-ink-muted">
              32 IP Cameras · 2 NVRs · 4 Quarterly Visits Logged · Draft Renewal Quote Ready
            </p>
          </motion.div>
        </div>
      </BrowserMockup>
    ),
  },
];
