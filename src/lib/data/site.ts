export const site = {
  name: 'Kavour Physiotherapy',
  domain: 'kavourphysio.com',
  email: 'hello@kavourphysio.com',
  phone: '210 2285955',
  phoneTel: '+302102285955',
  address: {
    line1: { el: 'Γαλατσίου 3, (3ος όροφος)', en: 'Galatsiou 3 (3rd floor)' },
    line2: { el: '11141 Πατήσια, Αθήνα', en: '11141 Patisia, Athens' },
    short: {
      el: 'Γαλατσίου 3, (3ος όροφος)',
      en: 'Galatsiou 3 (3rd floor), 11141 Patisia, Athens'
    },
    map: {
      el: 'Γαλατσίου 3, 11141 Πατήσια, Αθήνα',
      en: 'Galatsiou 3, 11141 Patisia, Athens — next to Galatsi'
    }
  },
  /** Map — paste the Google Maps place URL; pin coords from !3d…!4d… in the link */
  googleMaps: {
    lat: 38.0158524,
    lng: 23.7360427,
    zoom: 17,
    url: 'https://www.google.com/maps/place/Kavour+Physio+-+%CE%95%CF%81%CE%B3%CE%B1%CF%83%CF%84%CE%AE%CF%81%CE%B9%CE%BF+%CE%A6%CF%85%CF%83%CE%B9%CE%BA%CE%BF%CE%B8%CE%B5%CF%81%CE%B1%CF%80%CE%B5%CE%AF%CE%B1%CF%82/@38.0158524,23.7334678,17z/data=!3m1!4b1!4m6!3m5!1s0x14a1a3d2db8b625f:0x513406adbb317c01!8m2!3d38.0158524!4d23.7360427!16s%2Fg%2F11hzzw7wrd'
  },
  hours: {
    weekdays: { el: 'Δευτ–Παρ', en: 'Mon–Fri', time: '09:00–21:00' },
    saturday: { el: 'Σάββατο', en: 'Saturday', time: { el: 'Κλειστά', en: 'Closed' } },
    sunday: { el: 'Κυριακή', en: 'Sunday', time: { el: 'Κλειστά', en: 'Closed' } }
  },
  since: 1987,
  labSize: '240m²',
  creditUrl: 'https://kuzko.gr',
  /** Optional hero image for /services — set e.g. '/assets/services/hero.jpg' or leave empty */
  servicesHeroImage: '',
  /** All “Book appointment” buttons — change this URL only here */
  bookUrl: '/contact#contact-form',
  social: {
    facebook: 'https://www.facebook.com/kavourphysio/',
    instagram: 'https://www.instagram.com/kavour.physio/'
  },
  insurance: {
    eopyy: { el: 'Συμβεβλημένοι με ΕΟΠΥΥ', en: 'EOPYY contracted' },
    private: {
      el: 'Συνεργασία με όλες τις ιδιωτικές ασφάλειες',
      en: 'We work with all private insurance providers'
    },
    full: {
      el: 'Συμβεβλημένοι με ΕΟΠΥΥ · Συνεργασία με όλες τις ιδιωτικές ασφάλειες',
      en: 'EOPYY contracted · We work with all private insurance providers'
    }
  },
  areas: {
    el: ['Πατήσια', 'Γαλάτσι'],
    en: ['Patisia', 'Galatsi']
  }
} as const;

/** Home hero — two crops per slide. Sizes and naming: see README.md */
export type HeroSlide = {
  desktop: string;
  mobile: string;
};

export const heroSlides: HeroSlide[] = [
  { desktop: '/assets/slider1.jpeg', mobile: '/assets/slider1.jpeg' },
  { desktop: '/assets/slider2.jpeg', mobile: '/assets/slider2.jpeg' },
  { desktop: '/assets/slider3.jpeg', mobile: '/assets/slider3.jpeg' }
];
