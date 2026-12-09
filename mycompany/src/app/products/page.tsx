import type { Metadata } from 'next';
import { MaskedLines } from '@/components/editorial/motion';
import { ProductsDirectory } from '@/components/products/products-directory';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';

export const metadata: Metadata = {
  title: 'Products — Business Software & Operational Systems',
  description:
    'Explore modular software systems built by Gravitax Innovations: ERP, Attendance Tracking, Work Management, Service & AMC, Visitor Access, CCTV Monitoring Concept, Inventory & Billing, and CRM.',
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-rule pt-36 pb-20 sm:pt-44">
        <div className="container">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Software Suite</p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
            <MaskedLines lines={['Focused systems', 'ready to tailor.']} />
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">
            Eight operational platforms engineered for Indian businesses — each customizable to your
            workflows, roles, and existing hardware.
          </p>
        </div>
      </section>

      <section className="border-b border-rule py-16 sm:py-24">
        <div className="container">
          <ProductsDirectory />
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
