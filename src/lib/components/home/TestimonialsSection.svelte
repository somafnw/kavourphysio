<script lang="ts">
  import { onMount } from 'svelte';
  import { reveal } from '$lib/actions/reveal';
  import { google, testimonials } from '$lib/data/testimonials';
  import { pick, t } from '$lib/i18n';

  let idx = $state(0);
  let timer: ReturnType<typeof setInterval> | null = null;
  const DELAY = 8000;

  const item = $derived(testimonials[idx]);
  const fullStars = $derived(Math.floor(google.rating));
  const hasHalf = $derived(google.rating % 1 >= 0.25 && google.rating % 1 < 0.75);

  function go(n: number) {
    idx = (n + testimonials.length) % testimonials.length;
  }

  function start() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && !timer) timer = setInterval(() => go(idx + 1), DELAY);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restart() {
    stop();
    start();
  }

  onMount(() => {
    start();
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
    };
  });
</script>

<section class="section testimonial" aria-labelledby="testimonials-heading">
  <div class="wrap reveal" use:reveal>
    <div class="testimonial-head">
      <span class="eyebrow">{$t('testimonial_eyebrow')}</span>
      <a
        class="google-badge"
        href={google.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="{$t('testimonial_google_aria')} — {google.rating} / 5, {google.reviewCount} {$t('testimonial_reviews')}"
      >
        <span class="g-mark" aria-hidden="true">G</span>
        <span class="g-stars" aria-hidden="true">
          {#each Array(5) as _, i}
            <svg class:half={i === fullStars && hasHalf} class:filled={i < fullStars} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          {/each}
        </span>
        <span class="g-score">{google.rating.toFixed(1)}</span>
        <span class="g-count">
          · {google.reviewCount}
          {$t('testimonial_reviews')}
        </span>
      </a>
    </div>

    <span class="mark-q" aria-hidden="true">"</span>

    <div class="testimonial-slide" id="testimonials-heading">
      {#key idx}
        <blockquote>
          {$pick(item.before)}
          {#if $pick(item.accent)}
            <span class="accent-word">{$pick(item.accent)}</span>
          {/if}
          {$pick(item.after)}
        </blockquote>
        <div class="attr">{$pick(item.author)}</div>
      {/key}
    </div>

    {#if testimonials.length > 1}
      <div class="testimonial-controls">
        <div class="t-dots" role="tablist" aria-label={$t('testimonial_choose')}>
          {#each testimonials as _, i}
            <button
              type="button"
              class="t-dot"
              class:is-active={i === idx}
              aria-label="{$t('testimonial_choose')} {i + 1}"
              aria-current={i === idx ? 'true' : undefined}
              onclick={() => {
                go(i);
                restart();
              }}
            ></button>
          {/each}
        </div>
        <div class="t-arrows">
          <button type="button" class="t-arrow" aria-label={$t('prev_image')} onclick={() => { go(idx - 1); restart(); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <button type="button" class="t-arrow" aria-label={$t('next_image')} onclick={() => { go(idx + 1); restart(); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    {/if}

    <a class="google-link" href={google.url} target="_blank" rel="noopener noreferrer">
      {$t('testimonial_read_all')} <span class="arrow" aria-hidden="true">→</span>
    </a>
  </div>
</section>

<style>
  .testimonial-head {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.5rem;
  }

  .google-badge {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.45rem 0.65rem;
    padding: 0.55rem 1rem;
    border: 1px solid var(--hairline);
    border-radius: 999px;
    text-decoration: none;
    color: inherit;
    transition: border-color 0.3s var(--ease), background 0.3s var(--ease);
  }

  .google-badge:hover {
    border-color: var(--clay-soft);
    background: var(--bone-2);
  }

  .g-mark {
    display: grid;
    place-items: center;
    width: 1.35rem;
    height: 1.35rem;
    border-radius: 50%;
    background: #4285f4;
    color: #fff;
    font-family: var(--body);
    font-size: 0.72rem;
    font-weight: 700;
    line-height: 1;
  }

  .g-stars {
    display: inline-flex;
    gap: 0.1rem;
    color: #fbbc04;
  }

  .g-stars svg {
    width: 0.95rem;
    height: 0.95rem;
    opacity: 0.22;
  }

  .g-stars svg.filled {
    opacity: 1;
  }

  .g-stars svg.half {
    opacity: 0.55;
  }

  .g-score {
    font-family: var(--display);
    font-size: 1.15rem;
    line-height: 1;
  }

  .g-count {
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .testimonial-slide {
    min-height: 12rem;
  }

  .testimonial-controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.25rem;
    margin-top: 2rem;
  }

  .t-dots {
    display: flex;
    gap: 0.45rem;
  }

  .t-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 1px solid var(--hairline);
    background: transparent;
    padding: 0;
    cursor: pointer;
    transition: background 0.3s var(--ease), border-color 0.3s var(--ease);
  }

  .t-dot.is-active {
    background: var(--clay);
    border-color: var(--clay);
  }

  .t-arrows {
    display: flex;
    gap: 0.35rem;
  }

  .t-arrow {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--hairline);
    display: grid;
    place-items: center;
    background: transparent;
    color: inherit;
    cursor: pointer;
    transition: background 0.3s var(--ease), border-color 0.3s var(--ease);
  }

  .t-arrow:hover {
    background: var(--bone-2);
    border-color: var(--clay-soft);
  }

  .t-arrow svg {
    width: 16px;
    height: 16px;
  }

  .google-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
    margin-top: 1.75rem;
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.3s var(--ease);
  }

  .google-link:hover {
    color: var(--clay);
  }
</style>
