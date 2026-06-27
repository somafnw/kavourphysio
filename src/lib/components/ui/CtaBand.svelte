<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { site } from '$lib/data/site';
  import { t } from '$lib/i18n';

  interface Props {
    ghost?: string;
    title: string;
    text: string;
    href?: string;
  }

  let { ghost = 'move', title, text, href = site.bookUrl }: Props = $props();
</script>

<section class="section cta-band" id="cta">
  <span class="ghost" aria-hidden="true">{ghost}</span>
  <div class="wrap">
    <h2 class="reveal" use:reveal>{title}</h2>
    <p class="reveal" use:reveal>{text}</p>
    <a class="btn btn-cta reveal" href={href} use:reveal>
      {$t('book')} <span class="arrow" aria-hidden="true">→</span>
    </a>
  </div>
</section>
