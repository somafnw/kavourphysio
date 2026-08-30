import { faqs } from '$lib/data/faq';
import { google } from '$lib/data/testimonials';
import { services } from '$lib/data/services';
import { site } from '$lib/data/site';
import { absoluteUrl } from './config';
import type { Lang } from '$lib/stores/lang';

const openingHoursSpecification = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '21:00'
  }
];

const areaServed = [
  {
    '@type': 'Place',
    name: 'Πατήσια',
    alternateName: ['Patisia', 'Patissia', 'Άνω Πατήσια']
  },
  {
    '@type': 'Place',
    name: 'Γαλάτσι',
    alternateName: ['Galatsi', 'Galatsiou']
  },
  {
    '@type': 'City',
    name: 'Αθήνα',
    alternateName: 'Athens'
  }
];

function isoDuration(minutes: number): string {
  return `PT${minutes}M`;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'LocalBusiness'],
    '@id': `${absoluteUrl('/')}#organization`,
    name: site.name,
    legalName: 'Kavour Physio — Εργαστήριο Φυσικοθεραπείας',
    alternateName: [
      'Kavour Physio',
      'Εργαστήριο Φυσικοθεραπείας Kavour',
      'Φυσικοθεραπεία Πατήσια',
      'Φυσικοθεραπεία Γαλάτσι',
      'Φυσικοθεραπεια Πατησια',
      'Fysikotherapia Patisia',
      'Fysikotherapia Galatsi'
    ],
    url: absoluteUrl('/'),
    logo: absoluteUrl('/assets/logo.png'),
    image: [absoluteUrl('/assets/kavour.jpeg'), absoluteUrl('/assets/logo.png')],
    description:
      'Physiotherapy clinic in Patisia and Galatsi, Athens (Galatsiou 3, 3rd floor). EOPYY contracted. Works with all private insurers. Family practice: Dimitris and Iria Kavour. Since 1987. Εργαστήριο φυσικοθεραπείας στα Πατήσια, δίπλα στο Γαλάτσι. Συμβεβλημένοι με ΕΟΠΥΥ. Συνεργασία με όλες τις ιδιωτικές ασφάλειες.',
    slogan: 'Move without limits. / Κινηθείτε χωρίς όρια.',
    telephone: site.phoneTel,
    email: site.email,
    foundingDate: String(site.since),
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card, EOPYY, Private Insurance',
    medicalSpecialty: ['Physiotherapy', 'Physical Therapy'],
    availableLanguage: ['el', 'en'],
    isAcceptingNewPatients: true,
    knowsAbout: [
      'Φυσικοθεραπεία',
      'Physiotherapy',
      'Φυσικοθεραπεία Πατήσια',
      'Φυσικοθεραπεία Γαλάτσι',
      'Clinical Pilates',
      'Θεραπευτική άσκηση',
      'Tecar',
      'Κρουστικός υπέρηχος',
      'Πελματογράφημα',
      'Χειροπρακτική',
      'Manual Therapy',
      'Βιοϊατρικός βελονισμός',
      'Biomedical Acupuncture',
      'Cryo T-Shock',
      'Θεραπεία μαγνητικών κυμάτων',
      'Αποκατάσταση'
    ],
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
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Υπηρεσίες φυσικοθεραπείας',
      itemListElement: services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'MedicalTherapy',
          name: service.title.el,
          alternateName: service.title.en,
          url: absoluteUrl(`/services/${service.slug}`)
        }
      }))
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
    alternateName: ['Φυσικοθεραπεία Πατήσια', 'Kavour Physio', 'Fysikotherapia Patisia'],
    description:
      'Physiotherapy in Patisia and Galatsi, Athens. EOPYY and all private insurers. Φυσικοθεραπεία στα Πατήσια και το Γαλάτσι.',
    inLanguage: ['el-GR', 'en-US'],
    publisher: { '@id': `${absoluteUrl('/')}#organization` }
  };
}

export function faqSchema(lang: Lang = 'el'): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${absoluteUrl('/')}#faq`,
    inLanguage: lang === 'el' ? 'el-GR' : 'en-US',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a[lang]
      }
    }))
  };
}

export function breadcrumbSchema(items: { name: string; path?: string }[]): Record<string, unknown> {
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

export function serviceSchema(slug: string, lang: Lang = 'el'): Record<string, unknown> | null {
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalTherapy',
    '@id': `${absoluteUrl(`/services/${slug}`)}#service`,
    name: service.title[lang],
    alternateName: lang === 'el' ? service.title.en : service.title.el,
    url: absoluteUrl(`/services/${slug}`),
    ...(service.image ? { image: absoluteUrl(service.image) } : {}),
    description: service.seoDesc[lang],
    inLanguage: lang === 'el' ? 'el-GR' : 'en-US',
    ...(service.durationMin
      ? {
          duration: isoDuration(service.durationMax ?? service.durationMin)
        }
      : {}),
    areaServed,
    provider: { '@id': `${absoluteUrl('/')}#organization` }
  };
}

export function toJsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
