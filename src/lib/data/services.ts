export type ServiceSlug =
  | 'physiotherapy-assessment'
  | 'therapeutic-exercise'
  | 'clinical-pilates'
  | 'tecar-shockwave'
  | 'physical-modalities'
  | 'foot-pressure-analysis'
  | 'manual-therapy'
  | 'biomedical-acupuncture'
  | 'cryo-t-shock'
  | 'magnetic-wave-therapy';

export interface Service {
  slug: ServiceSlug;
  num: string;
  image: string;
  category: { el: string; en: string };
  title: { el: string; en: string };
  tagline: { el: string; en: string };
  format: { el: string; en: string };
  seoTitle: { el: string; en: string };
  seoDesc: { el: string; en: string };
  durationMin?: number;
  durationMax?: number;
  intro: { el: string; en: string };
  how: { el: string[]; en: string[] };
  helps: { el: string[]; en: string[] };
  expect: { el: { title: string; text: string }[]; en: { title: string; text: string }[] };
}

export const services: Service[] = [
  {
    slug: 'physiotherapy-assessment',
    num: '01',
    image: '/assets/services/aksiologisi.jpg',
    category: { el: '01 — Αξιολόγηση', en: '01 — Assessment' },
    title: { el: 'Φυσικοθεραπευτική Αξιολόγηση', en: 'Physiotherapy Assessment' },
    tagline: {
      el: 'Μια ολοκληρωμένη, μεθοδική αξιολόγηση για να βρούμε την αιτία — όχι μόνο τον πόνο.',
      en: 'A thorough, methodical evaluation to find the root cause — not just the pain.'
    },
    format: { el: 'Ανά συνεδρία · 15–20 λεπτά', en: 'Per session · 15–20 min' },
    durationMin: 15,
    durationMax: 20,
    seoTitle: {
      el: 'Φυσικοθεραπευτική Αξιολόγηση Πατήσια | Kavour',
      en: 'Physiotherapy Assessment in Patisia | Kavour'
    },
    seoDesc: {
      el: 'Αξιολόγηση 15–20 λεπτά στο εργαστήριο φυσικοθεραπείας Kavour, Γαλατσίου 3, Πατήσια — δίπλα στο Γαλάτσι. ΕΟΠΥΥ και ιδιωτικές ασφάλειες.',
      en: '15–20 min physiotherapy assessment at Kavour, Galatsiou 3, Patisia — next to Galatsi. EOPYY and all private insurers.'
    },
    intro: {
      el: 'Η φυσικοθεραπευτική αξιολόγηση είναι η διαδικασία της μεθοδικής, έγκυρης και αξιόπιστης συλλογής όλων των απαραίτητων υποκειμενικών συμπτωμάτων, των γενικών και ειδικών αντικειμενικών ευρημάτων — καθώς και η ταξινόμηση, επεξεργασία και καταγραφή τους, προκειμένου να αξιοποιηθούν σε μια συστηματική και αποτελεσματική θεραπεία. Στο Kavour, κάθε αποκατάσταση ξεκινά εδώ.',
      en: 'Physiotherapy assessment is the methodical, validated and reliable collection of subjective symptoms and general and specific objective findings — their classification, interpretation and recording, so they can be used in a systematic, effective treatment plan. At Kavour, every recovery starts here.'
    },
    how: {
      el: [
        'Πρώτο βήμα: κατανοούμε την πάθηση, τα όρια πόνου και τις λειτουργικές δυσκολίες που επηρεάζουν την καθημερινότητά σας.',
        'Δεύτερο βήμα: εξηγούμε το πρόβλημα με σαφήνεια, ώστε να κατανοείτε τι συμβαίνει και γιατί.',
        'Απώτερος σκοπός: διαμορφώνουμε το κατάλληλο, προσωπικό πρόγραμμα θεραπείας — με στόχο την ταχύτερη και ποιοτικότερη αποκατάσταση.'
      ],
      en: [
        'First, we understand your condition, pain thresholds and the functional difficulties affecting your daily life.',
        'Second, we explain the problem clearly — so you know what is happening and why.',
        'Our goal: a tailored treatment programme designed for faster, higher-quality recovery — never a generic template.'
      ]
    },
    helps: {
      el: [
        'Νέοι τραυματισμοί',
        'Χρόνιος πόνος',
        'Μετά από χειρουργείο',
        'Αθλητικές κακώσεις',
        'Μυοσκελετικά προβλήματα',
        'Λειτουργικές δυσκολίες'
      ],
      en: [
        'New injuries',
        'Chronic pain',
        'Post-operative recovery',
        'Sports injuries',
        'Musculoskeletal conditions',
        'Functional limitations'
      ]
    },
    expect: {
      el: [
        {
          title: 'Ιστορικό & στόχοι',
          text: 'Συζητούμε το πρόβλημα, τον πόνο, την καθημερινότητά σας και τι θέλετε να επιτύχετε.'
        },
        {
          title: 'Κλινική εξέταση',
          text: 'Αξιολογούμε κίνηση, δύναμη, ευαισθησία και λειτουργία με έγκυρες κλινικές δοκιμές.'
        },
        {
          title: 'Διάγνωση & εξήγηση',
          text: 'Καταγράφουμε τα ευρήματα και σας εξηγούμε με σαφήνεια τι συμβαίνει.'
        },
        {
          title: 'Πλάνο θεραπείας',
          text: 'Σχεδιάζουμε μαζί τα επόμενα βήματα — θεραπεία, άσκηση και πρόληψη.'
        }
      ],
      en: [
        {
          title: 'History & goals',
          text: 'We discuss your problem, pain, daily routine and what you want to achieve.'
        },
        {
          title: 'Clinical examination',
          text: 'We assess movement, strength, sensitivity and function using validated clinical tests.'
        },
        {
          title: 'Diagnosis & explanation',
          text: 'We record our findings and explain clearly what is happening.'
        },
        {
          title: 'Treatment plan',
          text: 'Together we map the next steps — treatment, exercise and prevention.'
        }
      ]
    }
  },
  {
    slug: 'therapeutic-exercise',
    num: '02',
    image: '/assets/services/askisi.jpg',
    category: { el: '02 — Ενεργή αποκατάσταση', en: '02 — Active rehabilitation' },
    title: { el: 'Θεραπευτική Άσκηση', en: 'Therapeutic Exercise' },
    tagline: {
      el: 'Στοχευμένα προγράμματα κίνησης που αποκαθιστούν δύναμη, έλεγχο και αυτοπεποίθηση.',
      en: 'Targeted movement programmes that rebuild strength, control and confidence.'
    },
    format: { el: 'Ανά συνεδρία · 15–30 λεπτά', en: 'Per session · 15–30 min' },
    durationMin: 15,
    durationMax: 30,
    seoTitle: {
      el: 'Θεραπευτική Άσκηση Πατήσια | Φυσικοθεραπεία Kavour',
      en: 'Therapeutic Exercise in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Θεραπευτική άσκηση 15–30 λεπτά στα Πατήσια (Γαλατσίου 3), δίπλα στο Γαλάτσι. Ατομικά ή σε μικρές ομάδες. ΕΟΠΥΥ και ιδιωτικές ασφάλειες.',
      en: 'Therapeutic exercise, 15–30 minutes, in Patisia next to Galatsi. One-to-one or small groups. EOPYY and private insurance.'
    },
    intro: {
      el: 'Η άσκηση αποτελεί το κλειδί για την επίτευξη μιας ολοκληρωμένης θεραπευτικής αποκατάστασης. Μέσω της θεραπευτικής άσκησης επιτυγχάνουμε αύξηση της κυκλοφορίας του αίματος, ενδυνάμωση των μυών, σταθεροποίηση των αρθρώσεων, μείωση του πόνου και βελτίωση της ισορροπίας και της ιδιοδεκτικότητας. Αποτελεί βασικό κομμάτι της θεραπείας μας — και προληπτικό μέσο για την αποφυγή μελλοντικών τραυματισμών. Οι ασκήσεις πραγματοποιούνται ατομικά ή σε ομαδικά γκρουπ 3–4 ατόμων, κατόπιν συνεννόησης.',
      en: 'Exercise is the key to complete therapeutic rehabilitation. Through structured therapeutic exercise we improve blood circulation, strengthen muscles, stabilise joints, reduce pain and enhance balance and proprioception. It is a core part of our care — and a preventive tool against future injury. Sessions are delivered one-to-one or in small groups of three to four, by arrangement.'
    },
    how: {
      el: [
        'Σχεδιάζουμε πρόγραμμα ειδικά για την κατάσταση, τους στόχους και το επίπεδό σας.',
        'Καθοδηγούμε σωστή τεχνική και φόρτο στο εργαστήριο — κάθε άσκηση έχει συγκεκριμένο σκοπό.',
        'Το πρόγραμμα εξελίσσεται προοδευτικά μαζί σας, καθώς αποκτάτε δύναμη, έλεγχο και αυτοπεποίθηση.'
      ],
      en: [
        'We design a programme specific to your condition, goals and current level.',
        'We coach correct technique and load in the lab — every exercise has a clear purpose.',
        'The programme progresses with you as you gain strength, control and confidence.'
      ]
    },
    helps: {
      el: [
        'Μυοσκελετικοί τραυματισμοί',
        'Μετεγχειρητική αποκατάσταση',
        'Χρόνιος πόνος',
        'Αδυναμία & αστάθεια',
        'Επιστροφή στον αθλητισμό',
        'Πρόληψη τραυματισμών'
      ],
      en: [
        'Musculoskeletal injuries',
        'Post-operative rehabilitation',
        'Chronic pain',
        'Weakness and instability',
        'Return to sport',
        'Injury prevention'
      ]
    },
    expect: {
      el: [
        {
          title: 'Αξιολόγηση & στόχοι',
          text: 'Ξεκινάμε από την κατάστασή σας και τους στόχους που θέλετε να πετύχετε.'
        },
        {
          title: 'Επιβλεπόμενες συνεδρίες',
          text: 'Καθοδηγούμε τεχνική, φόρτο και ασφάλεια στο 240m² εργαστήριό μας.'
        },
        {
          title: 'Πρόγραμμα στο σπίτι',
          text: 'Σαφείς ασκήσεις για μεταξύ των επισκέψεων, προσαρμοσμένες στο επίπεδό σας.'
        },
        {
          title: 'Πρόοδος & αυτονομία',
          text: 'Προχωράμε το πλάνο καθώς ενδυναμώνεστε — με στόχο ένα σώμα που αντέχει μακροπρόθεσμα.'
        }
      ],
      en: [
        {
          title: 'Assessment & goals',
          text: 'We start from your current condition and the outcomes you want to reach.'
        },
        {
          title: 'Supervised sessions',
          text: 'We coach technique, load and safety in our 240m² purpose-built lab.'
        },
        {
          title: 'Home programme',
          text: 'Clear exercises to continue between visits, tailored to your level.'
        },
        {
          title: 'Progression & independence',
          text: 'We advance the plan as you grow stronger — aiming for lasting resilience.'
        }
      ]
    }
  },
  {
    slug: 'clinical-pilates',
    num: '03',
    image: '/assets/services/clinical_pilates.jpg',
    category: { el: '03 — Ομαδική κίνηση', en: '03 — Guided movement' },
    title: { el: 'Clinical Pilates', en: 'Clinical Pilates' },
    tagline: {
      el: '1 ώρα · ομάδες 1–2 ατόμων, δύο φορές την εβδομάδα.',
      en: '1 hour · groups of 1–2, twice a week.'
    },
    format: { el: '1 ώρα · ομάδες 1–2 · 2 φορές/εβδ.', en: '1 hour · groups of 1–2 · twice a week' },
    durationMin: 60,
    durationMax: 60,
    seoTitle: {
      el: 'Clinical Pilates Πατήσια | Ομάδες 1–2 | Kavour',
      en: 'Clinical Pilates in Patisia | Groups of 1–2 | Kavour'
    },
    seoDesc: {
      el: 'Clinical Pilates 1 ώρα, ομάδες 1–2 ατόμων, δύο φορές την εβδομάδα στα Πατήσια δίπλα στο Γαλάτσι. Επιβλεπόμενη αποκατάσταση στο Kavour.',
      en: 'Clinical Pilates, 1 hour, groups of 1–2, twice a week in Patisia next to Galatsi. Supervised rehab and prevention at Kavour.'
    },
    intro: {
      el: 'Το Clinical Pilates είναι μέθοδος ομαδικής εκγύμνασης (1–2 άτομα, 1 ώρα, δύο φορές την εβδομάδα) που ενδυναμώνει το μυοσκελετικό σύστημα, βελτιώνει την ελαστικότητα των αρθρώσεων, συντονίζει την αναπνοή, διορθώνει τη στάση του σώματος και την ισορροπία, βοηθά στην αποβολή άγχους και στρες και αυξάνει την κυκλοφορία του αίματος. Απευθύνεται σε όλους, ανεξαρτήτως φύλου και ηλικίας — ως μέσο αποκατάστασης και πρόληψης τραυματισμών.',
      en: 'Clinical Pilates is a guided group method (one to two people, one hour, twice a week) that strengthens the musculoskeletal system, improves joint mobility, coordinates breathing, corrects posture and balance, helps release stress and increases blood circulation. It is suitable for everyone, regardless of age or gender — both as rehabilitation and injury prevention.'
    },
    how: {
      el: [
        'Συνεδρίες 1 ώρας, 1–2 ατόμων, δύο φορές την εβδομάδα — πάντα υπό την επίβλεψη φυσικοθεραπευτή.',
        'Ενδυνάμωση, ευελιξία, έλεγχος πυρήνα, ισορροπία και αναπνοή σε ελεγχόμενο περιβάλλον.',
        'Ασκήσεις προσαρμοσμένες στο επίπεδο και στις ανάγκες κάθε συμμετέχοντα — αποκατάσταση και πρόληψη.'
      ],
      en: [
        'One-hour sessions in groups of one to two, twice a week, always supervised by a physiotherapist.',
        'Strength, flexibility, core control, balance and breathwork in a controlled setting.',
        'Exercises adapted to each participant\'s level and needs — for recovery and prevention.'
      ]
    },
    helps: {
      el: [
        'Αποκατάσταση τραυματισμών',
        'Πρόληψη τραυματισμών',
        'Βελτίωση στάσης',
        'Έλεγχος πυρήνα & ισορροπία',
        'Χρόνιος πόνος',
        'Μειωμένη ευελιξία'
      ],
      en: [
        'Injury rehabilitation',
        'Injury prevention',
        'Posture improvement',
        'Core control and balance',
        'Chronic pain',
        'Reduced flexibility'
      ]
    },
    expect: {
      el: [
        {
          title: 'Μικρή ομάδα',
          text: '1–2 άτομα ανά συνεδρία, 1 ώρα — αρκετή προσοχή για κάθε κίνηση.'
        },
        {
          title: 'Επιβλεπόμενη κίνηση',
          text: 'Φυσικοθεραπευτής καθοδηγεί κάθε άσκηση, διορθώνοντας τεχνική και φόρτο.'
        },
        {
          title: 'Προσαρμογή',
          text: 'Το πρόγραμμα προσαρμόζεται στο επίπεδό σας και στους στόχους σας.'
        },
        {
          title: 'Συνέπεια',
          text: 'Δύο φορές την εβδομάδα στο εργαστήριο — για σταθερή, βιώσιμη πρόοδο.'
        }
      ],
      en: [
        {
          title: 'Small group',
          text: 'One to two people per one-hour session — enough attention for every movement.'
        },
        {
          title: 'Supervised movement',
          text: 'A physiotherapist guides each exercise, correcting technique and load.'
        },
        {
          title: 'Adaptation',
          text: 'The programme is adjusted to your level and your goals.'
        },
        {
          title: 'Consistency',
          text: 'Twice a week in the lab — for steady, sustainable progress.'
        }
      ]
    }
  },
  {
    slug: 'tecar-shockwave',
    num: '04',
    image: '',
    category: { el: '04 — Προηγμένη θεραπεία', en: '04 — Advanced therapy' },
    title: { el: 'Tecar & Κρουστικός Υπέρηχος', en: 'Tecar & Shockwave' },
    tagline: {
      el: 'Προηγμένη θεραπεία για γρήγορη ανακούφιση από φλεγμονή, οίδημα και ασβέστωση.',
      en: 'Advanced therapy for fast relief from inflammation, swelling and calcification.'
    },
    format: { el: 'Ανά συνεδρία · 15–30 λεπτά', en: 'Per session · 15–30 min' },
    durationMin: 15,
    durationMax: 30,
    seoTitle: {
      el: 'Tecar & Κρουστικός Υπέρηχος Πατήσια | Kavour',
      en: 'Tecar & Shockwave in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Tecar και κρουστικός υπέρηχος στα Πατήσια και το Γαλάτσι. Γρήγορη ανακούφιση από φλεγμονή, οίδημα και ασβέστωση. 15–30 λεπτά.',
      en: 'Tecar and shockwave therapy in Patisia and Galatsi. Fast relief from inflammation, swelling and calcification. 15–30 min.'
    },
    intro: {
      el: 'Δύο σύγχρονες, στοχευμένες θεραπείες που ενσωματώνονται στο πλάνο αποκατάστασής σας. Η Tecar Therapy βοηθά στην ταχύρυθμη επούλωση τραυματισμένων ιστών, προκαλεί αναλγησία και μειώνει το οίδημα — αυξάνοντας την ενέργεια της περιοχής μέσω μεταφοράς θερμότητας. Ο κρουστικός υπέρηχος (Shockwave) αντιμετωπίζει ασβεστώσεις σε τένοντες που περιορίζουν την κινητικότητα, μειώνει φλεγμονή σε τένοντες και συνδέσμους — με εφαρμογή σε ασβεστοποιό περιαρθρίτιδα ώμου, πελματιαία απονευρωσίτιδα, trigger points και άλλες παθήσεις.',
      en: 'Two modern, targeted treatments integrated into your recovery plan. Tecar Therapy supports rapid healing of injured tissue, provides analgesia and reduces swelling — increasing local energy through controlled heat transfer. Shockwave therapy addresses tendon calcification that limits joint mobility, and reduces inflammation in tendons and ligaments — used for calcific shoulder, plantar fasciitis, trigger points and related conditions.'
    },
    how: {
      el: [
        'Tecar Therapy: μεταφορά ενέργειας και θερμότητας στην τραυματισμένη περιοχή — για ταχύτερη επούλωση, ανακούφιση από πόνο και μείωση οιδήματος.',
        'Κρουστικός υπέρηχος: στοχευμένη εφαρμογή για διάλυση ασβεστώσεων σε τένοντες και μείωση φλεγμονής — αποκαθιστώντας τη φυσιολογική κινητικότητα της άρθρωσης.',
        'Και οι δύο μέθοδοι επιλέγονται μετά από κλινική αξιολόγηση και συνδυάζονται με χειροπρακτική φροντίδα και ενεργή αποκατάσταση.'
      ],
      en: [
        'Tecar Therapy: energy and heat transfer to the injured area — for faster healing, pain relief and reduced swelling.',
        'Shockwave: targeted application to break down tendon calcification and reduce inflammation — restoring normal joint mobility.',
        'Both methods are selected after clinical assessment and combined with hands-on care and active rehabilitation.'
      ]
    },
    helps: {
      el: [
        'Ασβεστοποιός περιαρθρίτιδα ώμου',
        'Πελματιαία απονευρωσίτιδα',
        'Trigger points',
        'Τενοντίτιδες',
        'Φλεγμονή τενόντων & συνδέσμων',
        'Χρόνιος πόνος & οίδημα'
      ],
      en: [
        'Calcific shoulder tendinopathy',
        'Plantar fasciitis',
        'Trigger points',
        'Tendinopathy',
        'Tendon and ligament inflammation',
        'Chronic pain and swelling'
      ]
    },
    expect: {
      el: [
        {
          title: 'Κλινική αξιολόγηση',
          text: 'Εξετάζουμε την πάθηση και επιλέγουμε τη σωστή τεχνολογία — Tecar, κρουστικό ή συνδυασμό.'
        },
        {
          title: 'Στοχευμένη εφαρμογή',
          text: 'Σύντομες, εστιασμένες συνεδρίες με ρύθμιση παραμέτρων ανά περίπτωση.'
        },
        {
          title: 'Ενσωμάτωση στο πλάνο',
          text: 'Η θεραπεία δεν στέκεται μόνη της — συνδυάζεται με manual therapy και άσκηση.'
        },
        {
          title: 'Παρακολούθηση',
          text: 'Αξιολογούμε την πρόοδο σε κάθε επίσκεψη και προσαρμόζουμε τη θεραπεία.'
        }
      ],
      en: [
        {
          title: 'Clinical assessment',
          text: 'We examine your condition and choose the right technology — Tecar, shockwave or both.'
        },
        {
          title: 'Targeted application',
          text: 'Short, focused sessions with parameters adjusted to your case.'
        },
        {
          title: 'Integrated care',
          text: 'Treatment never stands alone — it is combined with manual therapy and exercise.'
        },
        {
          title: 'Monitoring',
          text: 'We assess progress at each visit and adjust the plan accordingly.'
        }
      ]
    }
  },
  {
    slug: 'physical-modalities',
    num: '05',
    image: '',
    category: { el: '05 — Φυσικά μέσα', en: '05 — Physical modalities' },
    title: { el: 'Φυσικά Μέσα', en: 'Physical Modalities' },
    tagline: {
      el: 'Αποδεδειγμένα εργαλεία για διαχείριση πόνου, οιδήματος και επιτάχυνση επούλωσης.',
      en: 'Proven tools to manage pain and swelling and accelerate healing.'
    },
    format: { el: 'Εντός συνεδρίας', en: 'Within session' },
    seoTitle: {
      el: 'Φυσικά Μέσα Πατήσια | Φυσικοθεραπεία Kavour',
      en: 'Physical Modalities in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Ηλεκτροθεραπεία, υπέρηχος, διαθερμία και φωτόλουτρο στο εργαστήριο φυσικοθεραπείας Kavour στα Πατήσια, δίπλα στο Γαλάτσι.',
      en: 'Electrotherapy, ultrasound, diathermy and phototherapy at Kavour Physiotherapy in Patisia, next to Galatsi.'
    },
    intro: {
      el: 'Τα φυσικά μέσα αποτελούν αναπόσπαστο μέρος της θεραπευτικής μας προσέγγισης — επιλεγμένα και εφαρμοσμένα με κρίση, πάντα στο πλαίσιο ενός ολοκληρωμένου πλάνου. Χρησιμοποιούμε ηλεκτροθεραπεία, υπέρηχο, διαθερμία και φωτόλουτρο — κάθε μέσο με συγκεκριμένο σκοπό: ανακούφιση, επούλωση και προετοιμασία για ενεργή αποκατάσταση.',
      en: 'Physical modalities are an integral part of our therapeutic approach — selected and applied with clinical judgement, always within a complete recovery plan. We use electrotherapy, ultrasound, diathermy and phototherapy — each modality with a specific purpose: relief, healing and preparation for active rehabilitation.'
    },
    how: {
      el: [
        'Ηλεκτροθεραπεία: ρύθμιση των παραμέτρων των ρευμάτων ανάλογα με τις ανάγκες της πάθησης — για αναλγησία, χαλάρωση μυϊκού σπασμού και ενδυνάμωση ατροφικού μυός.',
        'Υπέρηχος: μεταφορά ηχητικών κυμάτων με στόχο τη μείωση του οιδήματος, του πόνου και της φλεγμονής.',
        'Διαθερμία & φωτόλουτρο: εφαρμογή θερμότητας στην πάσχουσα περιοχή για χαλάρωση μυϊκού σπασμού και άμεση ανακούφιση.'
      ],
      en: [
        'Electrotherapy: current parameters adjusted to your condition — for analgesia, muscle spasm relief and activation of atrophied muscle.',
        'Ultrasound: sound-wave transfer aimed at reducing swelling, pain and inflammation.',
        'Diathermy & phototherapy: heat applied to the affected area for muscle spasm relief and immediate comfort.'
      ]
    },
    helps: {
      el: [
        'Οξύς & χρόνιος πόνος',
        'Οίδημα & φλεγμονή',
        'Μυϊκός σπασμός',
        'Ατροφικός μυς',
        'Μετεγχειρητική φάση',
        'Αθλητικοί τραυματισμοί'
      ],
      en: [
        'Acute and chronic pain',
        'Swelling and inflammation',
        'Muscle spasm',
        'Muscle atrophy',
        'Post-operative phase',
        'Sports injuries'
      ]
    },
    expect: {
      el: [
        {
          title: 'Επιλογή μέσου',
          text: 'Μετά από αξιολόγηση, επιλέγουμε το κατάλληλο φυσικό μέσο — ή συνδυασμό μέσων.'
        },
        {
          title: 'Εφαρμογή',
          text: 'Ενσωματωμένη στη θεραπευτική συνεδρία, με ρύθμιση παραμέτρων ανά πάθηση.'
        },
        {
          title: 'Άμεση ανακούφιση',
          text: 'Μείωση πόνου, οιδήματος και μυϊκού σπασμού — δημιουργώντας χώρο για κίνηση.'
        },
        {
          title: 'Συνέχεια θεραπείας',
          text: 'Τα φυσικά μέσα προετοιμάζουν το σώμα για ενεργή αποκατάσταση και άσκηση.'
        }
      ],
      en: [
        {
          title: 'Modality selection',
          text: 'After assessment, we choose the appropriate modality — or a combination.'
        },
        {
          title: 'Application',
          text: 'Integrated into your treatment session, with parameters tailored to your condition.'
        },
        {
          title: 'Immediate relief',
          text: 'Reduced pain, swelling and muscle spasm — creating space for movement.'
        },
        {
          title: 'Continued care',
          text: 'Modalities prepare the body for active rehabilitation and exercise.'
        }
      ]
    }
  },
  {
    slug: 'foot-pressure-analysis',
    num: '06',
    image: '/assets/services/pelmatografima.jpeg',
    category: { el: '06 — Ανάλυση βάδισης', en: '06 — Gait analysis' },
    title: { el: 'Πελματογράφημα', en: 'Foot Pressure Analysis' },
    tagline: {
      el: 'Ακριβής χαρτογράφηση πίεσης ποδιού για ορθοπεδικά πέλματα και για καλύτερη κίνηση.',
      en: 'Precise foot-pressure mapping for custom orthotics and better movement.'
    },
    format: { el: 'Ανά συνεδρία · ~30 λεπτά', en: 'Per session · ~30 min' },
    durationMin: 30,
    durationMax: 30,
    seoTitle: {
      el: 'Πελματογράφημα Πατήσια | Φυσικοθεραπεία Kavour',
      en: 'Foot Pressure Analysis in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Πελματογράφημα στα Πατήσια — ανάλυση πίεσης ποδιού και ορθοπεδικά πέλματα. Γαλατσίου 3, δίπλα στο Γαλάτσι.',
      en: 'Foot pressure analysis in Patisia — gait mapping and custom orthotics. Galatsiou 3, next to Galatsi.'
    },
    intro: {
      el: 'Το πελματογράφημα είναι η εμβιομηχανική ανάλυση της στατικής και κινητικής ισορροπίας. Με ηλεκτρονικούς αισθητήρες καταμετρούμε τα φορτία στην κάτω επιφάνεια του πέλματος, συλλέγοντας τα απαραίτητα δεδομένα για την αξιολόγηση της στάσης του σώματος. Η ασυμμετρία των φορτίων στα πόδια μπορεί να σηματοδοτεί πλατυποδία ή ιπποποδία — αλλά συχνά συσχετίζεται και με παθήσεις σε γόνατα, ισχία και οσφύ. Όταν κριθεί απαραίτητο, δίνουμε τη δυνατότητα δημιουργίας ειδικών ορθοπεδικών πάτων.',
      en: 'Foot pressure analysis is a biomechanical assessment of static and dynamic balance. Electronic sensors measure load distribution across the sole of the foot, collecting the data needed to evaluate body posture. Asymmetry between the feet may indicate flat feet or high arches — but is often linked to conditions affecting the knees, hips and lower back. When clinically indicated, we can provide custom orthotic insoles.'
    },
    how: {
      el: [
        'Καταμέτρηση φορτίων στην κάτω επιφάνεια του πέλματος με ηλεκτρονικούς αισθητήρες — στατική και δυναμική ανάλυση.',
        'Αξιολόγηση ασυμμετρίας, στάσης σώματος και σχέσης με πόνο σε γόνατα, ισχία και οσφύ.',
        'Ερμηνεία των αποτελεσμάτων και, όταν κριθεί απαραίτητο, δημιουργία ειδικών ορθοπεδικών πάτων.'
      ],
      en: [
        'Load measurement across the sole using electronic sensors — static and dynamic analysis.',
        'Assessment of asymmetry, body posture and links to knee, hip and lumbar pain.',
        'Interpretation of results and, when clinically indicated, creation of custom orthotic insoles.'
      ]
    },
    helps: {
      el: [
        'Πλατυποδία & ιπποποδία',
        'Πόνος γόνατος & ισχίου',
        'Πόνος οσφύς',
        'Ασυμμετρία φορτίου',
        'Αθλητική απόδοση',
        'Προβλήματα βάδισης'
      ],
      en: [
        'Flat feet and high arches',
        'Knee and hip pain',
        'Lower back pain',
        'Load asymmetry',
        'Sports performance',
        'Gait problems'
      ]
    },
    expect: {
      el: [
        {
          title: 'Μέτρηση πίεσης',
          text: 'Στατική και δυναμική ανάλυση με ηλεκτρονικούς αισθητήρες — ακριβής χαρτογράφηση φορτίου.'
        },
        {
          title: 'Αποτελέσματα',
          text: 'Σαφής εικόνα κατανομής πίεσης και ασυμμετρίας μεταξύ των δύο ποδιών.'
        },
        {
          title: 'Ερμηνεία & σύνδεση',
          text: 'Εξηγούμε τι σημαίνουν τα ευρήματα και πώς σχετίζονται με τον πόνο ή τη στάση σας.'
        },
        {
          title: 'Λύση',
          text: 'Όταν χρειάζεται, δημιουργούμε ειδικά ορθοπεδικά πέλματα — προσαρμοσμένα στα πόδια σας.'
        }
      ],
      en: [
        {
          title: 'Pressure measurement',
          text: 'Static and dynamic analysis with electronic sensors — precise load mapping.'
        },
        {
          title: 'Results',
          text: 'A clear picture of pressure distribution and asymmetry between both feet.'
        },
        {
          title: 'Interpretation',
          text: 'We explain what the findings mean and how they relate to your pain or posture.'
        },
        {
          title: 'Solution',
          text: 'When needed, we create custom orthotic insoles — tailored to your feet.'
        }
      ]
    }
  },
  {
    slug: 'manual-therapy',
    num: '07',
    image: '',
    category: { el: '07 — Χειροπρακτική φροντίδα', en: '07 — Hands-on care' },
    title: { el: 'Χειροπρακτική', en: 'Manual Therapy' },
    tagline: {
      el: 'Χέρια που ακούν το σώμα — κινητοποίηση, μαλακοί ιστοί και σαφής κατεύθυνση.',
      en: 'Hands that listen to the body — mobilisation, soft tissue and a clear direction.'
    },
    format: { el: 'Ανά συνεδρία', en: 'Per session' },
    seoTitle: {
      el: 'Χειροπρακτική Πατήσια | Manual Therapy | Kavour',
      en: 'Manual Therapy in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Χειροπρακτική φυσικοθεραπεία στα Πατήσια και το Γαλάτσι. Κινητοποίηση αρθρώσεων και μαλακών ιστών, μετά από αξιολόγηση, στο Kavour.',
      en: 'Manual physiotherapy in Patisia and Galatsi. Joint and soft-tissue mobilisation after assessment, at Kavour.'
    },
    intro: {
      el: 'Η χειροπρακτική είναι η βάση της φροντίδας μας: στοχευμένες τεχνικές με τα χέρια για να αποκαταστήσουμε κίνηση, να μειώσουμε τον πόνο και να ετοιμάσουμε τον ιστό για ενεργή αποκατάσταση. Εφαρμόζουμε κινητοποίηση αρθρώσεων, τεχνικές μαλακών ιστών και μυοπεριτονιακή απελευθέρωση — πάντα μετά από κλινική αξιολόγηση και ποτέ ως αυτόματο πρωτόκολλο. Στόχος δεν είναι μόνο η στιγμιαία ανακούφιση, αλλά μια άρθρωση και ένας ιστός που ξαναδουλεύουν σωστά.',
      en: 'Manual therapy is the foundation of our care: targeted hands-on techniques to restore movement, ease pain and prepare tissue for active rehabilitation. We use joint mobilisation, soft-tissue work and myofascial release — always after clinical assessment, never as a generic protocol. The aim is not a moment of relief, but a joint and tissue that work again as they should.'
    },
    how: {
      el: [
        'Αξιολογούμε κίνηση, ευαισθησία και περιορισμό — και επιλέγουμε την τεχνική που ταιριάζει στο πρόβλημά σας, όχι σε ένα έτοιμο σχήμα.',
        'Εφαρμόζουμε κινητοποίηση και εργασία μαλακών ιστών με έλεγχο και σαφή σκοπό: χώρος στην άρθρωση, λιγότερος πόνος, καλύτερη ποιότητα κίνησης.',
        'Η χειροπρακτική δεν στέκεται μόνη της. Συνδέεται με άσκηση και πρόληψη, ώστε αυτό που κερδίζουμε στο κρεβάτι να κρατά στην καθημερινότητα.'
      ],
      en: [
        'We assess movement, sensitivity and restriction — then choose the technique that fits your problem, not a ready-made template.',
        'We apply mobilisation and soft-tissue work with control and a clear purpose: space in the joint, less pain, better quality of movement.',
        'Manual therapy never stands alone. It is paired with exercise and prevention, so what we gain on the table holds up in daily life.'
      ]
    },
    helps: {
      el: [
        'Αυχενικός & οσφυϊκός πόνος',
        'Δυσκαμψία αρθρώσεων',
        'Μυοπεριτονιακός πόνος',
        'Αθλητικές κακώσεις',
        'Μετεγχειρητική δυσκαμψία',
        'Περιορισμένο εύρος κίνησης'
      ],
      en: [
        'Neck and lower-back pain',
        'Joint stiffness',
        'Myofascial pain',
        'Sports injuries',
        'Post-operative stiffness',
        'Limited range of motion'
      ]
    },
    expect: {
      el: [
        {
          title: 'Κλινική εικόνα',
          text: 'Εξετάζουμε πώς κινείστε και πού «κολλάει» το σώμα — πριν ακουμπήσουμε οτιδήποτε.'
        },
        {
          title: 'Στοχευμένη εφαρμογή',
          text: 'Κινητοποίηση και τεχνικές μαλακών ιστών με σαφή σκοπό, προσαρμοσμένες στην αντοχή σας.'
        },
        {
          title: 'Άμεση επανεκτίμηση',
          text: 'Ελέγχουμε κίνηση και σύμπτωμα μετά την εφαρμογή — ώστε να ξέρουμε τι άλλαξε.'
        },
        {
          title: 'Σύνδεση με το πλάνο',
          text: 'Η χειροπρακτική ανοίγει τον δρόμο. Η άσκηση και η πρόληψη τον κρατούν ανοιχτό.'
        }
      ],
      en: [
        {
          title: 'Clinical picture',
          text: 'We examine how you move and where the body is stuck — before we put hands on anything.'
        },
        {
          title: 'Targeted application',
          text: 'Mobilisation and soft-tissue techniques with a clear purpose, adjusted to your tolerance.'
        },
        {
          title: 'Immediate re-check',
          text: 'We reassess movement and symptoms after treatment — so we know what changed.'
        },
        {
          title: 'Linked to the plan',
          text: 'Manual therapy opens the path. Exercise and prevention keep it open.'
        }
      ]
    }
  },
  {
    slug: 'biomedical-acupuncture',
    num: '08',
    image: '',
    category: { el: '08 — Βελονισμός', en: '08 — Needling' },
    title: { el: 'Βιοϊατρικός Βελονισμός', en: 'Biomedical Acupuncture' },
    tagline: {
      el: 'Λεπτές βελόνες, κλινική λογική — για πόνο, μυϊκό τόνο και trigger points.',
      en: 'Fine needles, clinical reasoning — for pain, muscle tone and trigger points.'
    },
    format: { el: 'Ανά συνεδρία', en: 'Per session' },
    seoTitle: {
      el: 'Βιοϊατρικός Βελονισμός Πατήσια | Kavour',
      en: 'Biomedical Acupuncture in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Βιοϊατρικός βελονισμός στα Πατήσια και το Γαλάτσι. Φυσικοθεραπευτική προσέγγιση για μυοπεριτονιακό πόνο, trigger points και χρόνιο πόνο.',
      en: 'Biomedical acupuncture in Patisia and Galatsi. A physiotherapy approach to myofascial pain, trigger points and chronic pain.'
    },
    intro: {
      el: 'Ο βιοϊατρικός βελονισμός είναι μια τεκμηριωμένη, δυτικού τύπου προσέγγιση — όχι παραδοσιακή κινεζική ιατρική. Χρησιμοποιούμε λεπτές βελόνες σε μυοπεριτονιακά σημεία, trigger points και περιοχές που υποδεικνύει η κλινική εξέταση, με στόχο τη ρύθμιση του πόνου, τη μείωση του μυϊκού σπασμού και τη βελτίωση της τοπικής κυκλοφορίας. Επιλέγεται μετά από αξιολόγηση και εντάσσεται στο συνολικό πλάνο αποκατάστασης — δίπλα στη χειροπρακτική φροντίδα και την άσκηση.',
      en: 'Biomedical acupuncture is an evidence-informed, Western approach — not traditional Chinese medicine. We place fine needles at myofascial points, trigger points and sites indicated by clinical examination, to modulate pain, reduce muscle spasm and improve local circulation. It is chosen after assessment and built into the full recovery plan — alongside manual therapy and exercise.'
    },
    how: {
      el: [
        'Εντοπίζουμε τα σημεία που σχετίζονται με τον πόνο και τον περιορισμό σας — με βάση την εξέταση, όχι έναν σταθερό χάρτη.',
        'Εφαρμόζουμε λεπτές βελόνες με ακρίβεια και έλεγχο. Εξηγούμε τι κάνουμε και τι να περιμένετε σε κάθε βήμα.',
        'Ο βελονισμός συμπληρώνει, δεν αντικαθιστά. Συνδυάζεται με κίνηση και χειροπρακτική φροντίδα ώστε το αποτέλεσμα να κρατά.'
      ],
      en: [
        'We identify the points linked to your pain and restriction — from examination, not a fixed map.',
        'We place fine needles with precision and control. We explain what we are doing and what to expect at each step.',
        'Acupuncture complements, it does not replace. It is combined with movement and manual care so the result lasts.'
      ]
    },
    helps: {
      el: [
        'Trigger points',
        'Μυοπεριτονιακός πόνος',
        'Μυϊκός σπασμός',
        'Τενοντοπάθειες',
        'Κεφαλαλγία τάσης',
        'Χρόνιος μυοσκελετικός πόνος'
      ],
      en: [
        'Trigger points',
        'Myofascial pain',
        'Muscle spasm',
        'Tendinopathy',
        'Tension headache',
        'Chronic musculoskeletal pain'
      ]
    },
    expect: {
      el: [
        {
          title: 'Κλινική επιλογή',
          text: 'Αποφασίζουμε αν ο βελονισμός έχει θέση στο δικό σας πρόβλημα — και πού ακριβώς.'
        },
        {
          title: 'Στοχευμένη εφαρμογή',
          text: 'Λεπτές βελόνες σε επιλεγμένα σημεία, με σαφή εξήγηση πριν και κατά τη διάρκεια.'
        },
        {
          title: 'Αντίδραση του ιστού',
          text: 'Παρακολουθούμε τόνο, πόνο και άνεση. Προσαρμόζουμε αν χρειάζεται.'
        },
        {
          title: 'Μέσα στο πλάνο',
          text: 'Η συνεδρία δένει με χειροπρακτική φροντίδα και άσκηση — όχι ως μεμονωμένο γεγονός.'
        }
      ],
      en: [
        {
          title: 'Clinical choice',
          text: 'We decide whether acupuncture belongs in your case — and exactly where.'
        },
        {
          title: 'Targeted application',
          text: 'Fine needles at selected sites, with a clear explanation before and during treatment.'
        },
        {
          title: 'Tissue response',
          text: 'We watch tone, pain and comfort, and adjust if needed.'
        },
        {
          title: 'Inside the plan',
          text: 'The session is tied to manual care and exercise — never a stand-alone event.'
        }
      ]
    }
  },
  {
    slug: 'cryo-t-shock',
    num: '09',
    image: '',
    category: { el: '09 — Κρυοθεραπεία', en: '09 — Cryotherapy' },
    title: { el: 'Cryo T-Shock', en: 'Cryo T-Shock Therapy' },
    tagline: {
      el: 'Θερμικό σοκ ψυχρού και θερμού για φλεγμονή, οίδημα και γρήγορη ανακούφιση.',
      en: 'Thermal shock of cold and heat for inflammation, swelling and fast relief.'
    },
    format: { el: 'Ανά συνεδρία', en: 'Per session' },
    seoTitle: {
      el: 'Cryo T-Shock Πατήσια | Κρυοθεραπεία | Kavour',
      en: 'Cryo T-Shock Therapy in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Cryo T-Shock στα Πατήσια και το Γαλάτσι. Θερμικό σοκ για φλεγμονή, οίδημα και μυοσκελετικό πόνο, ενταγμένο στο πλάνο φυσικοθεραπείας.',
      en: 'Cryo T-Shock in Patisia and Galatsi. Thermal shock for inflammation, swelling and musculoskeletal pain, built into your physiotherapy plan.'
    },
    intro: {
      el: 'Το Cryo T-Shock είναι θεραπεία θερμικού σοκ: εναλλάσσει ελεγχόμενα ψυχρό και θερμό ερέθισμα στην πάσχουσα περιοχή. Η απότομη αλλαγή θερμοκρασίας βοηθά στη μείωση φλεγμονής και οιδήματος, στην ανακούφιση από πόνο και στην αποκατάσταση της μικροκυκλοφορίας — χωρίς να αντικαθιστά την αξιολόγηση ή την ενεργή αποκατάσταση. Την επιλέγουμε όταν ο ιστός χρειάζεται γρήγορη αποσυμφόρηση και χώρο για να κινηθεί ξανά με ασφάλεια.',
      en: 'Cryo T-Shock is thermal-shock therapy: a controlled alternation of cold and heat on the affected area. The rapid temperature change helps reduce inflammation and swelling, ease pain and restore microcirculation — without replacing assessment or active rehabilitation. We choose it when tissue needs fast decompression and room to move safely again.'
    },
    how: {
      el: [
        'Αξιολογούμε αν η περιοχή αντέχει και ωφελείται από θερμικό σοκ — οξύ οίδημα, φλεγμονή ή επιμένοντα πόνο.',
        'Εφαρμόζουμε εναλλαγές ψυχρού και θερμού με ρύθμιση έντασης ανά ιστό και ανά φάση αποκατάστασης.',
        'Μετά την εφαρμογή, προχωράμε σε κίνηση ή χειροπρακτική φροντίδα όσο ο ιστός είναι πιο ήρεμος και δεκτικός.'
      ],
      en: [
        'We assess whether the area can tolerate and benefit from thermal shock — acute swelling, inflammation or lingering pain.',
        'We apply cold–heat cycles with intensity set to the tissue and the phase of recovery.',
        'After application, we move into exercise or manual care while the tissue is calmer and more receptive.'
      ]
    },
    helps: {
      el: [
        'Οξύ οίδημα',
        'Φλεγμονή μαλακών ιστών',
        'Μυοσκελετικός πόνος',
        'Αθλητική αποκατάσταση',
        'Μετεγχειρητική φάση',
        'Μυϊκός κόπος'
      ],
      en: [
        'Acute swelling',
        'Soft-tissue inflammation',
        'Musculoskeletal pain',
        'Sports recovery',
        'Post-operative phase',
        'Muscle fatigue'
      ]
    },
    expect: {
      el: [
        {
          title: 'Έλεγχος ένδειξης',
          text: 'Βεβαιωνόμαστε ότι το θερμικό σοκ ταιριάζει στην πάθηση και στη φάση που βρίσκεστε.'
        },
        {
          title: 'Εφαρμογή T-Shock',
          text: 'Ελεγχόμενες εναλλαγές ψυχρού και θερμού στην περιοχή — σύντομες, στοχευμένες.'
        },
        {
          title: 'Αποσυμφόρηση',
          text: 'Στόχος είναι λιγότερο οίδημα και πόνος, ώστε να ανοίξει χώρος για κίνηση.'
        },
        {
          title: 'Επόμενο βήμα',
          text: 'Η θεραπεία δένει με το υπόλοιπο πλάνο — άσκηση, χειροπρακτική ή φυσικά μέσα.'
        }
      ],
      en: [
        {
          title: 'Indication check',
          text: 'We confirm that thermal shock fits your condition and the phase you are in.'
        },
        {
          title: 'T-Shock application',
          text: 'Controlled cold–heat cycles on the area — short and targeted.'
        },
        {
          title: 'Decompression',
          text: 'The aim is less swelling and pain, so there is room to move.'
        },
        {
          title: 'Next step',
          text: 'Treatment is tied to the rest of the plan — exercise, manual care or modalities.'
        }
      ]
    }
  },
  {
    slug: 'magnetic-wave-therapy',
    num: '10',
    image: '',
    category: { el: '10 — Μαγνητοθεραπεία', en: '10 — Magnetotherapy' },
    title: { el: 'Θεραπεία Μαγνητικών Κυμάτων', en: 'Magnetic Wave Therapy' },
    tagline: {
      el: 'Παλλόμενο μαγνητικό πεδίο, χωρίς επαφή — για πόνο, κυκλοφορία και επούλωση ιστού.',
      en: 'A pulsed magnetic field, without contact — for pain, circulation and tissue healing.'
    },
    format: { el: 'Ανά συνεδρία', en: 'Per session' },
    seoTitle: {
      el: 'Μαγνητικά Κύματα Πατήσια | Μαγνητοθεραπεία | Kavour',
      en: 'Magnetic Wave Therapy in Patisia | Kavour Physio'
    },
    seoDesc: {
      el: 'Θεραπεία μαγνητικών κυμάτων στα Πατήσια και το Γαλάτσι. Παλλόμενο μαγνητικό πεδίο για μυοσκελετικό πόνο, φλεγμονή και επούλωση — στο Kavour.',
      en: 'Magnetic wave therapy in Patisia and Galatsi. A pulsed magnetic field for musculoskeletal pain, inflammation and healing — at Kavour.'
    },
    intro: {
      el: 'Η θεραπεία μαγνητικών κυμάτων χρησιμοποιεί παλλόμενο ηλεκτρομαγνητικό πεδίο στην πάσχουσα περιοχή — χωρίς βελόνα και χωρίς μηχανική πίεση. Στοχεύει στη μείωση του πόνου, στη βελτίωση της μικροκυκλοφορίας και στην υποστήριξη της επούλωσης μαλακών ιστών και αρθρώσεων. Είναι άνετη, μη επεμβατική και επιλέγεται μετά από αξιολόγηση, ως μέρος ενός ολοκληρωμένου πλάνου — δίπλα στη χειροπρακτική φροντίδα και την ενεργή αποκατάσταση, ποτέ στη θέση τους.',
      en: 'Magnetic wave therapy uses a pulsed electromagnetic field on the affected area — no needle, no mechanical pressure. It aims to reduce pain, improve microcirculation and support healing of soft tissue and joints. It is comfortable, non-invasive and chosen after assessment, as part of a complete plan — alongside manual care and active rehabilitation, never instead of them.'
    },
    how: {
      el: [
        'Καθορίζουμε αν το μαγνητικό πεδίο έχει θέση στην πάθησή σας — πόνος, φλεγμονή, δυσκαμψία ή φάση επούλωσης.',
        'Εφαρμόζουμε το πεδίο στην περιοχή χωρίς επαφή που ενοχλεί. Οι παράμετροι ρυθμίζονται ανά περίπτωση.',
        'Μετά την εφαρμογή, αξιοποιούμε την ηρεμία του ιστού: κίνηση, χειροπρακτική ή το επόμενο βήμα του πλάνου.'
      ],
      en: [
        'We decide whether a magnetic field belongs in your case — pain, inflammation, stiffness or a healing phase.',
        'We apply the field to the area without uncomfortable contact. Parameters are set to your case.',
        'After application we use the quieter tissue: movement, manual care, or the next step in the plan.'
      ]
    },
    helps: {
      el: [
        'Χρόνιος μυοσκελετικός πόνος',
        'Οστεοαρθρίτιδα',
        'Φλεγμονή αρθρώσεων',
        'Δυσκαμψία',
        'Υποστήριξη επούλωσης',
        'Πόνος χωρίς αντοχή στην πίεση'
      ],
      en: [
        'Chronic musculoskeletal pain',
        'Osteoarthritis',
        'Joint inflammation',
        'Stiffness',
        'Healing support',
        'Pain that does not tolerate pressure'
      ]
    },
    expect: {
      el: [
        {
          title: 'Επιλογή ένδειξης',
          text: 'Εξετάζουμε αν τα μαγνητικά κύματα προσφέρουν κάτι συγκεκριμένο στη δική σας περίπτωση.'
        },
        {
          title: 'Εφαρμογή πεδίου',
          text: 'Άνετη, μη επεμβατική συνεδρία — χωρίς βελόνα και χωρίς πίεση στην περιοχή.'
        },
        {
          title: 'Ανταπόκριση',
          text: 'Αξιολογούμε πόνο και άνεση. Προσαρμόζουμε τις παραμέτρους στην πορεία.'
        },
        {
          title: 'Μέρος του πλάνου',
          text: 'Η μαγνητοθεραπεία υποστηρίζει την αποκατάσταση. Δεν την αντικαθιστά.'
        }
      ],
      en: [
        {
          title: 'Indication',
          text: 'We examine whether magnetic waves offer something specific in your case.'
        },
        {
          title: 'Field application',
          text: 'A comfortable, non-invasive session — no needle and no pressure on the area.'
        },
        {
          title: 'Response',
          text: 'We assess pain and comfort, and adjust parameters as we go.'
        },
        {
          title: 'Part of the plan',
          text: 'Magnetotherapy supports rehabilitation. It does not replace it.'
        }
      ]
    }
  }
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getOtherServices(current: ServiceSlug, count = 3): Service[] {
  return services.filter((s) => s.slug !== current).slice(0, count);
}

export const serviceCount = services.length;
export const serviceCountLabel = String(services.length).padStart(2, '0');
