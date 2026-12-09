import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllWorkEntries, getWorkEntryBySlug } from '@/lib/mdx';
import { MdxContent } from '@/components/mdx/mdx-content';
import { EditorialImageReveal, MaskedLines } from '@/components/editorial/motion';
import { sunshineInfoProfile } from '@/data/sunshine-info';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';

export function generateStaticParams() {
  return getAllWorkEntries().map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getWorkEntryBySlug(params.slug);
  if (!entry) return { title: 'Case Study Not Found' };

  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.summary,
  };
}

export default function WorkDetailPage({ params }: { params: { slug: string } }) {
  const entry = getWorkEntryBySlug(params.slug);
  if (!entry) notFound();

  const isSunshine = params.slug === 'sunshine-info';

  return (
    <>
      <article className="border-b border-rule pt-36 pb-24 sm:pt-44">
        <div className="container">
          <Link
            href="/work"
            className="text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink"
          >
            ← All work
          </Link>

          <header className="mt-8 grid gap-8 border-b border-rule pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                {entry.frontmatter.number} — {entry.frontmatter.category} ({entry.frontmatter.year})
              </p>
              <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
                <MaskedLines lines={[entry.frontmatter.title]} />
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                {entry.frontmatter.client}
              </p>
              {entry.frontmatter.externalUrl && (
                <a
                  href={entry.frontmatter.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-4 text-xs uppercase tracking-[0.2em] text-ink"
                >
                  <span>Visit live website</span>
                  <span className="editorial-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              )}
            </div>
          </header>

          <div className="mt-12">
            <EditorialImageReveal
              src={entry.frontmatter.image}
              alt={entry.frontmatter.imageAlt}
              priority
              aspectClassName="aspect-[21/9]"
              sizes="100vw"
            />
          </div>

          {isSunshine && (
            <section
              aria-label="SunShine Info solution architecture"
              className="mt-16 border-y border-rule py-14"
            >
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    Verified Business Profile
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {sunshineInfoProfile.accreditation} · Led by {sunshineInfoProfile.founder} ·{' '}
                    {sunshineInfoProfile.location}.
                  </p>
                  <ul className="mt-6 divide-y divide-rule border-y border-rule text-xs text-ink-muted">
                    {sunshineInfoProfile.capabilities.map((cap) => (
                      <li key={cap} className="py-3">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    Six Systems Gravitax Builds for Teams Like SunShine Info
                  </p>
                  <div className="mt-6 divide-y divide-rule border-y border-rule">
                    {sunshineInfoProfile.solutions.map((sol) => (
                      <div key={sol.id} className="grid gap-4 py-6 sm:grid-cols-12">
                        <span className="text-xs tracking-[0.2em] text-gold sm:col-span-1">
                          {sol.number}
                        </span>
                        <div className="sm:col-span-4">
                          <h2 className="font-serif text-2xl font-light text-ink">{sol.title}</h2>
                          <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                            {sol.discipline}
                          </span>
                        </div>
                        <div className="sm:col-span-7">
                          <p className="text-sm leading-relaxed text-ink-muted">{sol.summary}</p>
                          <ul className="mt-3 space-y-1 text-xs text-ink-muted">
                            {sol.details.map((d) => (
                              <li key={d}>— {d}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          <div className="mt-14 max-w-3xl">
            <MdxContent source={entry.content} />
          </div>
        </div>
      </article>

      <ClosingCtaSection />
    </>
  );
}
