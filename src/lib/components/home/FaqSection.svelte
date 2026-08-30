<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { faqs } from '$lib/data/faq';
  import { t, pick } from '$lib/i18n';
</script>

<section class="section faq" id="faq">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('faq_num')}</span>
      <h2>{$t('faq_h2')}</h2>
    </div>
    <dl class="faq-list">
      {#each faqs as item}
        <div class="faq-item reveal" use:reveal>
          <dt>{$pick(item.q)}</dt>
          <dd>{$pick(item.a)}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

<style>
  .faq-list {
    display: grid;
    gap: 0;
    border-top: 1px solid var(--hairline);
  }

  .faq-item {
    display: grid;
    grid-template-columns: minmax(18ch, 0.42fr) 1fr;
    gap: 2rem 3rem;
    padding-block: 1.6rem;
    border-bottom: 1px solid var(--hairline);
  }

  dt {
    font-family: var(--display);
    font-size: 1.35rem;
    line-height: 1.2;
    font-weight: 500;
  }

  dd {
    color: var(--ink-soft);
    max-width: 62ch;
    font-size: 1.02rem;
  }

  @media (max-width: 720px) {
    .faq-item {
      grid-template-columns: 1fr;
      gap: 0.55rem;
      padding-block: 1.35rem;
    }
  }
</style>
