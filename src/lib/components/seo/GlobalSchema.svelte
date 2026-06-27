<script lang="ts">
  import { organizationSchema, toJsonLd, websiteSchema } from '$lib/seo/schema';
</script>

<svelte:head>
  {@html `<script type="application/ld+json">${toJsonLd([organizationSchema(), websiteSchema()])}</script>`}
</svelte:head>
