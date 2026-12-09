import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllWorkEntries } from '@/lib/mdx';
import { EditorialFade, EditorialImageReveal, MaskedLines } from '@/components/editorial/motion';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';

export const metadata: Metadata = {
  title: 'Selected Work',
  description:
    'Selected software engineering engagements and industry blueprints by Gravitax Innovations, featuring SunShine Info.',
};

export default function WorkPage() {
  const entries = getAllWorkEntries();

  return (
    <>
      <section className="border-b border-rule pt-36 pb-20 sm:pt-44">
        <div className="container">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Selected Work</p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
            <MaskedLines lines={['Case studies &', 'technical blueprints.']} />
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            Featuring our partnership with SunShine Info alongside illustrative architecture
            blueprints clearly marked TODO.
          </p>
        </div>
      </section>

      <section className="bg-obsidian py-20 text-ivory sm:py-28">
        <div className="container divide-y divide-rule-dark">
          {entries.map((entry) => (
            <article key={entry.slug} className="py-16 sm:py-20">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <EditorialFade>
                    <div className="flex items-center justify-between border-b border-rule-dark pb-4 text-[11px] uppercase tracking-[0.22em]">
                      <span className="text-gold">
                        {entry.frontmatter.number} — {entry.frontmatter.category}
                      </span>
                      <span className="text-ivory-muted">{entry.frontmatter.year}</span>
                    </div>
                    <h2 className="mt-6 font-serif text-3xl font-light text-ivory sm:text-4xl">
                      {entry.frontmatter.title}
                    </h2>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ivory-muted">
                      {entry.frontmatter.client}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-ivory-muted">
                      {entry.frontmatter.summary}
                    </p>

                    <div className="mt-8 flex items-center gap-6">
                      <Link
                        href={`/work/${entry.slug}`}
                        className="editorial-link text-xs uppercase tracking-[0.2em] text-ivory"
                      >
                        <span>Open dossier</span>
                        <span className="editorial-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                      {entry.frontmatter.externalUrl && (
                        <a
                          href={entry.frontmatter.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs uppercase tracking-[0.2em] text-ivory-muted hover:text-gold"
                        >
                          Website ↗
                        </a>
                      )}
                    </div>
                  </EditorialFade>
                </div>

                <div className="lg:col-span-7 lg:col-start-6">
                  <Link href={`/work/${entry.slug}`} className="block">
                    <EditorialImageReveal
                      src={entry.frontmatter.image}
                      alt={entry.frontmatter.imageAlt}
                      aspectClassName="aspect-[16/9]"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
