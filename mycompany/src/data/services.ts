export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  startingPriceINR: string;
  timeline: string;
  previewImage: {
    src: string;
    alt: string;
  };
}

export const servicesData: ServiceItem[] = [
  {
    number: '01',
    slug: 'websites',
    title: 'Websites',
    summary: 'Fast, editorial company sites and product catalogues built to rank cleanly.',
    description:
      'We engineer calm, legible websites that load quickly on everyday Indian mobile networks, present your offering without clutter, and guide serious buyers to get in touch.',
    deliverables: [
      'Bespoke responsive architecture in Next.js and TypeScript',
      'Local India search metadata, sitemap, and structured schema',
      'Editorial MDX or headless CMS publishing workflow',
      'Validated inquiry capture routed to email and database',
    ],
    startingPriceINR: 'from ₹25,000',
    timeline: '2 – 4 weeks',
    previewImage: {
      // TODO: Replace placeholder Unsplash tech photograph
      src: '/images/service-web.jpg',
      alt: 'Web engineering laptop workstation displaying code (TODO: placeholder Unsplash photograph)',
    },
  },
  {
    number: '02',
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    summary: 'Reliable Android and iOS applications crafted in Flutter and React Native.',
    description:
      'From customer-facing tools to offline-capable field technician apps, we build mobile software with disciplined state management, clear typography, and steady battery performance.',
    deliverables: [
      'Single shared codebase for Android and iOS',
      'Offline-ready local storage and background sync',
      'Role-based access, camera capture, and digital sign-off',
      'Google Play and Apple App Store submission support',
    ],
    startingPriceINR: 'from ₹1,20,000',
    timeline: '6 – 12 weeks',
    previewImage: {
      // TODO: Replace placeholder Unsplash tech photograph
      src: '/images/service-mobile.jpg',
      alt: 'Smartphone mobile application interface on minimal desk (TODO: placeholder Unsplash photograph)',
    },
  },
  {
    number: '03',
    slug: 'custom-software',
    title: 'Custom Software',
    summary: 'Quotation systems, AMC trackers, client portals, and tailored internal tools.',
    description:
      'When spreadsheets begin to slow down operations, we build focused web applications around your exact commercial workflow — quotation builders, service ticket desks, and asset registries.',
    deliverables: [
      'Relational PostgreSQL data modelling and row-level security',
      'Staff admin consoles and client self-service portals',
      'Branded GST-ready PDF quote and report generation',
      'Automated email and WhatsApp status notifications',
    ],
    startingPriceINR: 'from ₹75,000',
    timeline: '4 – 10 weeks',
    previewImage: {
      // TODO: Replace placeholder Unsplash tech photograph
      src: '/images/work-software.jpg',
      alt: 'Custom web application source code on laptop monitor (TODO: placeholder Unsplash photograph)',
    },
  },
  {
    number: '04',
    slug: 'ui-ux-design',
    title: 'UI/UX',
    summary: 'Restrained interfaces, component systems, and clickable prototypes.',
    description:
      'Clarity precedes code. We structure navigation, typography, contrast, and multi-step forms so complex operational tools feel straightforward from the first click.',
    deliverables: [
      'Information architecture and user flow mapping',
      'High-contrast desktop and mobile Figma screens',
      'Accessible component specification (WCAG AA)',
      'Interactive prototype reviewed before build',
    ],
    startingPriceINR: 'from ₹20,000',
    timeline: '1 – 3 weeks',
    previewImage: {
      // TODO: Replace placeholder Unsplash tech photograph
      src: '/images/hero-software.jpg',
      alt: 'Software interface and code architecture workspace (TODO: placeholder Unsplash photograph)',
    },
  },
  {
    number: '05',
    slug: 'cloud-and-support',
    title: 'Cloud and Support',
    summary: 'Lean hosting on Vercel, Supabase, and AWS paired with steady post-launch care.',
    description:
      'We keep recurring cloud costs predictable by pairing modern serverless tiers with automated backups, uptime alerts, and calm ongoing engineering maintenance.',
    deliverables: [
      'CI/CD deployment pipelines and domain/SSL setup',
      'Database backups and zero-downtime release workflow',
      'Monthly security updates and dependency audits',
      'Direct engineering support channel',
    ],
    startingPriceINR: 'from ₹8,000/mo',
    timeline: 'Ongoing',
    previewImage: {
      // TODO: Replace placeholder Unsplash tech photograph
      src: '/images/work-sunshine.jpg',
      alt: 'Digital infrastructure and system telemetry display (TODO: placeholder Unsplash photograph)',
    },
  },
];
