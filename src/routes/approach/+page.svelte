<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import CtaBand from '$lib/components/ui/CtaBand.svelte';
  import HeroSecondary from '$lib/components/ui/HeroSecondary.svelte';
  import SeoHead from '$lib/components/seo/SeoHead.svelte';
  import { breadcrumbSchema } from '$lib/seo/schema';
  import { lang } from '$lib/stores/lang';
  import { t, pick } from '$lib/i18n';

  const methods = [
    {
      kicker: { el: 'Κατανόηση του προβλήματος', en: 'Understand the problem' },
      title: { el: 'Αξιολόγηση', en: 'Assess' },
      lead: { el: 'Ακούμε, εξετάζουμε και εντοπίζουμε τι σας κρατά πίσω.', en: "We listen, examine and identify exactly what's holding you back." },
      detail: { el: 'Η αξιολόγηση διαρκεί 15–20 λεπτά — ιστορικό, κλινικές δοκιμές και κίνηση.', en: 'Assessment is 15–20 minutes: history, clinical tests and a movement screen.' },
      chips: { el: ['Ιστορικό & στόχοι', 'Κίνηση', 'Σαφής διάγνωση'], en: ['History & goals', 'Movement screen', 'Clear diagnosis'] }
    },
    {
      kicker: { el: 'Ηρεμία', en: 'Calm it down' },
      title: { el: 'Θεραπεία', en: 'Treat' },
      lead: { el: 'Χειροπρακτική φροντίδα και τεχνολογία για πόνο και φλεγμονή.', en: 'Hands-on care and technology to relieve pain and reduce inflammation.' },
      detail: { el: 'Χειροπρακτική φροντίδα, βιοϊατρικός βελονισμός, Tecar, Cryo T-Shock, μαγνητικά κύματα και φυσικά μέσα — δημιουργώντας χώρο για αποκατάσταση.', en: 'Manual therapy, biomedical acupuncture, Tecar, Cryo T-Shock, magnetic waves and physical modalities — easing pain to create space for rebuilding.' },
      chips: { el: ['Χειροπρακτική', 'Βελονισμός & Tecar', 'Cryo T-Shock'], en: ['Manual therapy', 'Acupuncture & Tecar', 'Cryo T-Shock'] }
    },
    {
      kicker: { el: 'Αναδόμηση', en: 'Build it back' },
      title: { el: 'Ενδυνάμωση', en: 'Strengthen' },
      lead: { el: 'Καθοδηγούμενη άσκηση που αποκαθιστά ικανότητα και σίγουρη κίνηση.', en: 'Guided exercise that rebuilds capacity and restores confident movement.' },
      detail: { el: 'Προοδευτική άσκηση — ατομικά ή Clinical Pilates 1 ώρα, ομάδες 1–2, δύο φορές την εβδομάδα.', en: 'Progressive exercise — one-to-one or Clinical Pilates (1 hour, groups of 1–2, twice a week).' },
      chips: { el: ['Θεραπευτική άσκηση', 'Clinical Pilates', 'Πρόγραμμα σπιτιού'], en: ['Therapeutic exercise', 'Clinical Pilates', 'Home programme'] }
    },
    {
      kicker: { el: 'Μακροπρόθεσμα', en: 'Keep it from returning' },
      title: { el: 'Πρόληψη', en: 'Prevent' },
      lead: {
        el: 'Εκπαίδευση, επιστροφή στην καθημερινότητα και συνήθειες που σας κρατούν καλά.',
        en: 'Education, return to daily life, and habits that keep you well long after you leave us.'
      },
      detail: {
        el: 'Εξηγούμε γιατί συνέβη, πώς να επιστρέψετε στην καθημερινότητά σας και πώς να κινείστε ώστε να μην επιστρέψει.',
        en: "We explain why it happened, how to return to daily life, and how to move so it doesn't return."
      },
      chips: {
        el: ['Εκπαίδευση', 'Επιστροφή στην καθημερινότητα', 'Συνήθειες κίνησης'],
        en: ['Education', 'Return to daily life', 'Movement habits']
      }
    }
  ];

  const principles = [
    { t: { el: 'Αιτία πάνω από σύμπτωμα', en: 'Cause over symptom' }, p: { el: 'Ο πόνος είναι σήμα, όχι το πρόβλημα. Αναζητούμε την πηγή του, ώστε η ανακούφιση να διαρκεί.', en: 'Pain is a signal, not the problem. We trace it back to its source so relief lasts.' } },
    { t: { el: 'Η κίνηση είναι φάρμακο', en: 'Movement is medicine' }, p: { el: 'Η ενεργή αποκατάσταση κάνει ό,τι η ανάπαυση δεν μπορεί.', en: 'Active rehabilitation does what rest alone cannot — motion is the key to lasting recovery.' } },
    { t: { el: 'Τεκμηρίωση & τεχνολογία', en: 'Evidence & technology' }, p: { el: 'Επικυρωμένες μέθοδοι με σύγχρονο εξοπλισμό — ποτέ αυτόματα.', en: 'Validated clinical methods, supported by modern equipment, applied with judgement.' } },
    { t: { el: 'Εσείς στο κέντρο', en: 'You, in the centre' }, p: { el: 'Κάθε πλάνο γύρω από τους στόχους σας. Το κατανοείτε και το «κατέχετε».', en: 'Every plan is built around your goals. You understand it, and you own it.' } }
  ];
</script>

<SeoHead
  title={$t('approach_meta_title')}
  description={$t('approach_meta_desc')}
  path="/approach"
  jsonLd={breadcrumbSchema([
    { name: $t('home'), path: '/' },
    { name: $t('approach_breadcrumb'), path: '/approach' }
  ])}
/>

<section class="ap-hero">
  <div class="wrap">
    <nav class="breadcrumb reveal" use:reveal aria-label={$t('breadcrumb_aria')}>
      <a href="/">{$t('home')}</a><span class="sep">/</span>
      <span class="here">{$t('approach_breadcrumb')}</span>
    </nav>
    <span class="eyebrow reveal" use:reveal>{$t('approach_eyebrow')}</span>
    <h1 class="reveal" use:reveal>
      {$t('approach_h1')} <span class="accent-word">{$t('approach_h1_accent')}</span> {$t('approach_h1_end')}
    </h1>
    <HeroSecondary text={$t('approach_greek')} />
    <p class="ap-hero-lead reveal" use:reveal>{$t('approach_lead')}</p>
  </div>
</section>

<section class="section ap-statement">
  <div class="wrap">
    <div class="s-label reveal" use:reveal>
      <span class="section-num">{$t('approach_why_num')}</span>
      <span class="eyebrow">{$t('approach_why_eyebrow')}</span>
    </div>
    <div class="reveal" use:reveal>
      <blockquote>
        {$t('approach_quote')} <span class="accent-word">{$t('approach_quote_accent')}</span>
      </blockquote>
      <p class="s-sign">{$t('phil_sig')}</p>
    </div>
  </div>
</section>

<section class="section method">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('approach_method_num')}</span>
      <h2>{@html $t('appr_h2').replace('\n', '<br>')}</h2>
    </div>
    <div class="method-list">
      {#each methods as m, i}
        <div class="method-row reveal" use:reveal>
          <div class="m-index">{String(i + 1).padStart(2, '0')}</div>
          <div class="m-body">
            <span class="m-kicker">{$pick(m.kicker)}</span>
            <h3>{$pick(m.title)}</h3>
            <p class="m-lead">{$pick(m.lead)}</p>
            <p class="m-detail">{$pick(m.detail)}</p>
            <div class="m-meta">
              {#each m.chips[$lang] as chip}
                <span class="chip">{chip}</span>
              {/each}
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="section principles">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="eyebrow">{$t('approach_principles_eyebrow')}</span>
      <h2>{$t('approach_principles_h2')}</h2>
    </div>
    <div class="principles-grid">
      {#each principles as p, i}
        <div class="principle reveal" use:reveal>
          <span class="p-num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{$pick(p.t)}</h3>
          <p>{$pick(p.p)}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<CtaBand ghost="heal" title={$t('approach_cta_h2')} text={$t('approach_cta_p')} />
