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
    title: 'Vision Forge Labs — Product Engineering, Web, App & AI Startup Agency',
    description:
      'Vision Forge Labs helps ambitious founders design, build, and scale custom websites, mobile apps, SEO + AEO growth, and AI products from Sector 17, Chandigarh.',
  },
  works: {
    path: '/works',
    title: 'Works & Case Studies — Vision Forge Labs',
    description:
      'Explore live websites, mobile apps, AI SaaS products, and founder case studies shipped by Vision Forge Labs.',
  },
  about: {
    path: '/about',
    title: 'About Us — Vision Forge Labs | Founders Arvind Kumar & Pranay Kumar',
    description:
      'Meet Vision Forge Labs — led by Arvind Kumar and Pranay Kumar in Sector 17, Chandigarh. 14 builders shipping design-led web, app, and AI products.',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Start a Project — Vision Forge Labs',
    description:
      'Start your website, mobile app, or AI product sprint with Vision Forge Labs. Located in Sector 17, Chandigarh · Open daily 9 AM – 10 PM IST.',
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
        'Product engineering, brand design, SEO + AEO, mobile app, and AI & LLM development agency for startups.',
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
