import { HeroSection } from '@/components/sections/hero-section';
import { IntroStatementSection } from '@/components/sections/intro-statement-section';
import { ServicesSection } from '@/components/sections/services-section';
import { SelectedWorkSection } from '@/components/sections/selected-work-section';
import { SunshinePartnerSection } from '@/components/sections/sunshine-partner-section';
import { ApproachSection } from '@/components/sections/approach-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { ClosingCtaSection } from '@/components/sections/closing-cta-section';
import { getAllWorkEntries } from '@/lib/mdx';
import { siteConfig } from '@/data/site';
import { servicesData } from '@/data/services';

export default function HomePage() {
  const workEntries = getAllWorkEntries();

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        sameAs: Object.values(siteConfig.socials),
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteConfig.url}/#localbusiness`,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        priceRange: '₹25,000 - ₹2,50,000+',
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.postalCode,
          addressCountry: 'IN',
        },
        areaServed: 'IN',
      },
      ...servicesData.map((s) => ({
        '@type': 'Service',
        name: s.title,
        description: s.summary,
        provider: { '@id': `${siteConfig.url}/#organization` },
        areaServed: 'India',
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <IntroStatementSection />
      <ServicesSection />
      <SelectedWorkSection projects={workEntries} />
      <SunshinePartnerSection />
      <ApproachSection />
      <PricingSection />
      <ClosingCtaSection />
    </>
  );
}
