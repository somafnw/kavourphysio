/**
 * Testimonials & Google rating — edit here only.
 * Update `google.rating`, `google.reviewCount` and `google.url` when Google stats change.
 * Only use real patient reviews (e.g. from Google). Do not invent quotes.
 */
export const google = {
  rating: 5.0,
  reviewCount: 617,
  url: 'https://www.google.com/maps/search/?api=1&query=Kavour+Physiotherapy+Galatsiou+3+11141+Patisia+Athens'
} as const;

export interface Testimonial {
  before: { el: string; en: string };
  /** Highlighted word in the quote — leave empty strings if not needed */
  accent: { el: string; en: string };
  after: { el: string; en: string };
  author: { el: string; en: string };
}

export const testimonials: Testimonial[] = [
  {
    before: {
      el: 'Πραγματικά εξαιρετικοί όλοι τους — επαγγελματίες με τέλειο εξοπλισμό και',
      en: 'Truly excellent — full professionals with great equipment and a'
    },
    accent: { el: 'υπέροχο', en: 'wonderful' },
    after: {
      el: ' περιβάλλον κάθε φορά. Οι πάτοι για τα παπούτσια δεν υπάρχουν!',
      en: ' atmosphere every visit. The custom insoles are outstanding!'
    },
    author: { el: 'Αξιολόγηση Google', en: 'Google review' }
  },
  {
    before: {
      el: 'Οικογενειακή επιχείρηση με ευγενικούς, έμπειρους επαγγελματίες —',
      en: 'A family practice with kind, experienced professionals —'
    },
    accent: { el: 'συστήνω', en: 'highly recommend' },
    after: {
      el: ' ανεπιφύλακτα. Ευχαριστούμε Δημήτρη και Θεόδωρο.',
      en: ' without hesitation. Thank you Dimitris and Theodoros.'
    },
    author: { el: 'Αξιολόγηση Google', en: 'Google review' }
  },
  {
    before: {
      el: 'Θεωρώ ότι είναι από τα καλύτερα κέντρα φυσικοθεραπείας —',
      en: 'I consider it one of the best physiotherapy centres —'
    },
    accent: { el: 'ευγενικοί', en: 'kind' },
    after: {
      el: ', άριστοι επαγγελματίες, σε ένα σύγχρονο χώρο.',
      en: ', excellent professionals, in a modern space.'
    },
    author: { el: 'Αξιολόγηση Google', en: 'Google review' }
  }
];
