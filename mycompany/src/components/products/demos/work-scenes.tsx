'use client';

import { motion } from 'framer-motion';
import type { DemoScene } from '@/components/products/demos/types';
import {
  BrowserMockup,
  DEMO_EASE,
  DemoCursor,
  TypedText,
} from '@/components/products/demos/ui-primitives';

export const workScenes: DemoScene[] = [
  {
    id: 'work-create',
    label: 'New Task',
    caption: 'A project deliverable is created with clear scope and owner.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="work / projects / client-rollout">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Create Deliverable</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Sprint 04</span>
          </div>
          <div className="border border-rule p-4">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              Task Title
            </span>
            <TypedText
              text="Finalize GST invoice template and ledger export"
              delayMs={220}
              isReducedMotion={isReducedMotion}
              className="mt-1.5 block text-sm text-ink"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Stage: To Do</span>
            <span className="text-gold">Priority: Standard</span>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'work-board',
    label: 'Board Movement',
    caption: 'The task moves cleanly from backlog into active execution.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="work / board">
        <div className="grid h-full grid-cols-3 gap-2 text-xs sm:gap-3">
          {['To Do', 'In Progress', 'Review'].map((col) => (
            <div key={col} className="min-w-0 border border-rule p-2 sm:p-3">
              <span className="block border-b border-rule pb-2 text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                {col}
              </span>
              {col === 'In Progress' && (
                <motion.div
                  initial={isReducedMotion ? false : { x: -75, opacity: 0.4 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.95, ease: DEMO_EASE }}
                  className="mt-3 border border-gold bg-paper p-2.5 text-ink"
                >
                  <span className="block text-[10px] uppercase tracking-[0.15em] text-gold">
                    WRK-118
                  </span>
                  <span className="mt-1 block text-xs leading-snug">GST invoice template</span>
                </motion.div>
              )}
              {col === 'Review' && (
                <div className="mt-3 border border-rule p-2.5 text-ink-muted">
                  <span className="block text-[10px] uppercase tracking-[0.15em]">WRK-114</span>
                  <span className="mt-1 block text-xs leading-snug">Role permissions audit</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'work-assign',
    label: 'Assignment & Due Date',
    caption: 'Owner and target deadline attach directly to the deliverable.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="work / task / WRK-118">
        <div className="relative space-y-4">
          <DemoCursor x="72%" y="54%" clickAtDelay={1.0} isReducedMotion={isReducedMotion} />
          <div className="border-b border-rule pb-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">WRK-118</span>
            <h4 className="mt-1 font-serif text-xl font-light text-ink">
              Finalize GST invoice template
            </h4>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="border border-rule p-3">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Assignee
              </span>
              <span className="mt-1 block text-ink">Nikhil Nair</span>
            </div>
            <motion.div
              initial={isReducedMotion ? false : { borderColor: '#DCD7CC' }}
              animate={{ borderColor: '#B89B5E' }}
              transition={{ delay: 1.1, duration: 0.45 }}
              className="border p-3"
            >
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Deadline
              </span>
              <span className="mt-1 block text-ink">16 Dec · 05:00 PM</span>
            </motion.div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'work-approval',
    label: 'Approval Gate',
    caption: 'Completed milestones fill the project progress bar after lead sign-off.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="work / milestones / approval">
        <div className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Milestone Progress</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">4 / 5 Approved</span>
          </div>
          <div className="h-2 w-full bg-rule">
            <motion.div
              initial={isReducedMotion ? { width: '80%' } : { width: '35%' }}
              animate={{ width: '80%' }}
              transition={{ duration: 1.1, ease: DEMO_EASE }}
              className="h-full bg-ink"
            />
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            <div className="flex justify-between py-2.5 text-ink">
              <span>Database schema &amp; auth</span>
              <span className="text-gold">Approved</span>
            </div>
            <div className="flex justify-between py-2.5 text-ink">
              <span>GST invoice template</span>
              <span className="text-gold">Approved</span>
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
  {
    id: 'work-dashboard',
    label: 'Team Workload',
    caption: 'Team dashboard reflects active capacity and upcoming sign-offs.',
    durationMs: 4400,
    render: ({ isReducedMotion }) => (
      <BrowserMockup title="work / team-overview">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <span className="font-serif text-xl font-light text-ink">Team Capacity</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">This Week</span>
          </div>
          <div className="divide-y divide-rule border-y border-rule text-xs">
            {[
              { team: 'Backend & APIs', active: '6 Tasks', status: 'On Track' },
              { team: 'Frontend & UI', active: '4 Tasks', status: 'On Track' },
              { team: 'QA & Release', active: '2 Tasks', status: 'Ready' },
            ].map((row, idx) => (
              <motion.div
                key={row.team}
                initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.14, duration: 0.55, ease: DEMO_EASE }}
                className="flex items-center justify-between py-3"
              >
                <span className="text-ink">{row.team}</span>
                <span className="text-ink-muted">{row.active}</span>
                <span className="text-gold">{row.status}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    ),
  },
];
