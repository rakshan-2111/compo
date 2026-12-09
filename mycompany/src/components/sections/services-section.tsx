'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { servicesData } from '@/data/services';
import { EditorialFade } from '@/components/editorial/motion';

export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeService = hoveredIndex !== null ? servicesData[hoveredIndex] : null;

  return (
    <section id="services" className="border-b border-rule py-24 sm:py-32 lg:py-40">
      <div className="container">
        <div className="grid gap-8 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              <span className="text-gold">02</span> — Disciplines
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialFade>
              <h2 className="font-serif text-4xl font-light tracking-[-0.02em] text-ink sm:text-5xl">
                Five focused practices.
              </h2>
            </EditorialFade>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <Link
              href="/services"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
            >
              <span>All specifications</span>
              <span className="editorial-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="relative grid gap-12 lg:grid-cols-12">
          <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
            {servicesData.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                className="group grid grid-cols-12 items-baseline gap-4 py-7 sm:py-9"
              >
                <span className="col-span-2 text-xs tracking-[0.2em] text-gold sm:col-span-1">
                  {service.number}
                </span>
                <span className="col-span-8 font-serif text-2xl font-light tracking-[-0.015em] text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-gold sm:col-span-4 sm:text-3xl">
                  {service.title}
                </span>
                <span className="col-span-10 col-start-3 text-sm leading-relaxed text-ink-muted sm:col-span-6 sm:col-start-auto">
                  {service.summary}
                </span>
                <span
                  aria-hidden="true"
                  className="col-span-2 col-start-11 row-start-1 text-right text-base text-ink transition-transform duration-500 group-hover:translate-x-1 sm:col-span-1 sm:col-start-auto sm:row-start-auto"
                >
                  →
                </span>
              </Link>
            ))}
          </div>

          {/* Calm desktop hover preview */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-ink/5">
                {activeService ? (
                  <>
                    <Image
                      key={activeService.slug}
                      src={activeService.previewImage.src}
                      alt={activeService.previewImage.alt}
                      fill
                      sizes="33vw"
                      className="object-cover grayscale contrast-[1.05] transition-opacity duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 border-t border-rule bg-paper/95 px-5 py-4">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                        {activeService.number} — {activeService.title}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {activeService.startingPriceINR} · {activeService.timeline}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full flex-col justify-between p-8">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                      Preview
                    </span>
                    <p className="font-serif text-2xl font-light leading-snug text-ink-muted">
                      Select any discipline on the left to inspect scope and delivery cadence.
                    </p>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-gold">
                      Gravitax Practice
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
