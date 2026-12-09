export const siteConfig = {
  name: 'Gravitax Innovations',
  wordmark: 'Gravitax',
  descriptor: 'Innovations',
  tagline: 'Software built with quiet weight.',
  description:
    'Gravitax Innovations is a software, mobile application, and web engineering practice in Padanthalumoodu, Tamil Nadu, India.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'rakshan.2111@gmail.com',
  phone: '+91 86088 18899',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918608818899',
  address: {
    street: 'Tvm Main Road, Alumoodu Junction',
    city: 'Padanthalumoodu, Kanyakumari',
    state: 'Tamil Nadu',
    postalCode: '629153',
    country: 'India',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/company/gravitax-innovations', // TODO: Update with live LinkedIn URL
    github: 'https://github.com/gravitax-innovations', // TODO: Update with live GitHub URL
    x: 'https://x.com/gravitaxtech', // TODO: Update with live X URL
  },
  heroImage: {
    // TODO: Replace placeholder Unsplash tech photograph with commissioned studio photography
    src: '/images/hero-software.jpg',
    alt: 'Laptop displaying software source code on a dark studio desk (TODO: placeholder Unsplash photograph)',
  },
  approachImage: {
    // TODO: Replace placeholder Unsplash tech photograph with commissioned studio photography
    src: '/images/service-web.jpg',
    alt: 'Software engineering workstation with code editor on laptop (TODO: placeholder Unsplash photograph)',
  },
};
