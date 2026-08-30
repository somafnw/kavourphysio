export interface FaqItem {
  q: { el: string; en: string };
  a: { el: string; en: string };
}

/** Visible FAQ + FAQPage schema. Keep answers factual and local. */
export const faqs: FaqItem[] = [
  {
    q: {
      el: 'Πού βρίσκεται το εργαστήριο φυσικοθεραπείας;',
      en: 'Where is the physiotherapy clinic?'
    },
    a: {
      el: 'Στη Γαλατσίου 3 (3ος όροφος), 11141 Πατήσια, Αθήνα — δίπλα στο Γαλάτσι. Εξυπηρετούμε ασθενείς από Πατήσια, Γαλάτσι και τη γύρω περιοχή.',
      en: 'At Galatsiou 3 (3rd floor), 11141 Patisia, Athens — next to Galatsi. We see patients from Patisia, Galatsi and the surrounding neighbourhoods.'
    }
  },
  {
    q: {
      el: 'Δέχεστε ΕΟΠΥΥ και ιδιωτικές ασφάλειες;',
      en: 'Do you accept EOPYY and private insurance?'
    },
    a: {
      el: 'Ναι. Είμαστε συμβεβλημένοι με τον ΕΟΠΥΥ και συνεργαζόμαστε με όλες τις ιδιωτικές ασφάλειες.',
      en: 'Yes. We are contracted with EOPYY and work with all private insurance providers.'
    }
  },
  {
    q: {
      el: 'Πόσο διαρκούν οι συνεδρίες;',
      en: 'How long are the sessions?'
    },
    a: {
      el: 'Η φυσικοθεραπευτική αξιολόγηση διαρκεί 15–20 λεπτά. Η θεραπευτική άσκηση 15–30 λεπτά. Το Clinical Pilates είναι 1 ώρα, σε ομάδες 1–2 ατόμων, δύο φορές την εβδομάδα.',
      en: 'Physiotherapy assessment is 15–20 minutes. Therapeutic exercise is 15–30 minutes. Clinical Pilates is 1 hour, in groups of one to two, twice a week.'
    }
  },
  {
    q: {
      el: 'Ποιο είναι το ωράριο;',
      en: 'What are your opening hours?'
    },
    a: {
      el: 'Δευτέρα έως Παρασκευή 09:00–21:00. Σάββατο και Κυριακή κλειστά.',
      en: 'Monday to Friday 09:00–21:00. Closed Saturday and Sunday.'
    }
  },
  {
    q: {
      el: 'Πώς κλείνω ραντεβού για φυσικοθεραπεία στα Πατήσια;',
      en: 'How do I book physiotherapy in Patisia or Galatsi?'
    },
    a: {
      el: 'Καλέστε στο 210 2285955 ή συμπληρώστε τη φόρμα επικοινωνίας. Συνήθως απαντάμε εντός ενός εργάσιμου.',
      en: 'Call 210 2285955 or use the contact form. We typically reply within one working day.'
    }
  }
];
