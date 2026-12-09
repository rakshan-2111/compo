import type { Metadata } from 'next';
import { QuoteWizardForm } from '@/components/forms/quote-wizard-form';
import { MaskedLines } from '@/components/editorial/motion';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact & Project Brief',
  description:
    'Request a software, mobile application, or website quotation from Gravitax Innovations.',
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: { type?: string; product?: string };
}) {
  return (
    <section className="pt-36 pb-28 sm:pt-44">
      <div className="container">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Contact</p>
        <h1 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
          <MaskedLines lines={['Start a project', 'conversation.']} />
        </h1>

        <div className="mt-14 grid gap-14 border-t border-rule pt-14 lg:grid-cols-12">
          <div id="quote" className="lg:col-span-8">
            <QuoteWizardForm
              defaultProjectType={searchParams.type}
              defaultProduct={searchParams.product}
            />
          </div>

          <aside className="space-y-8 lg:col-span-4">
            <div className="border-t border-rule pt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Direct Contact</p>
              <dl className="mt-6 divide-y divide-rule border-y border-rule text-sm">
                <div className="py-4">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-ink underline decoration-gold underline-offset-4"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">Phone</dt>
                  <dd className="mt-1 text-ink">{siteConfig.phone}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    Studio Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {siteConfig.address.street}, {siteConfig.address.city},{' '}
                    {siteConfig.address.state} {siteConfig.address.postalCode}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-ink-muted">
                Direct inquiries go to {siteConfig.email} or {siteConfig.phone}.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
