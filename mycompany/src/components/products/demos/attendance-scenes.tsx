'use client';

import { motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import {
  BrowserMockup,
  DEMO_EASE,
  DemoCursor,
  PhoneMockup,
} from '@/components/products/demos/ui-primitives';

export const attendanceScenes: DemoScene[] = [
  {
    id: 'att-checkin',
    label: 'Mobile Check-In',
    caption: 'A field employee taps verified check-in on their phone at site arrival.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <div className="flex h-full items-center justify-center p-4">
        <PhoneMockup title="Gravitax Time">
          <div className="relative flex h-full flex-col justify-between">
            <DemoCursor x="54%" y="78%" clickAtDelay={1.1} isReducedMotion={isReducedMotion} />
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                Morning Shift · Site A
              </span>
              <h4 className="mt-2 font-serif text-2xl font-light text-ink">Karthik R.</h4>
              <p className="mt-1 text-xs text-ink-muted">Geo-fence verified · 8.5149° N</p>
            </div>
            <motion.div
              initial={isReducedMotion ? false : { backgroundColor: '#111111', color: '#F5F3EE' }}
              animate={{ backgroundColor: '#B89B5E', color: '#111111' }}
              transition={{ delay: 1.25, duration: 0.45, ease: DEMO_EASE }}
              className="border border-ink py-3 text-center text-[11px] uppercase tracking-[0.2em]"
            >
              Checked In · 09:02 AM
            </motion.div>
          </div>
        </PhoneMockup>
      </div>
    ),
  },
  {
    id: 'att-live-log',
    label: 'Live Entry',
    caption: 'Biometric terminal and mobile punches appear together on the HR console.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="attendance / live-stream">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Today&apos;s Check-Ins</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Live Feed</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs sm:text-sm">
            {[
              { name: 'Karthik R.', source: 'Mobile GPS', time: '09:02 AM', highlight: true },
              { name: 'Deepa S.', source: 'Face Terminal · Gate 1', time: '08:58 AM' },
              { name: 'Manoj K.', source: 'Biometric · Store', time: '08:51 AM' },
            ].map((row, idx) => (
              <motion.div
                key={row.name}
                initial={isReducedMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.16, duration: 0.65, ease: DEMO_EASE }}
                className={`flex items-center justify-between py-3 ${
                  row.highlight ? 'bg-gold/10 px-2' : ''
                }`}
              >
                <span className="text-ink">{row.name}</span>
                <span className="text-xs text-ink-muted">{row.source}</span>
                <span className="text-xs text-gold">{row.time}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'att-roster',
    label: 'Shift Roster',
    caption: 'Weekly shift blocks fill cleanly across office, warehouse, and site crews.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="attendance / shift-roster">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Weekly Shift Schedule</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Mon – Sat</span>
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { team: 'Day Shift (09:00–18:00)', slots: ['MON', 'TUE', 'WED', 'THU', 'FRI'] },
              { team: 'Field Support (08:30–17:30)', slots: ['MON', 'TUE', 'WED', 'THU', 'SAT'] },
            ].map((group, gIdx) => (
              <div key={group.team} className="border border-rule p-3">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  {group.team}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {group.slots.map((day, idx) => (
                    <motion.span
                      key={day}
                      initial={isReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: gIdx * 0.25 + idx * 0.12, duration: 0.4 }}
                      className="border border-ink/30 px-2.5 py-1 text-[10px] tracking-[0.16em] text-ink"
                    >
                      {day}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'att-leave',
    label: 'Leave Approval',
    caption: 'A pending leave request is reviewed and approved in one click.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="attendance / leave-approvals">
        <div className="relative space-y-5">
          <DemoCursor x="76%" y="74%" clickAtDelay={1.2} isReducedMotion={isReducedMotion} />
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Leave Request</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Casual Leave</span>
          </div>
          <div className="border border-rule p-4 text-xs leading-relaxed">
            <p className="font-medium text-ink">Ananya V. — Service Coordinator</p>
            <p className="mt-1 text-ink-muted">Requested: 18 Dec 2026 (1 Day) · Balance: 06 Days</p>
          </div>
          <div className="flex justify-end gap-3">
            <span className="border border-rule px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Decline
            </span>
            <motion.span
              initial={isReducedMotion ? false : { backgroundColor: '#F5F3EE', color: '#111111' }}
              animate={{ backgroundColor: '#111111', color: '#F5F3EE' }}
              transition={{ delay: 1.35, duration: 0.45 }}
              className="border border-ink px-4 py-2 text-[11px] uppercase tracking-[0.18em]"
            >
              Approved ✓
            </motion.span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'att-export',
    label: 'Payroll Export',
    caption: 'Reconciled attendance, late marks, and overtime export cleanly for payroll.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="attendance / payroll-export">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">November Closing Sheet</span>
            <motion.span
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="border border-gold px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink"
            >
              CSV Ready
            </motion.span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            <div className="flex justify-between py-3">
              <span className="text-ink-muted">Employees Reconciled</span>
              <span className="text-ink">35 / 35</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-ink-muted">Approved Overtime Hours</span>
              <span className="text-ink">48.5 hrs</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-ink-muted">File Generated</span>
              <span className="text-gold">payroll_nov_2026.csv</span>
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
];
