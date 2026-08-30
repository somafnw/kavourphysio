<script lang="ts">
  import { reveal, revealStep, countUp } from '$lib/actions/reveal';
  import { serviceCount, services } from '$lib/data/services';
  import HeroSlider from '$lib/components/home/HeroSlider.svelte';
  import TestimonialsSection from '$lib/components/home/TestimonialsSection.svelte';
  import ServiceRow from '$lib/components/services/ServiceRow.svelte';
  import CtaBand from '$lib/components/ui/CtaBand.svelte';
  import FaqSection from '$lib/components/home/FaqSection.svelte';
  import SeoHead from '$lib/components/seo/SeoHead.svelte';
  import { site } from '$lib/data/site';
  import { faqSchema } from '$lib/seo/schema';
  import { lang } from '$lib/stores/lang';
  import { t } from '$lib/i18n';
</script>

<SeoHead
  title={$t('home_meta_title')}
  description={$t('home_meta_desc')}
  path="/"
  jsonLd={faqSchema($lang)}
/>

<section class="hero" id="hero">
  <HeroSlider />

  <div class="wrap hero-inner">
    <span class="eyebrow on-dark reveal" use:reveal>{$t('home_eyebrow')}</span>
    <h1 class="reveal" use:reveal>
      {$t('home_h1')} <span class="accent-word">{$t('home_h1_accent')}</span>
    </h1>
    {#if $t('home_greek')}
      <p class="hero-greek reveal" lang="el" use:reveal>{$t('home_greek')}</p>
    {/if}
    <p class="hero-sub reveal" use:reveal>{$t('home_sub')}</p>
    <div class="hero-cta reveal" use:reveal>
      <a class="btn btn-primary" href={site.bookUrl}>
        {$t('home_cta_book')} <span class="arrow" aria-hidden="true">→</span>
      </a>
      <a class="btn btn-ghost btn-on-dark" href="/services">
        {$t('home_cta_services')} <span class="arrow" aria-hidden="true">→</span>
      </a>
    </div>
    <div class="hero-meta reveal" use:reveal>
      <div class="hero-stat"><span class="v">{$t('home_stat_since')}</span><span class="k">{$t('home_stat_since_k')}</span></div>
      <div class="hero-stat"><span class="v">{$t('home_stat_space')}</span><span class="k">{$t('home_stat_space_k')}</span></div>
      <div class="hero-stat"><span class="v">{$t('home_stat_eopyy')}</span><span class="k">{$t('home_stat_eopyy_k')}</span></div>
    </div>
  </div>

  <a class="hero-scroll" href="/about" aria-label={$t('scroll_label')}>
    <span class="hero-scroll-line" aria-hidden="true"></span>
  </a>
</section>

<div class="marquee" aria-label={$t('marquee_aria')}>
  <div class="marquee-track">
    <span>{$t('marquee_1')}</span><span>{$t('marquee_2')}</span><span>{$t('marquee_3')}</span><span>{$t('marquee_4')}</span><span>{$t('marquee_5')}</span><span>{$t('marquee_6')}</span><span>{$t('marquee_7')}</span>
    <span aria-hidden="true">{$t('marquee_1')}</span><span aria-hidden="true">{$t('marquee_2')}</span><span aria-hidden="true">{$t('marquee_3')}</span><span aria-hidden="true">{$t('marquee_4')}</span><span aria-hidden="true">{$t('marquee_5')}</span><span aria-hidden="true">{$t('marquee_6')}</span><span aria-hidden="true">{$t('marquee_7')}</span>
  </div>
</div>

<section class="section philosophy" id="philosophy">
  <div class="wrap">
    <div class="philosophy-head reveal" use:reveal>
      <span class="section-num">{$t('phil_num')}</span>
      <span class="eyebrow">{$t('phil_eyebrow')}</span>
    </div>
    <div class="philosophy-body">
      <p class="philosophy-lead reveal" use:reveal>
        {$t('phil_lead')} <span class="accent-word">{$t('phil_lead_accent')}</span>
      </p>
      <div class="philosophy-support reveal" use:reveal>
        <p>{$t('phil_p1')}</p>
        <p>{$t('phil_p2')}</p>
        <p class="sig">{$t('phil_sig')}</p>
      </div>
    </div>
  </div>
</section>

<section class="section services" id="services">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <div>
        <span class="section-num">{$t('svc_num')}</span>
        <h2>{@html $t('svc_h2').replace('\n', '<br>')}</h2>
      </div>
      <p class="philosophy-support" style="max-width:30ch">{$t('svc_intro')}</p>
    </div>
    <div class="service-list">
      {#each services as service}
        <ServiceRow {service} />
      {/each}
    </div>
  </div>
</section>

<section class="section offer" id="offer">
  <div class="wrap">
    <div class="offer-panel reveal" use:reveal>
      <div class="offer-head">
        <div>
          <span class="eyebrow on-dark">{$t('offer_eyebrow')}</span>
          <h2 style="margin-top:1rem">{$t('offer_h2')}</h2>
        </div>
      </div>
      <div class="offer-grid">
        {#each [
          { t: $t('offer_1_t'), p: $t('offer_1_p') },
          { t: $t('offer_2_t'), p: $t('offer_2_p') },
          { t: $t('offer_3_t'), p: $t('offer_3_p') },
          { t: $t('offer_4_t'), p: $t('offer_4_p') },
          { t: $t('offer_5_t'), p: $t('offer_5_p') },
          { t: $t('offer_6_t'), p: $t('offer_6_p') }
        ] as card, i}
          <div class="offer-card reveal" use:reveal>
            <span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="8" width="18" height="8" rx="2"/></svg></span>
            <h3>{card.t}</h3>
            <p>{card.p}</p>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<section class="section approach" id="approach">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('appr_num')}</span>
      <h2>{@html $t('appr_h2').replace('\n', '<br>')}</h2>
    </div>
    <div class="steps">
      {#each [
        { fill: '25%', t: $t('step1_t'), p: $t('step1_p') },
        { fill: '50%', t: $t('step2_t'), p: $t('step2_p') },
        { fill: '75%', t: $t('step3_t'), p: $t('step3_p') },
        { fill: '100%', t: $t('step4_t'), p: $t('step4_p') }
      ] as step, i}
        <div class="step reveal" style="--fill:{step.fill}" use:revealStep>
          <span class="step-num">{$t('step_prefix')} {String(i + 1).padStart(2, '0')}</span>
          <div class="step-bar"></div>
          <h3>{step.t}</h3>
          <p>{step.p}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="section stats">
  <div class="wrap">
    <div class="stats-grid">
      <div class="stat reveal" use:reveal>
        <div class="num" data-count="1987" data-plain="true" use:countUp>1987</div>
        <div class="label">{$t('stat_since')}</div>
      </div>
      <div class="stat reveal" use:reveal>
        <div class="num" data-count="35" use:countUp><span class="val">0</span><span class="suffix">+</span></div>
        <div class="label">{$t('stat_years')}</div>
      </div>
      <div class="stat reveal" use:reveal>
        <div class="num" data-count="240" use:countUp><span class="val">0</span><span class="suffix">m²</span></div>
        <div class="label">{$t('stat_space')}</div>
      </div>
      <div class="stat reveal" use:reveal>
        <div class="num" data-count={serviceCount} use:countUp><span class="val">0</span></div>
        <div class="label">{$t('stat_services')}</div>
      </div>
    </div>
  </div>
</section>

<TestimonialsSection />

<FaqSection />

<CtaBand ghost="move" title={$t('cta_h2')} text={$t('cta_p')} />
