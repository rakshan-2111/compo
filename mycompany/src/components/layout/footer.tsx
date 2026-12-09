import Link from 'next/link';
import { GravitaxLogo } from '@/components/brand/gravitax-logo';
import { siteConfig } from '@/data/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule-dark bg-obsidian text-ivory">
      <div className="container py-20 sm:py-24">
        <div className="border-b border-rule-dark pb-14">
          <Link href="/" aria-label="Gravitax Innovations home" className="inline-block text-ivory">
            <GravitaxLogo size="lg" />
          </Link>
        </div>

        <div className="grid gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Studio</p>
            <p className="mt-4 max-w-xs leading-relaxed text-ivory-muted">
              Software, mobile application, and web engineering practice based in India.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-ivory-muted">
              <li>
                <Link href="/work" className="transition-colors hover:text-ivory">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/work/sunshine-info" className="transition-colors hover:text-ivory">
                  SunShine Info
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-ivory">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition-colors hover:text-ivory">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-ivory">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-ivory">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Inquiries</p>
            <ul className="mt-4 space-y-2.5 text-ivory-muted">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-ivory">
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.phone}</li>
              <li>
                {siteConfig.address.street}, {siteConfig.address.city},{' '}
                {siteConfig.address.state} {siteConfig.address.postalCode}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">External</p>
            <ul className="mt-4 space-y-2.5 text-ivory-muted">
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.thesunshineinfo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  SunShine Info ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-rule-dark pt-8 text-xs text-ivory-muted sm:flex-row sm:items-center">
          <p>© {year} Gravitax Innovations</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
