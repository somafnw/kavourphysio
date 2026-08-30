<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import CtaBand from '$lib/components/ui/CtaBand.svelte';
  import GallerySection from '$lib/components/about/GallerySection.svelte';
  import HeroSecondary from '$lib/components/ui/HeroSecondary.svelte';
  import SeoHead from '$lib/components/seo/SeoHead.svelte';
  import { breadcrumbSchema } from '$lib/seo/schema';
  import { t, pick } from '$lib/i18n';

  const timeline = [
    {
      year: '1987',
      sub: { el: 'Αύγουστος', en: 'August' },
      title: { el: 'Η αρχή', en: 'The beginning' },
      text: {
        el: 'Ο Θεόδωρος Κavour ανοίγει το αρχικό εργαστήριο φυσικοθεραπείας, θέτοντας τις βάσεις που εξακολουθούν να στηρίζουν το εργαστήριο.',
        en: 'Theodoros Kavour opens the original physiotherapy lab, laying the foundations the practice still stands on today.'
      }
    },
    {
      year: '2015',
      sub: { el: 'Νέα γενιά', en: 'A new generation' },
      title: { el: 'Στα βήματά του', en: 'Following in his footsteps' },
      text: {
        el: 'Εμπνευσμένος από τον πατέρα του, ο Δημήτρης Κavour επιλέγει τον ίδιο δρόμο και συνεχίζει δίπλα στον Θεόδωρο.',
        en: 'Inspired by his father, Dimitris Kavour chooses the same path and continues working side by side with Theodoros.'
      }
    },
    {
      year: '2019',
      sub: { el: '21 Ιουνίου', en: '21 June' },
      title: { el: 'Το δικό του εργαστήριο', en: 'A lab of his own' },
      text: {
        el: 'Ο Δημήτρης ανοίγει το σύγχρονο εργαστήριό του στη Γαλατσίου 3, Πατήσια — εξελίσσοντας τη δουλειά της οικογένειας.',
        en: 'Dimitris opens his own modern physiotherapy lab at Galatsiou 3, Patisia — evolving the family work while keeping its principles intact.'
      }
    },
    {
      year: { el: 'Σήμερα', en: 'Today' },
      sub: { el: 'Η οικογένεια', en: 'The family' },
      title: { el: 'Μαζί', en: 'Together' },
      text: {
        el: 'Ο Δημήτρης και η αδελφή του, η Ήρια Καβούρ, συνεχίζουν μαζί την οικογενειακή πρακτική στα Πατήσια. Χειροπρακτική φροντίδα, σύγχρονη τεχνολογία και ενεργή αποκατάσταση.',
        en: 'Dimitris and his sister, Iria Kavour, continue the family practice together in Patisia. They work side by side — hands-on care, modern technology and active rehabilitation.'
      }
    }
  ];
</script>

<SeoHead
  title={$t('about_meta_title')}
  description={$t('about_meta_desc')}
  path="/about"
  jsonLd={breadcrumbSchema([
    { name: $t('home'), path: '/' },
    { name: $t('about_breadcrumb'), path: '/about' }
  ])}
/>

<section class="ap-hero">
  <svg class="ap-hero-lineart" viewBox="0 0 400 600" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="300" cy="120" r="60" stroke="#D98B5F" stroke-width="1.1" opacity=".5"/>
  </svg>
  <div class="wrap">
    <nav class="breadcrumb reveal" use:reveal aria-label={$t('breadcrumb_aria')}>
      <a href="/">{$t('home')}</a><span class="sep">/</span>
      <span class="here">{$t('about_breadcrumb')}</span>
    </nav>
    <span class="eyebrow reveal" use:reveal>{$t('about_eyebrow')}</span>
    <h1 class="reveal" use:reveal>
      {$t('about_h1')} <span class="accent-word">{$t('about_h1_accent')}</span>
    </h1>
    <HeroSecondary text={$t('about_greek')} />
    <p class="ap-hero-lead reveal" use:reveal>{$t('about_lead')}</p>
  </div>
</section>

<section class="section about-purpose">
  <div class="wrap">
    <div class="purpose-visual reveal" use:reveal>
      <img src="/assets/kavour.jpeg" alt={$t('about_purpose_image_alt')} loading="lazy" />
    </div>
    <div class="purpose-content">
      <div class="p-label reveal" use:reveal>
        <span class="section-num">{$t('about_purpose_num')}</span>
        <span class="eyebrow">{$t('about_purpose_eyebrow')}</span>
      </div>
      <div class="reveal" use:reveal>
        <p class="p-lead">
          {$t('about_purpose_lead')} <span class="accent-word">{$t('about_purpose_accent')}</span>
        </p>
        <div class="p-body">
          <p>{$t('about_purpose_p1')}</p>
          <p>{$t('about_purpose_p2')}</p>
        </div>
        <div class="about-facts">
          <div class="f"><span class="v">{$t('about_fact_since')}</span><span class="k">{$t('about_fact_since_k')}</span></div>
          <div class="f"><span class="v">{$t('about_fact_gen')}</span><span class="k">{$t('about_fact_gen_k')}</span></div>
          <div class="f"><span class="v">{$t('about_fact_eopyy')}</span><span class="k">{$t('about_fact_eopyy_k')}</span></div>
          <div class="f"><span class="v">{$t('about_fact_loc')}</span><span class="k">{$t('about_fact_loc_k')}</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section story">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('about_story_num')}</span>
      <h2>{$t('about_story_h2')}</h2>
    </div>
    <div class="timeline">
      {#each timeline as item}
        <div class="tl-item reveal" use:reveal>
          <div class="tl-year">
            {typeof item.year === 'string' ? item.year : $pick(item.year)}<small>{$pick(item.sub)}</small>
          </div>
          <div class="tl-body">
            <h3>{$pick(item.title)}</h3>
            <p>{$pick(item.text)}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="section principles">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="eyebrow">{$t('about_care_eyebrow')}</span>
      <h2>{$t('about_care_h2')}</h2>
    </div>
    <div class="principles-grid" style="grid-template-columns:repeat(3,1fr)">
      {#each [
        { t: { el: 'Αξιολόγηση', en: 'Assessment' }, p: { el: 'Βρίσκουμε την αιτία και εξηγούμε — η βάση για πλάνο φτιαγμένο για εσάς.', en: 'We find the cause and explain clearly — the basis for a plan made for you.' } },
        { t: { el: 'Θεραπεία & αποκατάσταση', en: 'Treatment & recovery' }, p: { el: 'Μένουμε δίπλα σας, καθοδηγώντας σας προς τις καθημερινές σας δραστηριότητες.', en: 'We stay beside you, guiding you back toward everyday activities and movement.' } },
        { t: { el: 'Πρόληψη', en: 'Prevention' }, p: { el: 'Κατανοείτε το πρόβλημα, επιστρέφετε στην καθημερινότητά σας και είστε εξοπλισμένοι να διατηρείτε τη σωστή κίνηση.', en: 'You understand the problem, return to daily life, and are equipped to maintain the right movement patterns.' } }
      ] as p, i}
        <div class="principle reveal" use:reveal>
          <span class="p-num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{$pick(p.t)}</h3>
          <p>{$pick(p.p)}</p>
        </div>
      {/each}
    </div>
    <div class="reveal" style="margin-top:2.4rem" use:reveal>
      <a class="btn btn-ghost btn-on-dark" href="/approach">
        {$t('see_method')} <span class="arrow" aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</section>

<GallerySection />

<CtaBand ghost="care" title={$t('about_cta_h2')} text={$t('about_cta_p')} />
