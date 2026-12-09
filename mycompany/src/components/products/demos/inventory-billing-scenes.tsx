'use client';

import { motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import {
  BrowserMockup,
  CountUpValue,
  DEMO_EASE,
  DemoCursor,
  TypedText,
} from '@/components/products/demos/ui-primitives';

export const inventoryBillingScenes: DemoScene[] = [
  {
    id: 'inv-stock',
    label: 'Stock Register',
    caption: 'Itemized stock balances, HSN codes, and reorder alerts stay synchronized.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="billing / stock-register">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Item Catalogue</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">HSN Indexed</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            {[
              { item: '4MP IP Bullet Camera', hsn: '8525', stock: '44 Units', rate: '₹3,200' },
              { item: '8-Channel NVR Unit', hsn: '8521', stock: '12 Units', rate: '₹8,900' },
              { item: 'Biometric Terminal', hsn: '8471', stock: '18 Units', rate: '₹6,400' },
            ].map((row, idx) => (
              <motion.div
                key={row.item}
                initial={isReducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.14, duration: 0.55, ease: DEMO_EASE }}
                className="grid grid-cols-12 py-3"
              >
                <span className="col-span-5 text-ink">{row.item}</span>
                <span className="col-span-2 text-ink-muted">HSN {row.hsn}</span>
                <span className="col-span-3 text-gold">{row.stock}</span>
                <span className="col-span-2 text-right text-ink">{row.rate}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'inv-quote',
    label: 'Quotation',
    caption: 'A clean itemized quotation is drafted and shared with the buyer.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="billing / quotations / QT-302">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Quotation #QT-302</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Draft</span>
          </div>
          <div className="border border-rule p-3.5 text-xs">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              Client
            </span>
            <TypedText
              text="Kanyakumari Agro Mills Pvt Ltd"
              delayMs={200}
              isReducedMotion={isReducedMotion}
              className="mt-1 block text-sm text-ink"
            />
          </div>
          <div className="flex justify-between text-xs text-ink-muted">
            <span>12 Cameras + 2 NVRs + Installation</span>
            <span className="font-medium text-ink">₹64,900 incl. GST</span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'inv-convert',
    label: 'GST Invoice',
    caption: 'Accepted quotes convert directly into GST tax invoices with one click.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="billing / convert-to-invoice">
        <div className="relative space-y-4">
          <DemoCursor x="76%" y="26%" clickAtDelay={1.0} isReducedMotion={isReducedMotion} />
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">GST Tax Invoice</span>
            <motion.span
              initial={isReducedMotion ? false : { backgroundColor: '#F5F3EE', color: '#111111' }}
              animate={{ backgroundColor: '#111111', color: '#F5F3EE' }}
              transition={{ delay: 1.15, duration: 0.4 }}
              className="border border-ink px-3 py-1 text-[10px] uppercase tracking-[0.18em]"
            >
              Invoice #INV-914
            </motion.span>
          </div>
          <div className="space-y-2 text-xs text-ink-muted">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-ink">₹55,000.00</span>
            </div>
            <div className="flex justify-between">
              <span>CGST 9% + SGST 9%</span>
              <span className="text-ink">₹9,900.00</span>
            </div>
            <div className="flex justify-between border-t border-rule pt-2 text-sm text-ink">
              <span>Grand Total</span>
              <span className="font-medium">₹64,900.00</span>
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'inv-deduct',
    label: 'Auto Stock Update',
    caption: 'Billed quantities deduct cleanly from warehouse stock without re-entry.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="billing / stock-movement">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Automatic Adjustment</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Synced</span>
          </div>
          <motion.div
            initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: DEMO_EASE }}
            className="divide-y divide-rule border-y border-rule text-xs"
          >
            <div className="flex justify-between py-3">
              <span className="text-ink">4MP IP Bullet Camera</span>
              <span className="text-ink-muted">44 → 32 Units</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-ink">8-Channel NVR Unit</span>
              <span className="text-ink-muted">12 → 10 Units</span>
            </div>
          </motion.div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'inv-payment',
    label: 'Payment Settlement',
    caption: 'UPI or NEFT receipts reconcile receivables and close the billing cycle.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="billing / receipts">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Payment Recorded</span>
            <span className="border border-gold bg-gold/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink">
              Paid
            </span>
          </div>
          <div className="border border-rule p-4">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              Settled Amount
            </span>
            <span className="mt-1 block font-serif text-3xl font-light text-ink">
              <CountUpValue target={64900} prefix="₹" isReducedMotion={isReducedMotion} />
            </span>
            <span className="mt-1 block text-xs text-ink-muted">NEFT Ref · GSTR-1 Ready</span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
];
