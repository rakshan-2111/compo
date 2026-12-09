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

export const erpScenes: DemoScene[] = [
  {
    id: 'erp-dashboard',
    label: 'Overview',
    caption: 'Finance, inventory, and payable summaries load into the executive ledger.',
    durationMs: 4000,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="gravitax-erp / overview">
        <div className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Executive Ledger</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">FY 2026–27</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { label: 'Receivables', value: 1485000, prefix: '₹' },
              { label: 'Stock Value', value: 2840000, prefix: '₹' },
              { label: 'Open Orders', value: 42, prefix: '' },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={isReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: DEMO_EASE }}
                className="min-w-0 border border-rule p-2 sm:p-4"
              >
                <span className="block truncate text-[9px] uppercase tracking-[0.14em] text-ink-muted sm:text-[10px] sm:tracking-[0.18em]">
                  {item.label}
                </span>
                <span className="mt-1.5 block truncate font-serif text-sm font-light text-ink sm:mt-2 sm:text-2xl">
                  <CountUpValue
                    target={item.value}
                    prefix={item.prefix}
                    isReducedMotion={isReducedMotion}
                  />
                </span>
              </motion.div>
            ))}
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            <div className="flex justify-between py-2.5 text-ink-muted">
              <span>Purchase Orders Pending Approval</span>
              <span className="text-ink">04</span>
            </div>
            <div className="flex justify-between py-2.5 text-ink-muted">
              <span>Branches Synchronized</span>
              <span className="text-gold">Chennai · Madurai · Kochi</span>
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'erp-po',
    label: 'Purchase Order',
    caption: 'A purchase order is drafted and issued directly to an approved vendor.',
    durationMs: 4000,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="gravitax-erp / procurement / new-po">
        <div className="relative space-y-4">
          <DemoCursor x="78%" y="82%" clickAtDelay={1.6} isReducedMotion={isReducedMotion} />
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">New Purchase Order</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">PO-2026-084</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-rule p-3">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Vendor
              </span>
              <TypedText
                text="Southern Switchgear Pvt Ltd"
                delayMs={200}
                isReducedMotion={isReducedMotion}
                className="mt-1 block text-xs text-ink sm:text-sm"
              />
            </div>
            <div className="border border-rule p-3">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Line Item &amp; Qty
              </span>
              <TypedText
                text="Cat6 Armored Cable · 24 Reels"
                delayMs={550}
                isReducedMotion={isReducedMotion}
                className="mt-1 block text-xs text-ink sm:text-sm"
              />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-rule pt-4">
            <span className="text-xs text-ink-muted">Estimated Total (incl. 18% GST)</span>
            <motion.span
              initial={isReducedMotion ? false : { backgroundColor: 'rgba(184,155,94,0)' }}
              animate={{ backgroundColor: 'rgba(184,155,94,0.18)' }}
              transition={{ delay: 1.5, duration: 0.45 }}
              className="border border-ink px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-ink"
            >
              Issue Order →
            </motion.span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'erp-inventory',
    label: 'Inventory Sync',
    caption: 'Goods receipt updates multi-warehouse stock balances immediately.',
    durationMs: 4000,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="gravitax-erp / inventory">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Warehouse Balances</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Updated Just Now</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs sm:text-sm">
            {[
              { sku: 'CAT6-ARM-305', item: 'Cat6 Armored Cable (305m)', qty: '+24 Reels', total: '68' },
              { sku: 'SW-POE-16', item: '16-Port Managed PoE Switch', qty: 'In Stock', total: '19' },
              { sku: 'UPS-2KVA', item: '2 kVA Online Rack UPS', qty: 'Low Alert', total: '03' },
            ].map((row, idx) => (
              <motion.div
                key={row.sku}
                initial={isReducedMotion ? false : { opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: idx * 0.16, ease: DEMO_EASE }}
                className={`grid grid-cols-12 items-center py-3 ${
                  idx === 0 ? 'bg-gold/10 px-2' : ''
                }`}
              >
                <span className="col-span-3 text-[11px] tracking-[0.14em] text-ink-muted">
                  {row.sku}
                </span>
                <span className="col-span-5 text-ink">{row.item}</span>
                <span className="col-span-2 text-right text-[11px] text-gold">{row.qty}</span>
                <span className="col-span-2 text-right font-medium text-ink">{row.total}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'erp-invoice',
    label: 'GST Billing',
    caption: 'Approved sales dispatch converts cleanly into a GST tax invoice.',
    durationMs: 4000,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="gravitax-erp / sales / invoice">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold">
                Tax Invoice
              </span>
              <span className="font-serif text-xl font-light text-ink">INV-2026-419</span>
            </div>
            <motion.span
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="border border-gold px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink"
            >
              Posted to Ledger
            </motion.span>
          </div>
          <div className="space-y-2 border-b border-rule pb-3 text-xs text-ink-muted">
            <div className="flex justify-between">
              <span>Taxable Supply (HSN 8544)</span>
              <span className="text-ink">₹1,40,000.00</span>
            </div>
            <div className="flex justify-between">
              <span>CGST (9%) + SGST (9%)</span>
              <span className="text-ink">₹25,200.00</span>
            </div>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Invoice Total
            </span>
            <span className="font-serif text-2xl font-light text-ink">₹1,65,200.00</span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'erp-hr',
    label: 'HR & Payroll',
    caption: 'Department headcount and approved payroll run reconcile without spreadsheets.',
    durationMs: 4000,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="gravitax-erp / hr / payroll">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Monthly Payroll Cycle</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Reconciled</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            {[
              { dept: 'Field Engineering', staff: '18 Staff', amount: '₹5,40,000' },
              { dept: 'Warehouse & Logistics', staff: '11 Staff', amount: '₹2,64,000' },
              { dept: 'Finance & Admin', staff: '06 Staff', amount: '₹2,10,000' },
            ].map((row, idx) => (
              <motion.div
                key={row.dept}
                initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.6, ease: DEMO_EASE }}
                className="flex items-center justify-between py-3"
              >
                <span className="text-ink">{row.dept}</span>
                <span className="text-ink-muted">{row.staff}</span>
                <span className="font-medium text-ink">{row.amount}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'erp-reports',
    label: 'Reports',
    caption: 'Quarterly revenue versus procurement margin draws in for board review.',
    durationMs: 4000,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="gravitax-erp / reports / margin">
        <div className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Quarterly Operating View</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Q1 – Q4</span>
          </div>
          <div className="space-y-3.5">
            {[
              { label: 'Q1', pct: 58 },
              { label: 'Q2', pct: 72 },
              { label: 'Q3', pct: 81 },
              { label: 'Q4', pct: 92 },
            ].map((bar, idx) => (
              <div key={bar.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                <span className="col-span-2 text-ink-muted">{bar.label}</span>
                <div className="col-span-8 h-2.5 bg-rule/70">
                  <motion.div
                    initial={isReducedMotion ? { width: `${bar.pct}%` } : { width: '0%' }}
                    animate={{ width: `${bar.pct}%` }}
                    transition={{ duration: 0.9, delay: idx * 0.15, ease: DEMO_EASE }}
                    className={idx === 3 ? 'h-full bg-gold' : 'h-full bg-ink'}
                  />
                </div>
                <span className="col-span-2 text-right tabular-nums text-ink">{bar.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
];
