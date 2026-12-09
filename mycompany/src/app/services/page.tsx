import type { Metadata } from 'next';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { EditorialFade, EditorialImageReveal, MaskedLines } from '@/components/editorial/motion';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Websites, Mobile Apps, Custom Software, UI/UX, and Cloud Support engineered in India by Gravitax Innovations.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-rule pt-36 pb-20 sm:pt-44">
        <div className="container">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Disciplines</p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
            <MaskedLines lines={['Software specifications', 'built for longevity.']} />
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            Five focused engineering practices scoped transparently in INR, with full repository
            ownership.
          </p>
        </div>
      </section>

      <section className="border-b border-rule py-12 sm:py-20">
        <div className="container divide-y divide-rule">
          {servicesData.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="grid gap-10 py-16 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <EditorialFade>
                  <div className="flex items-center justify-between border-b border-rule pb-4 text-[11px] uppercase tracking-[0.22em]">
                    <span className="text-gold">{service.number}</span>
                    <span className="text-ink-muted">
                      {service.startingPriceINR} · {service.timeline}
                    </span>
                  </div>
                  <h2 className="mt-6 font-serif text-4xl font-light text-ink">{service.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 divide-y divide-rule border-y border-rule text-sm text-ink-muted">
                    {service.deliverables.map((item) => (
                      <li key={item} className="py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      href={`/contact?type=${encodeURIComponent(service.title)}#quote`}
                      className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
                    >
                      <span>Discuss {service.title}</span>
                      <span className="editorial-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </div>
                </EditorialFade>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <EditorialImageReveal
                  src={service.previewImage.src}
                  alt={service.previewImage.alt}
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
