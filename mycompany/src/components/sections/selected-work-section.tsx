import Link from 'next/link';
import type { WorkEntry } from '@/lib/mdx';
import { EditorialFade, EditorialImageReveal } from '@/components/editorial/motion';

export function SelectedWorkSection({ projects }: { projects: WorkEntry[] }) {
  return (
    <section id="work" className="bg-obsidian py-24 text-ivory sm:py-32 lg:py-40">
      <div className="container">
        <div className="grid gap-8 border-b border-rule-dark pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory-muted">
              <span className="text-gold">03</span> — Selected Work
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialFade>
              <h2 className="font-serif text-4xl font-light tracking-[-0.02em] text-ivory sm:text-5xl lg:text-6xl">
                Built for clarity in the field.
              </h2>
            </EditorialFade>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <Link
              href="/work"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-ivory"
            >
              <span>Full archive</span>
              <span className="editorial-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="divide-y divide-rule-dark">
          {projects.map((project, index) => (
            <article key={project.slug} className="py-16 sm:py-24">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <EditorialFade>
                    <div className="flex items-center justify-between border-b border-rule-dark pb-4 text-[11px] uppercase tracking-[0.22em]">
                      <span className="text-gold">
                        {project.frontmatter.number} — {project.frontmatter.category}
                      </span>
                      <span className="text-ivory-muted">{project.frontmatter.year}</span>
                    </div>

                    <h3 className="mt-7 font-serif text-3xl font-light tracking-[-0.02em] text-ivory sm:text-4xl">
                      {project.frontmatter.title}
                    </h3>

                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ivory-muted">
                      {project.frontmatter.client}
                    </p>

                    <p className="mt-6 text-sm leading-relaxed text-ivory-muted sm:text-base">
                      {project.frontmatter.summary}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/work/${project.slug}`}
                        className="editorial-link text-xs uppercase tracking-[0.2em] text-ivory"
                      >
                        <span>Read case study</span>
                        <span className="editorial-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                      {project.frontmatter.externalUrl && (
                        <a
                          href={project.frontmatter.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs uppercase tracking-[0.2em] text-ivory-muted transition-colors hover:text-gold"
                        >
                          Live site ↗
                        </a>
                      )}
                    </div>
                  </EditorialFade>
                </div>

                <div className="lg:col-span-7 lg:col-start-6">
                  <Link href={`/work/${project.slug}`} className="group block">
                    <EditorialImageReveal
                      src={project.frontmatter.image}
                      alt={project.frontmatter.imageAlt}
                      aspectClassName={index === 0 ? 'aspect-[16/10]' : 'aspect-[16/9]'}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
