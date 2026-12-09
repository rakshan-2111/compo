import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { EditorialFade, EditorialImageReveal, MaskedLines } from '@/components/editorial/motion';

export function HeroSection() {
  return (
    <section className="border-b border-rule pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <p className="mb-8 text-[11px] uppercase tracking-[0.24em] text-ink-muted">
              Software, Mobile &amp; Web Practice — India
            </p>

            <h1 className="font-serif text-[clamp(3.25rem,8.4vw,8.25rem)] font-light leading-[0.95] tracking-[-0.03em] text-ink">
              <MaskedLines lines={['Software built', 'with quiet weight.']} />
            </h1>
          </div>
        </div>

        <div className="mt-12 grid items-end gap-10 border-t border-rule pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <EditorialFade delay={0.25}>
              <p className="max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
                We design and engineer calm websites, mobile applications, and operational software
                for Indian businesses that value precision over noise.
              </p>
              <div className="mt-8 flex items-center gap-8">
                <Link
                  href="/contact#quote"
                  className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
                >
                  <span>Start a project</span>
                  <span className="editorial-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
                <Link
                  href="#work"
                  className="text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink"
                >
                  Selected work
                </Link>
              </div>
            </EditorialFade>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <EditorialImageReveal
              src={siteConfig.heroImage.src}
              alt={siteConfig.heroImage.alt}
              priority
              aspectClassName="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Quiet scroll indicator */}
        <div className="mt-12 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-ink-muted">
          <span>Scroll to explore</span>
          <span className="text-gold">00 — Index</span>
        </div>
      </div>
    </section>
  );
}
