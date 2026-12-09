import Link from 'next/link';
import { engagementTiers } from '@/data/pricing';
import { EditorialFade } from '@/components/editorial/motion';

export function PricingSection() {
  return (
    <section id="engagement" className="border-b border-rule py-24 sm:py-32 lg:py-40">
      <div className="container">
        <div className="grid gap-8 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              <span className="text-gold">06</span> — Engagement
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialFade>
              <h2 className="font-serif text-4xl font-light tracking-[-0.02em] text-ink sm:text-5xl">
                Transparent INR scopes.
              </h2>
            </EditorialFade>
          </div>
          <div className="lg:col-span-3">
            <p className="text-sm text-ink-muted">
              Indicative starting investments. Milestone billing with full repository ownership.
            </p>
          </div>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {engagementTiers.map((tier, idx) => (
            <EditorialFade key={tier.number} delay={idx * 0.06}>
              <div className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {tier.number} — {tier.cadence}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-light text-ink">{tier.name}</h3>
                  <p className="mt-2 font-serif text-2xl font-light text-ink-muted">
                    {tier.priceINR}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-ink-muted">{tier.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-ink-muted">
                    {tier.includes.map((line) => (
                      <li key={line}>— {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <Link
                    href={`/contact?type=${encodeURIComponent(tier.projectTypeValue)}#quote`}
                    className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
                  >
                    <span>Request a quote</span>
                    <span className="editorial-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </EditorialFade>
          ))}
        </div>
      </div>
    </section>
  );
}
