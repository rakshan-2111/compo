import Link from 'next/link';
import { sunshineInfoProfile } from '@/data/sunshine-info';
import { EditorialFade } from '@/components/editorial/motion';

export function SunshinePartnerSection() {
  return (
    <section id="sunshine-info" className="border-b border-rule py-24 sm:py-32 lg:py-40">
      <div className="container">
        <div className="grid gap-10 border-b border-rule pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              <span className="text-gold">04</span> — Partner &amp; Client
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialFade>
              <h2 className="font-serif text-4xl font-light tracking-[-0.02em] text-ink sm:text-5xl">
                Gravitax &times; SunShine Info
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                Led by {sunshineInfoProfile.founder} in {sunshineInfoProfile.location},{' '}
                {sunshineInfoProfile.companyName} ({sunshineInfoProfile.accreditation}) supplies and
                installs CCTV, security systems, EPABX, PA systems, biometric attendance,
                automation, enterprise networking, and fire safety infrastructure.
              </p>
            </EditorialFade>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Link
                href="/work/sunshine-info"
                className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
              >
                <span>Case dossier</span>
                <span className="editorial-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <a
                href={sunshineInfoProfile.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-gold"
              >
                thesunshineinfo.com ↗
              </a>
            </div>
          </div>
        </div>

        {/* Verified hardware scope + planned software suite */}
        <div className="grid gap-12 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              Field Infrastructure Scope
            </p>
            <ul className="mt-6 divide-y divide-rule border-y border-rule text-sm text-ink-muted">
              {sunshineInfoProfile.capabilities.map((cap) => (
                <li key={cap} className="py-3.5 leading-relaxed">
                  {cap}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-ink-muted">
              Note (TODO): Operational KPIs, client quotes, and approved site photography are marked
              TODO until formal sign-off.
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              Software Architecture for Infrastructure Teams
            </p>
            <div className="mt-6 divide-y divide-rule border-y border-rule">
              {sunshineInfoProfile.solutions.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-4 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="text-xs tracking-[0.2em] text-gold sm:col-span-1">
                    {item.number}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-2xl font-light text-ink">{item.title}</h3>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                      {item.discipline}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted sm:col-span-7">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
