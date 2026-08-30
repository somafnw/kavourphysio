<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { getOtherServices, serviceCountLabel } from '$lib/data/services';
  import ServiceRow from '$lib/components/services/ServiceRow.svelte';
  import CtaBand from '$lib/components/ui/CtaBand.svelte';
  import HeroSecondary from '$lib/components/ui/HeroSecondary.svelte';
  import SeoHead from '$lib/components/seo/SeoHead.svelte';
  import { site } from '$lib/data/site';
  import { breadcrumbSchema, serviceSchema } from '$lib/seo/schema';
  import { absoluteUrl } from '$lib/seo/config';
  import { lang } from '$lib/stores/lang';
  import { t, pick } from '$lib/i18n';

  let { data } = $props();
  const service = $derived(data.service);
  const others = $derived(getOtherServices(service.slug));

  const serviceJsonLd = $derived.by(() => {
    const schemas: Record<string, unknown>[] = [
      breadcrumbSchema([
        { name: $t('home'), path: '/' },
        { name: $t('services'), path: '/services' },
        { name: service.title[$lang], path: `/services/${service.slug}` }
      ])
    ];
    const svc = serviceSchema(service.slug, $lang);
    if (svc) schemas.push(svc);
    return schemas;
  });
</script>

<SeoHead
  title={service.seoTitle[$lang]}
  description={service.seoDesc[$lang]}
  path="/services/{service.slug}"
  image={service.image ? absoluteUrl(service.image) : undefined}
  jsonLd={serviceJsonLd}
/>

<section class="svc-hero">
  <div class="wrap">
    <div class="svc-hero-copy">
      <nav class="breadcrumb reveal" use:reveal aria-label={$t('breadcrumb_aria')}>
        <a href="/">{$t('home')}</a><span class="sep">/</span>
        <a href="/services">{$t('services')}</a><span class="sep">/</span>
        <span class="here">{$pick(service.title)}</span>
      </nav>
      <span class="eyebrow svc-cat reveal" use:reveal>{$pick(service.category)}</span>
      <h1 class="reveal" use:reveal>{$pick(service.title)}</h1>
      {#if $lang === 'en'}
        <HeroSecondary text={service.title.el} class="svc-greek" />
      {/if}
      <p class="svc-intro reveal" use:reveal>{$pick(service.intro)}</p>
      <div class="svc-hero-actions reveal" use:reveal>
        <a class="btn btn-primary" href={site.bookUrl}>
          {$t('svc_book')} <span class="arrow" aria-hidden="true">→</span>
        </a>
        <span class="svc-format"><span class="dot"></span> {$pick(service.format)}</span>
      </div>
    </div>
    <div
      class="svc-hero-visual reveal"
      class:svc-hero-visual--placeholder={!service.image}
      use:reveal
    >
      <div class="svc-figure">
        {#if service.image}
          <img src={service.image} alt={service.title[$lang]} loading="lazy" />
        {:else}
          <svg class="line-art" viewBox="0 0 400 500" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <circle cx="300" cy="90" r="70" stroke="#D98B5F" stroke-width="1.1" opacity=".45" />
            <circle cx="80" cy="420" r="110" stroke="#CDD3BE" stroke-width="1.1" opacity=".28" />
            <path d="M-10 180 C 90 140, 210 220, 420 160" stroke="#CDD3BE" stroke-width="1.1" stroke-dasharray="2 8" opacity=".35" />
          </svg>
          <span class="svc-placeholder-num" aria-hidden="true">{service.num}</span>
        {/if}
      </div>
      <div class="hero-badge b1"><span class="k">{$t('service')}</span><span class="v">{service.num} / {serviceCountLabel}</span></div>
      <div class="hero-badge b2"><span class="k">{$t('format')}</span><span class="v" style="font-size:1.05rem">{service.format[$lang].split('·')[0]}</span></div>
    </div>
  </div>
</section>

<section class="section svc-block">
  <div class="wrap">
    <div class="b-head reveal" use:reveal>
      <span class="section-num">01 — {$t('svc_how')}</span>
      <h2>{$t('svc_how_h2')}</h2>
    </div>
    <div class="b-body reveal" use:reveal>
      {#each service.how[$lang] as paragraph}
        <p>{paragraph}</p>
      {/each}
    </div>
  </div>
</section>

<section class="section svc-block">
  <div class="wrap">
    <div class="b-head reveal" use:reveal>
      <span class="section-num">02 — {$t('svc_helps')}</span>
      <h2>{$t('svc_helps_h2')}</h2>
    </div>
    <div class="b-body reveal" use:reveal>
      <div class="helps-grid">
        {#each service.helps[$lang] as tag}
          <span class="tag">{tag}</span>
        {/each}
      </div>
    </div>
  </div>
</section>

<section class="section svc-block">
  <div class="wrap">
    <div class="b-head reveal" use:reveal>
      <span class="section-num">03 — {$t('svc_expect')}</span>
      <h2>{$t('svc_expect_h2')}</h2>
    </div>
    <div class="b-body reveal" use:reveal>
      <div class="expect-list">
        {#each service.expect[$lang] as step, i}
          <div class="expect-row">
            <span class="e-num">{String(i + 1).padStart(2, '0')}</span>
            <span class="e-text"><strong>{step.title}</strong><p>{step.text}</p></span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<section class="section more-svc">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('svc_explore')}</span>
      <h2>{$t('svc_more_h2')}</h2>
    </div>
    <div class="service-list">
      {#each others as other}
        <ServiceRow service={other} />
      {/each}
    </div>
  </div>
</section>

<CtaBand ghost="move" title={$t('cta_h2')} text={$t('cta_p')} />

<style>
  .svc-figure img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    inset: 0;
  }
</style>
