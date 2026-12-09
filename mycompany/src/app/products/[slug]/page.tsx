import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, productsData } from '@/data/products';
import { siteConfig } from '@/data/site';
import { EditorialFade, MaskedLines } from '@/components/editorial/motion';
import { ProductDemoContainer } from '@/components/products/demos/registry';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';

export function generateStaticParams() {
  return productsData.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: `${product.name} — Software Demo`,
    description: product.summary,
    openGraph: {
      title: `${product.name} — ${siteConfig.name}`,
      description: product.summary,
      url: `${siteConfig.url}/products/${product.slug}`,
      type: 'website',
    },
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const currentIndex = productsData.findIndex((p) => p.slug === params.slug);
  const product = currentIndex >= 0 ? productsData[currentIndex] : undefined;
  if (!product) notFound();

  const prevProduct =
    productsData[(currentIndex - 1 + productsData.length) % productsData.length];
  const nextProduct = productsData[(currentIndex + 1) % productsData.length];

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${product.name} — ${siteConfig.name}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    description: product.summary,
    url: `${siteConfig.url}/products/${product.slug}`,
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-rule pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="container">
          <Link
            href="/products"
            className="text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink"
          >
            ← All products
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                {product.number} — {product.category}
              </p>
              <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-7xl">
                <MaskedLines lines={[product.name]} />
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-ink-muted">{product.summary}</p>
              <div className="mt-6">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}#quote`}
                  className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
                >
                  <span>Request a demo</span>
                  <span className="editorial-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {product.sunshineConceptNote && (
            <p className="mt-8 border-l border-gold pl-4 text-xs leading-relaxed text-ink-muted">
              {product.sunshineConceptNote}
            </p>
          )}
        </div>
      </section>

      {/* Large Animated Demo Player */}
      <section aria-label="Interactive product demonstration" className="border-b border-rule py-16 sm:py-24">
        <div className="container">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            <span>Interactive Workflow Walkthrough</span>
            <span className="text-gold">{product.demoDurationLabel}</span>
          </div>
          <ProductDemoContainer slug={product.slug} productName={product.name} />
        </div>
      </section>

      {/* Features & How It Works */}
      <section className="border-b border-rule py-20 sm:py-28">
        <div className="container space-y-20">
          {/* Features */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                01 — Capabilities
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-ink sm:text-4xl">
                Included modules
              </h2>
            </div>
            <ul className="divide-y divide-rule border-y border-rule lg:col-span-8">
              {product.features.map((feat, idx) => (
                <li
                  key={feat}
                  className="grid grid-cols-12 items-baseline gap-4 py-5 text-sm leading-relaxed text-ink-muted sm:text-base"
                >
                  <span className="col-span-2 text-xs tracking-[0.2em] text-gold sm:col-span-1">
                    0{idx + 1}
                  </span>
                  <span className="col-span-10 text-ink sm:col-span-11">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* How it works */}
          <div className="grid gap-10 border-t border-rule pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                02 — How It Works
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-ink sm:text-4xl">
                Three-step rollout
              </h2>
            </div>
            <div className="grid border-y border-rule sm:grid-cols-3 sm:divide-x sm:divide-rule lg:col-span-8">
              {product.howItWorks.map((step) => (
                <EditorialFade key={step.number}>
                  <div className="flex h-full flex-col justify-between border-b border-rule py-6 sm:border-b-0 sm:px-6">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                        {step.number}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl font-light text-ink">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </EditorialFade>
              ))}
            </div>
          </div>

          {/* Who it is for */}
          <div className="grid gap-10 border-t border-rule pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                03 — Who It Is For
              </p>
            </div>
            <div className="lg:col-span-8">
              <EditorialFade>
                <p className="font-serif text-2xl font-light leading-snug text-ink sm:text-3xl">
                  {product.whoItIsFor}
                </p>
                <div className="mt-8">
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}#quote`}
                    className="editorial-link text-xs uppercase tracking-[0.2em] text-ink"
                  >
                    <span>Request a tailored demo</span>
                    <span className="editorial-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </EditorialFade>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / Next product navigation */}
      <nav
        aria-label="Adjacent products"
        className="border-b border-rule py-12"
      >
        <div className="container grid gap-6 sm:grid-cols-2">
          <Link
            href={`/products/${prevProduct.slug}`}
            className="group border border-rule p-6 transition-colors hover:border-ink"
          >
            <span className="block text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              ← Previous Product
            </span>
            <span className="mt-2 block font-serif text-2xl font-light text-ink group-hover:text-gold">
              {prevProduct.number} — {prevProduct.name}
            </span>
          </Link>

          <Link
            href={`/products/${nextProduct.slug}`}
            className="group border border-rule p-6 text-right transition-colors hover:border-ink"
          >
            <span className="block text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Next Product →
            </span>
            <span className="mt-2 block font-serif text-2xl font-light text-ink group-hover:text-gold">
              {nextProduct.number} — {nextProduct.name}
            </span>
          </Link>
        </div>
      </nav>

      <ClosingCtaSection />
    </>
  );
}
