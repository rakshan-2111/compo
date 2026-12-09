import { EditorialFade } from '@/components/editorial/motion';

const stages = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We study your operational workflow, site constraints, and commercial goals before proposing architecture.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Typography, navigation hierarchy, and interactive screens reviewed cleanly before engineering begins.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Disciplined TypeScript, Next.js, or Flutter engineering delivered on weekly private staging links.',
  },
  {
    number: '04',
    title: 'Support',
    description:
      'Complete source code handover, team onboarding, backups, and steady maintenance as you grow.',
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="border-b border-rule py-24 sm:py-32 lg:py-40">
      <div className="container">
        <div className="grid gap-8 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              <span className="text-gold">05</span> — Approach
            </p>
          </div>
          <div className="lg:col-span-9">
            <EditorialFade>
              <h2 className="font-serif text-4xl font-light tracking-[-0.02em] text-ink sm:text-5xl">
                Four measured stages from brief to handover.
              </h2>
            </EditorialFade>
          </div>
        </div>

        <div className="grid border-y border-rule md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-rule">
          {stages.map((stage, idx) => (
            <EditorialFade key={stage.number} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between border-b border-rule py-8 md:px-6 lg:border-b-0 lg:py-10">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {stage.number}
                  </span>
                  <h3 className="mt-6 font-serif text-3xl font-light text-ink">{stage.title}</h3>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-ink-muted">{stage.description}</p>
              </div>
            </EditorialFade>
          ))}
        </div>
      </div>
    </section>
  );
}
