export type ServiceSlug =
  | 'physiotherapy-assessment'
  | 'therapeutic-exercise'
  | 'clinical-pilates'
  | 'tecar-shockwave'
  | 'physical-modalities'
  | 'foot-pressure-analysis';

export interface Service {
  slug: ServiceSlug;
  num: string;
  image: string;
  category: { el: string; en: string };
  title: { el: string; en: string };
  tagline: { el: string; en: string };
  format: { el: string; en: string };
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
    format: { el: 'Ανά συνεδρία · 45–60 λεπτά', en: 'Per session · 45–60 min' },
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
    format: { el: 'Ανά συνεδρία · 30–45 λεπτά', en: 'Per session · 30–45 min' },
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
      el: 'Μικρές ομάδες 3–4 ατόμων για ελεγχόμενη, επιβλεπόμενη αποκατάσταση.',
      en: 'Small, guided groups of 3–4 for controlled, supervised rehabilitation.'
    },
    format: { el: 'Καθημερινά · ομάδες 3–4', en: 'Daily · groups of 3–4' },
    intro: {
      el: 'Το Clinical Pilates είναι μέθοδος ομαδικής εκγύμνασης (3–4 άτομα) που ενδυναμώνει το μυοσκελετικό σύστημα, βελτιώνει την ελαστικότητα των αρθρώσεων, συντονίζει την αναπνοή, διορθώνει τη στάση του σώματος και την ισορροπία, βοηθά στην αποβολή άγχους και στρες και αυξάνει την κυκλοφορία του αίματος. Απευθύνεται σε όλους, ανεξαρτήτως φύλου και ηλικίας — ως μέσο αποκατάστασης και πρόληψης τραυματισμών.',
      en: 'Clinical Pilates is a guided group method (three to four people) that strengthens the musculoskeletal system, improves joint mobility, coordinates breathing, corrects posture and balance, helps release stress and increases blood circulation. It is suitable for everyone, regardless of age or gender — both as rehabilitation and injury prevention.'
    },
    how: {
      el: [
        'Ομαδικές συνεδρίες 3–4 ατόμων, πάντα υπό την επίβλεψη φυσικοθεραπευτή.',
        'Ενδυνάμωση, ευελιξία, έλεγχος πυρήνα, ισορροπία και αναπνοή σε ελεγχόμενο περιβάλλον.',
        'Ασκήσεις προσαρμοσμένες στο επίπεδο και στις ανάγκες κάθε συμμετέχοντα — αποκατάσταση και πρόληψη.'
      ],
      en: [
        'Small groups of three to four, always supervised by a physiotherapist.',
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
          text: '3–4 άτομα ανά συνεδρία — αρκετή προσοχή για κάθε κίνηση.'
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
          text: 'Καθημερινές συνεδρίες στο εργαστήριο — για σταθερή, βιώσιμη πρόοδο.'
        }
      ],
      en: [
        {
          title: 'Small group',
          text: 'Three to four people per session — enough attention for every movement.'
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
          text: 'Daily sessions in the lab — for steady, sustainable progress.'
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
      el: 'Ακριβής χαρτογράφηση πίεσης ποδιού για ορθοπεδικά πέλματα και καλύτερη κίνηση.',
      en: 'Precise foot-pressure mapping for custom orthotics and better movement.'
    },
    format: { el: 'Ανά συνεδρία · ~30 λεπτά', en: 'Per session · ~30 min' },
    intro: {
      el: 'Το πελματογράφημα είναι η εμβιομηχανική ανάλυση της στατικής και κινητικής ισορροπίας. Με ηλεκτρονικούς αισθητήρες καταμετρούμε τους φορτίους στην κάτω επιφάνεια του πέλματος, συλλέγοντας τα απαραίτητα δεδομένα για την αξιολόγηση της στάσης του σώματος. Η ασυμμετρία των φορτίων στα πόδια μπορεί να σηματοδοτεί πλατυποδία ή ιπποποδία — αλλά συχνά συσχετίζεται και με παθήσεις σε γόνατα, ισχία και οσφύ. Όταν κριθεί απαραίτητο, δίνουμε τη δυνατότητα δημιουργίας ειδικών ορθοπεδικών πάτων.',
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
  }
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getOtherServices(current: ServiceSlug, count = 3): Service[] {
  return services.filter((s) => s.slug !== current).slice(0, count);
}
