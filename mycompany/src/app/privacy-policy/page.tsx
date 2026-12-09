import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <article className="pt-36 pb-28 sm:pt-44">
      <div className="container max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Legal</p>
        <h1 className="mt-4 font-serif text-5xl font-light text-ink">Privacy Policy</h1>
        <p className="mt-3 text-xs text-ink-muted">
          Last updated: December 2026 · TODO: Review with legal counsel before commercial launch.
        </p>

        <div className="mt-10 space-y-8 border-t border-rule pt-8 text-sm leading-relaxed text-ink-muted">
          <section>
            <h2 className="font-serif text-2xl font-light text-ink">1. Information Collected</h2>
            <p className="mt-2">
              When you submit a project brief on {siteConfig.name}, we collect your name, email
              address, phone number, company name, and scope summary solely to prepare your
              quotation and respond to your inquiry.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-light text-ink">2. Storage &amp; Handling</h2>
            <p className="mt-2">
              Submissions may be stored in our managed PostgreSQL database (Supabase) and delivered
              to our team inbox via encrypted email transport. We do not sell or share inquiry data
              with third-party marketers.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-light text-ink">3. Data Requests</h2>
            <p className="mt-2">
              For corrections or deletion requests, write to{' '}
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
