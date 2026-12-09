import { EditorialFade } from '@/components/editorial/motion';

export function IntroStatementSection() {
  return (
    <section className="border-b border-rule py-24 sm:py-32 lg:py-40">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              <span className="text-gold">01</span> — Philosophy
            </p>
          </div>
          <div className="lg:col-span-9">
            <EditorialFade>
              <p className="font-serif text-[clamp(1.85rem,3.6vw,3.35rem)] font-light leading-[1.2] tracking-[-0.02em] text-ink">
                Most digital products feel hurried. We build software with{' '}
                <span className="text-gold italic">deliberate balance</span> — interfaces that
                respect attention, codebases engineered for{' '}
                <span className="text-gold italic">long-term ownership</span>, and architectures
                sized honestly for growing Indian companies.
              </p>
            </EditorialFade>
          </div>
        </div>
      </div>
    </section>
  );
}
