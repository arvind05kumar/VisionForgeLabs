import { FAQ_ITEMS, SERVICES_DATA } from './agencyData';

export const SITE_URL = 'https://visionforgelabs.in';

export type AppRouteKey =
  | 'home'
  | 'works'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'ip';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

export const ROUTE_META: Record<AppRouteKey, RouteMeta> = {
  home: {
    path: '/',
    title: 'Vision Forge Labs — Best Digital Marketing Company | Web, App & AI',
    description:
      'Looking for the best digital marketing company and startup agency? Vision Forge Labs delivers SEO, AEO, app marketing, custom websites, mobile apps, and AI products from Sector 17, Chandigarh.',
  },
  works: {
    path: '/works',
    title: 'Works & Case Studies — Best Digital Marketing & Web Agency | Vision Forge Labs',
    description:
      'Explore high-converting websites, mobile apps, AI SaaS products, and digital marketing case studies shipped by Vision Forge Labs.',
  },
  about: {
    path: '/about',
    title: 'About Vision Forge Labs — Best Digital Marketing, Web & AI Agency in India',
    description:
      'Meet Vision Forge Labs — a leading digital marketing, SEO + AEO, web, mobile app, and AI engineering agency led by Arvind Kumar & Pranay Kumar in Chandigarh.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Vision Forge Labs — Best Digital Marketing Company in Chandigarh',
    description:
      'Partner with the best digital marketing, SEO + AEO, web, app, and AI agency. Visit Vision Forge Labs in Sector 17, Chandigarh · Open daily 9 AM – 10 PM IST.',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy — Vision Forge Labs',
    description:
      'Learn how Vision Forge Labs collects, safeguards, and handles founder project enquiries and contact details.',
  },
  terms: {
    path: '/terms-of-service',
    title: 'Terms & Conditions — Vision Forge Labs',
    description:
      'Service terms, sprint engagement guidelines, deliverables, and usage terms for Vision Forge Labs.',
  },
  ip: {
    path: '/ip-protection',
    title: 'IP Protection & Code Ownership — Vision Forge Labs',
    description:
      'How Vision Forge Labs guarantees 100% source code, Figma design, cloud account, and intellectual property ownership for every founder.',
  },
};

export function buildStructuredDataJsonLd(): string {
  const graph = [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: 'Vision Forge Labs',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/vision-forge-logo.png`,
      image: `${SITE_URL}/images/og-cover.png`,
      email: 'hello@visionforgelabs.in',
      telephone: '+91-95013-03799',
      description:
        'Best digital marketing company and startup product agency for SEO, AEO, app marketing, custom websites, mobile apps, and AI & LLM development.',
      founders: [
        { '@type': 'Person', name: 'Arvind Kumar', jobTitle: 'Founder' },
        { '@type': 'Person', name: 'Pranay Kumar', jobTitle: 'Co-founder' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sector 17',
        addressLocality: 'Chandigarh',
        postalCode: '160017',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 30.74,
        longitude: 76.78,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '22:00',
        },
      ],
      sameAs: ['https://visionforgelabs.in/'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Agency Services',
        itemListElement: SERVICES_DATA.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.description,
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Vision Forge Labs',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
