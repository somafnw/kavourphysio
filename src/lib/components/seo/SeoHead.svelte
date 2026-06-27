<script lang="ts">
  import { absoluteUrl, seo } from '$lib/seo/config';
  import { site } from '$lib/data/site';
  import { toJsonLd } from '$lib/seo/schema';

  interface Props {
    title: string;
    description: string;
    path?: string;
    image?: string;
    type?: 'website' | 'article';
    jsonLd?: Record<string, unknown> | Record<string, unknown>[];
    noindex?: boolean;
  }

  let {
    title,
    description,
    path = '/',
    image = seo.defaultOgImage,
    type = 'website',
    jsonLd,
    noindex = false
  }: Props = $props();

  const canonical = $derived(absoluteUrl(path));
  const fullTitle = $derived(title.includes(seo.siteName) ? title : `${title} | ${seo.siteName}`);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <meta name="author" content={seo.siteName} />
  <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
  <link rel="canonical" href={canonical} />

  <meta property="og:type" content={type} />
  <meta property="og:site_name" content={seo.siteName} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={image} />
  <meta property="og:locale" content={seo.locale} />
  <meta property="og:locale:alternate" content={seo.alternateLocale} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />

  <link rel="alternate" hreflang="el" href={canonical} />
  <link rel="alternate" hreflang="en" href={canonical} />
  <link rel="alternate" hreflang="x-default" href={canonical} />
  <link rel="alternate" type="text/plain" href={absoluteUrl('/llms.txt')} title="LLM site guide" />

  <meta name="geo.region" content="GR-A1" />
  <meta name="geo.placename" content="Patisia, Athens" />
  <meta name="geo.position" content="{site.googleMaps.lat};{site.googleMaps.lng}" />
  <meta name="ICBM" content="{site.googleMaps.lat}, {site.googleMaps.lng}" />

  {#if jsonLd}
    {@html `<script type="application/ld+json">${toJsonLd(jsonLd)}</script>`}
  {/if}
</svelte:head>
