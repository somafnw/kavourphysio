import { google } from '$lib/data/testimonials';
import { services } from '$lib/data/services';
import { site } from '$lib/data/site';
import { absoluteUrl } from './config';

const openingHoursSpecification = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '21:00'
  }
];

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'LocalBusiness'],
    '@id': `${absoluteUrl('/')}#organization`,
    name: site.name,
    alternateName: 'Kavour Physio — Εργαστήριο Φυσικοθεραπείας',
    url: absoluteUrl('/'),
    logo: absoluteUrl('/assets/logo.png'),
    image: [absoluteUrl('/assets/kavour.jpeg'), absoluteUrl('/assets/logo.png')],
    description:
      'Modern physiotherapy and rehabilitation lab in Patisia, Athens. EOPYY contracted. Active recovery since 1987.',
    telephone: site.phoneTel,
    email: site.email,
    foundingDate: String(site.since),
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card',
    medicalSpecialty: 'Physiotherapy',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Galatsiou 3, 3rd floor',
      addressLocality: 'Patisia',
      addressRegion: 'Attica',
      postalCode: '11141',
      addressCountry: 'GR'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.googleMaps.lat,
      longitude: site.googleMaps.lng
    },
    hasMap: site.googleMaps.url,
    openingHoursSpecification,
    sameAs: [site.social.facebook, site.social.instagram],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(google.rating),
      reviewCount: String(google.reviewCount),
      bestRating: '5',
      worstRating: '1'
    },
    areaServed: {
      '@type': 'City',
      name: 'Athens'
    }
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${absoluteUrl('/')}#website`,
    url: absoluteUrl('/'),
    name: site.name,
    inLanguage: ['el-GR', 'en-US'],
    publisher: { '@id': `${absoluteUrl('/')}#organization` }
  };
}

export function breadcrumbSchema(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path ? absoluteUrl(item.path) : undefined
    }))
  };
}

export function serviceSchema(slug: string) {
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalTherapy',
    '@id': `${absoluteUrl(`/services/${slug}`)}#service`,
    name: service.title.en,
    alternateName: service.title.el,
    url: absoluteUrl(`/services/${slug}`),
    ...(service.image ? { image: absoluteUrl(service.image) } : {}),
    description: service.intro.en,
    provider: { '@id': `${absoluteUrl('/')}#organization` }
  };
}

export function toJsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
