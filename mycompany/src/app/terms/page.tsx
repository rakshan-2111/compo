import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of service for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <article className="pt-36 pb-28 sm:pt-44">
      <div className="container max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Legal</p>
        <h1 className="mt-4 font-serif text-5xl font-light text-ink">Terms of Service</h1>
        <p className="mt-3 text-xs text-ink-muted">
          Last updated: December 2026 · TODO: Review with legal counsel before commercial launch.
        </p>

        <div className="mt-10 space-y-8 border-t border-rule pt-8 text-sm leading-relaxed text-ink-muted">
          <section>
            <h2 className="font-serif text-2xl font-light text-ink">
              1. Indicative INR Estimates
            </h2>
            <p className="mt-2">
              Figures displayed on this website represent indicative starting investments in Indian
              Rupees (INR). Final commercial scope, timeline, and milestones are confirmed in a
              signed Statement of Work.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-light text-ink">2. Ownership</h2>
            <p className="mt-2">
              Upon settlement of agreed project milestones, clients receive full ownership of
              bespoke source code and design deliverables as detailed in the engagement agreement.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-light text-ink">3. Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the laws of India. Inquiries may be directed to{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-ink underline decoration-gold underline-offset-4"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
