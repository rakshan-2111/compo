import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { LenisProvider } from '@/components/providers/lenis-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsAppFab } from '@/components/layout/whatsapp-fab';
import { siteConfig } from '@/data/site';

const cormorant = localFont({
  src: [
    {
      path: './fonts/cormorant-normal.woff2',
      weight: '300 500',
      style: 'normal',
    },
    {
      path: './fonts/cormorant-italic.woff2',
      weight: '300 500',
      style: 'italic',
    },
  ],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = localFont({
  src: [
    {
      path: './fonts/inter-normal.woff2',
      weight: '300 500',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Software, Mobile & Web Engineering Practice, India`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'software company India',
    'mobile app development India',
    'website development company India',
    'custom web software',
    'Gravitax Innovations',
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink">
        <LenisProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-paper"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <WhatsAppFab />
        </LenisProvider>
      </body>
    </html>
  );
}
