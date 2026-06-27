<script lang="ts">
  import type { Service } from '$lib/data/services';
  import { reveal } from '$lib/actions/reveal';
  import { pick } from '$lib/i18n';

  interface Props {
    service: Service;
  }

  let { service }: Props = $props();
</script>

<a class="service-row reveal" href="/services/{service.slug}" use:reveal>
  <span class="s-num">{service.num}</span>
  <span class="s-title">{$pick(service.title)}</span>
  <span class="s-line">{$pick(service.tagline)}</span>
  <span class="s-arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
  </span>
</a>
