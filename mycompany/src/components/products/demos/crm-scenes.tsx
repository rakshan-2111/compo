'use client';

import { motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import {
  BrowserMockup,
  DEMO_EASE,
  DemoCursor,
  TypedText,
} from '@/components/products/demos/ui-primitives';

export const crmScenes: DemoScene[] = [
  {
    id: 'crm-lead',
    label: 'Lead Capture',
    caption: 'Website and referral inquiries enter the pipeline with complete context.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="crm / inbox">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">New Inbound Lead</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Website Form</span>
          </div>
          <div className="border border-rule p-4 text-xs">
            <p className="font-medium text-ink">Southern Medical Campus — Facility Expansion</p>
            <TypedText
              text="Inquiry: Access control + visitor desk for 3 blocks"
              delayMs={220}
              isReducedMotion={isReducedMotion}
              className="mt-2 block text-ink-muted"
            />
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'crm-followup',
    label: 'Follow-Up Queue',
    caption: 'Scheduled callbacks and site visits keep every account moving forward.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="crm / follow-ups">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Today&apos;s Follow-Ups</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">03 Due</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            {[
              { account: 'Southern Medical Campus', task: 'Site survey call · 02:30 PM', active: true },
              { account: 'Travancore Textiles', task: 'Send revised quote · 04:00 PM' },
              { account: 'Horizon Cold Storage', task: 'AMC renewal check-in · Tomorrow' },
            ].map((item, idx) => (
              <motion.div
                key={item.account}
                initial={isReducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.14, duration: 0.55, ease: DEMO_EASE }}
                className={`flex items-center justify-between py-3 ${
                  item.active ? 'bg-gold/10 px-2' : ''
                }`}
              >
                <span className="text-ink">{item.account}</span>
                <span className="text-gold">{item.task}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'crm-quote',
    label: 'Quotation Tracking',
    caption: 'Proposal revisions and buyer approvals remain tied to the account record.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="crm / deals / QT-512">
        <div className="relative space-y-4">
          <DemoCursor x="76%" y="70%" clickAtDelay={1.0} isReducedMotion={isReducedMotion} />
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Proposal #QT-512 · v2</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">₹1,85,000</span>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            Includes hardware schedule, cabling layout, and Year 1 preventive maintenance scope.
          </p>
          <div className="flex justify-end">
            <motion.span
              initial={isReducedMotion ? false : { backgroundColor: '#F5F3EE', color: '#111111' }}
              animate={{ backgroundColor: '#111111', color: '#F5F3EE' }}
              transition={{ delay: 1.15, duration: 0.4 }}
              className="border border-ink px-4 py-2 text-[10px] uppercase tracking-[0.18em]"
            >
              Quote Approved ✓
            </motion.span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'crm-portal',
    label: 'Client Portal',
    caption: 'Clients sign in to download quotes, invoices, and active support records.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="portal / southern-medical">
        <motion.div
          initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: DEMO_EASE }}
          className="space-y-4"
        >
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Client Document Vault</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Verified</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            <div className="flex justify-between py-2.5">
              <span className="text-ink">Approved Quotation #QT-512</span>
              <span className="text-gold">PDF ↓</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-ink">GST Invoice #INV-940</span>
              <span className="text-gold">PDF ↓</span>
            </div>
          </div>
        </motion.div>
      </BrowserMockup>
    ),
  },
  {
    id: 'crm-history',
    label: 'Account Timeline',
    caption: 'Every call note, quote, and service milestone stays preserved in one history.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="crm / account-history">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Chronological Record</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">4 Entries</span>
          </div>
          <div className="space-y-2.5 text-xs text-ink-muted">
            <motion.p
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              14 Dec — Handover checklist archived &amp; Year 1 AMC activated
            </motion.p>
            <motion.p
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              09 Dec — Proposal #QT-512 approved by Facility Director
            </motion.p>
            <motion.p
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              02 Dec — Initial site survey logged by Engineering
            </motion.p>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
];
