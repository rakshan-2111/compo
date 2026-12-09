import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { EditorialFade, EditorialImageReveal, MaskedLines } from '@/components/editorial/motion';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';

export const metadata: Metadata = {
  title: 'About Studio',
  description:
    'Gravitax Innovations is an independent software, mobile app, and web engineering practice based in India.',
};

const principles = [
  {
    number: '01',
    title: 'Plain-spoken scope',
    text: 'Every project starts with a written specification in plain language, clear milestone dates, and honest INR pricing.',
  },
  {
    number: '02',
    title: 'Code as long-term architecture',
    text: 'We favor readable TypeScript, clean relational schemas, and zero vendor lock-in so your team always owns what it pays for.',
  },
  {
    number: '03',
    title: 'Lean infrastructure by default',
    text: 'Modern serverless tiers (Vercel, Supabase, Resend) keep recurring cloud costs predictable for startups and SMEs.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-rule pt-36 pb-20 sm:pt-44">
        <div className="container">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Studio</p>
          <h1 className="mt-6 max-w-5xl font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
            <MaskedLines lines={['Engineering restraint', 'for ambitious teams.']} />
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Gravitax Innovations is an India-based software, mobile app, and web studio. We build
            reliable digital systems for growing businesses — including infrastructure partners such
            as{' '}
            <Link
              href="/work/sunshine-info"
              className="underline decoration-gold underline-offset-4 hover:text-gold"
            >
              SunShine Info
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-rule py-20 sm:py-28">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialImageReveal
                src={siteConfig.approachImage.src}
                alt={siteConfig.approachImage.alt}
                aspectClassName="aspect-[16/11]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="divide-y divide-rule border-y border-rule lg:col-span-6">
              {principles.map((p) => (
                <EditorialFade key={p.number}>
                  <div className="py-7">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                      {p.number}
                    </span>
                    <h2 className="mt-2 font-serif text-3xl font-light text-ink">{p.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{p.text}</p>
                  </div>
                </EditorialFade>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-rule pt-8 text-xs text-ink-muted">
            TODO: Add verified studio leadership bio, founding year, and office city confirmation
            before commercial launch.
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
