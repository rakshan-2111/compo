import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { EditorialFade } from '@/components/editorial/motion';

export function ClosingCtaSection() {
  return (
    <section className="py-28 sm:py-36 lg:py-44">
      <div className="container">
        <EditorialFade>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Begin a Conversation</p>
          <h2 className="mt-6 max-w-5xl font-serif text-[clamp(2.75rem,6.6vw,6.25rem)] font-light leading-[1.0] tracking-[-0.025em] text-ink">
            Let&apos;s build something that lasts.
          </h2>

          <div className="mt-12 flex flex-col items-start gap-8 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${siteConfig.email}`}
              className="editorial-link font-serif text-2xl font-light text-ink sm:text-3xl"
            >
              <span>{siteConfig.email}</span>
              <span className="editorial-arrow" aria-hidden="true">
                →
              </span>
            </a>

            <Link
              href="/contact#quote"
              className="inline-flex min-h-[44px] items-center border border-ink/30 px-7 text-xs uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              Project Brief
            </Link>
          </div>
        </EditorialFade>
      </div>
    </section>
  );
}
