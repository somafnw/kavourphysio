<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { faqs } from '$lib/data/faq';
  import { t, pick } from '$lib/i18n';
</script>

<section class="section faq" id="faq">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('faq_num')}</span>
      <h2>{@html $t('faq_h2').replace('\n', '<br>')}</h2>
    </div>
    <div class="faq-list">
      {#each faqs as item, i}
        <div class="faq-item reveal" use:reveal>
          <span class="faq-num">{String(i + 1).padStart(2, '0')}</span>
          <div class="faq-body">
            <h3>{$pick(item.q)}</h3>
            <p>{$pick(item.a)}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .faq-list {
    border-top: 1px solid var(--hairline);
  }

  .faq-item {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 1.4rem 2rem;
    align-items: start;
    padding-block: 1.7rem;
    border-bottom: 1px solid var(--hairline);
  }

  .faq-num {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid var(--hairline);
    display: grid;
    place-items: center;
    font-family: var(--mono);
    font-size: 0.82rem;
    color: var(--accent);
    flex: none;
  }

  .faq-body {
    min-width: 0;
    max-width: 62ch;
  }

  .faq-body h3 {
    font-family: var(--display);
    font-size: clamp(1.35rem, 2.2vw, 1.85rem);
    font-weight: 400;
    line-height: 1.2;
    margin-bottom: 0.45rem;
    text-wrap: pretty;
  }

  .faq-body p {
    color: var(--ink-soft);
    font-size: 1.02rem;
    line-height: 1.6;
  }

  @media (max-width: 560px) {
    .faq-item {
      gap: 1rem 1.1rem;
      padding-block: 1.35rem;
    }
  }
</style>
