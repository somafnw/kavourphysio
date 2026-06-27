<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { services } from '$lib/data/services';
  import { site } from '$lib/data/site';
  import ServiceRow from '$lib/components/services/ServiceRow.svelte';
  import CtaBand from '$lib/components/ui/CtaBand.svelte';
  import SeoHead from '$lib/components/seo/SeoHead.svelte';
  import { breadcrumbSchema } from '$lib/seo/schema';
  import { t } from '$lib/i18n';

  const heroImage = site.servicesHeroImage;
</script>

<SeoHead
  title={$t('services_meta_title')}
  description={$t('services_meta_desc')}
  path="/services"
  jsonLd={breadcrumbSchema([
    { name: $t('home'), path: '/' },
    { name: $t('services_breadcrumb'), path: '/services' }
  ])}
/>

<section class="svc-hero" class:svc-hero--copy-only={!heroImage}>
  <div class="wrap">
    <div class="svc-hero-copy">
      <nav class="breadcrumb reveal" use:reveal aria-label={$t('breadcrumb_aria')}>
        <a href="/">{$t('home')}</a><span class="sep">/</span>
        <span class="here">{$t('services_breadcrumb')}</span>
      </nav>
      <span class="eyebrow svc-cat reveal" use:reveal>{$t('services_breadcrumb')}</span>
      <h1 class="reveal" use:reveal>{@html $t('services_h1').replace('\n', '<br>')}</h1>
      <p class="svc-intro reveal" use:reveal>{$t('services_lead')}</p>
    </div>
    {#if heroImage}
      <div class="svc-hero-visual reveal" use:reveal>
        <div class="svc-figure">
          <img src={heroImage} alt={$t('services_hero_image_alt')} loading="lazy" />
        </div>
      </div>
    {/if}
  </div>
</section>

<section class="section services">
  <div class="wrap">
    <div class="service-list">
      {#each services as service}
        <ServiceRow {service} />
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
