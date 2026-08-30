<script lang="ts">
  import { onMount } from 'svelte';
  import { heroSlides } from '$lib/data/site';
  import { t } from '$lib/i18n';

  let idx = $state(0);
  let timer: ReturnType<typeof setInterval> | null = null;
  const DELAY = 5500;

  function go(n: number) {
    idx = (n + heroSlides.length) % heroSlides.length;
  }

  function next() {
    go(idx + 1);
  }

  function prev() {
    go(idx - 1);
  }

  function start() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && !timer) timer = setInterval(next, DELAY);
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

<div class="hero-slider" aria-roledescription="carousel" aria-label={$t('hero_carousel_aria')}>
  <div class="hero-slides">
    {#each heroSlides as slide, i}
      <div
        class="hero-slide"
        class:is-active={i === idx}
        role="group"
        aria-roledescription="slide"
        aria-label="{i + 1} {$t('slide_of')} {heroSlides.length}"
      >
        <picture>
          <source media="(max-width: 720px)" srcset={slide.mobile} />
          <img src={slide.desktop} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
        </picture>
      </div>
    {/each}
  </div>

  <svg class="hero-lineart" viewBox="0 0 448 168" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g stroke="#CDD3BE" stroke-width="1.2" opacity=".45">
      <path d="M-10 52 C 110 18, 240 70, 460 36" stroke-dasharray="2 8" stroke-linecap="round"/>
      <path d="M-10 96 C 130 64, 250 118, 460 84" stroke-dasharray="2 8" stroke-linecap="round"/>
      <path d="M-10 140 C 110 110, 260 152, 460 128" stroke-dasharray="2 8" stroke-linecap="round"/>
    </g>
    <circle cx="372" cy="60" r="46" stroke="#D98B5F" stroke-width="1.1" opacity=".4"/>
  </svg>

  <div class="hero-scrim" aria-hidden="true"></div>
</div>

<div class="hero-controls">
  <div class="wrap hero-controls-inner">
    <div class="slider-dots" role="tablist" aria-label={$t('choose_image')}>
      {#each heroSlides as _, i}
        <button
          class="dot"
          class:is-active={i === idx}
          type="button"
          aria-label="{$t('choose_image')} {i + 1}"
          aria-current={i === idx ? 'true' : undefined}
          onclick={() => {
            go(i);
            restart();
          }}
        ></button>
      {/each}
    </div>
    <div class="slider-arrows">
      <span class="slider-count">
        <span>{String(idx + 1).padStart(2, '0')}</span><span class="sep">/</span>{String(heroSlides.length).padStart(2, '0')}
      </span>
      <button class="slider-arrow prev" type="button" aria-label={$t('prev_image')} onclick={() => { prev(); restart(); }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <button class="slider-arrow next" type="button" aria-label={$t('next_image')} onclick={() => { next(); restart(); }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>
  </div>
</div>

<style>
  .hero-slide picture,
  .hero-slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    inset: 0;
  }
</style>
