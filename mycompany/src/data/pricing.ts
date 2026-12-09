export interface EngagementTier {
  number: string;
  name: string;
  priceINR: string;
  cadence: string;
  summary: string;
  includes: string[];
  projectTypeValue: string;
}

export const engagementTiers: EngagementTier[] = [
  {
    number: '01',
    name: 'Foundation Web',
    priceINR: 'from ₹25,000',
    cadence: '2 – 4 weeks',
    summary:
      'For companies establishing a calm, authoritative web presence with clean search structure and lead capture.',
    includes: [
      'Custom editorial layout and responsive build',
      'MDX blog or portfolio publishing setup',
      'Contact & quote form routed to email',
      'Local SEO schema and performance tuning',
    ],
    projectTypeValue: 'Foundation Web',
  },
  {
    number: '02',
    name: 'Custom Software & Portals',
    priceINR: 'from ₹75,000',
    cadence: '4 – 8 weeks',
    summary:
      'For operations-focused businesses replacing spreadsheets with tailored quotation, AMC, or client portals.',
    includes: [
      'Role-based access and PostgreSQL database',
      'Admin operations desk and client portal',
      'Automated PDF quotes and email alerts',
      'Lean Vercel + Supabase hosting architecture',
    ],
    projectTypeValue: 'Custom Software',
  },
  {
    number: '03',
    name: 'Mobile & Full Product Suite',
    priceINR: 'from ₹1,20,000',
    cadence: '6 – 12 weeks',
    summary:
      'For startups and field-service teams launching Android and iOS applications alongside a web backend.',
    includes: [
      'Cross-platform Flutter or React Native app',
      'Offline field sync and media capture',
      'Web management console and API layer',
      'Store release guidance and post-launch care',
    ],
    projectTypeValue: 'Mobile App',
  },
];
