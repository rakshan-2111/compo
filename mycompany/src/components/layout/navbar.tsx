'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { GravitaxLogo } from '@/components/brand/gravitax-logo';
import { siteConfig } from '@/data/site';
import { useMotionCapabilities } from '@/hooks/use-motion-capabilities';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const navLinks = [
  { number: '01', href: '/work', label: 'Work' },
  { number: '02', href: '/services', label: 'Services' },
  { number: '03', href: '/products', label: 'Products' },
  { number: '04', href: '/about', label: 'Studio' },
  { number: '05', href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { prefersReducedMotion } = useMotionCapabilities();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-rule bg-paper/95 py-4 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-6'
        )}
      >
        <div className="container flex items-center justify-between gap-6">
          <Link href="/" aria-label="Gravitax Innovations home" className="text-ink">
            <GravitaxLogo size="md" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-10 md:flex">
            {navLinks.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-[12px] font-normal uppercase tracking-[0.2em] transition-colors duration-300',
                    active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/contact#quote"
              className="editorial-link hidden text-[12px] uppercase tracking-[0.18em] text-ink sm:inline-flex"
            >
              <span>Start a project</span>
              <span className="editorial-arrow" aria-hidden="true">
                →
              </span>
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="editorial-overlay-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-2 border border-ink/25 px-4 text-[11px] uppercase tracking-[0.22em] text-ink transition-colors hover:border-ink"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Editorial Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-overlay-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-obsidian px-6 py-8 text-ivory sm:px-10 lg:px-16"
          >
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-rule-dark pb-6">
              <Link href="/" onClick={() => setMenuOpen(false)} className="text-ivory">
                <GravitaxLogo size="md" />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[40px] items-center border border-ivory/30 px-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                Close
              </button>
            </div>

            <nav aria-label="Overlay menu links" className="mx-auto w-full max-w-[1440px] py-8">
              <ul className="divide-y divide-rule-dark border-y border-rule-dark">
                {navLinks.map((item, idx) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={prefersReducedMotion ? false : { y: 32, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.75,
                        delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.07,
                        ease: EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline justify-between py-5 transition-colors hover:text-gold sm:py-7"
                      >
                        <span className="flex items-baseline gap-6">
                          <span className="font-sans text-xs tracking-[0.22em] text-gold">
                            {item.number}
                          </span>
                          <span className="font-serif text-4xl font-light tracking-[-0.02em] sm:text-6xl lg:text-7xl">
                            {item.label}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xl transition-transform duration-300 group-hover:translate-x-2"
                        >
                          →
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 border-t border-rule-dark pt-6 text-xs text-ivory-muted sm:flex-row sm:items-center">
              <span>{siteConfig.email}</span>
              <div className="flex gap-6 uppercase tracking-[0.2em]">
                <Link href="/work/sunshine-info" onClick={() => setMenuOpen(false)} className="hover:text-ivory">
                  SunShine Info Case
                </Link>
                <Link href="/privacy-policy" onClick={() => setMenuOpen(false)} className="hover:text-ivory">
                  Privacy
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
