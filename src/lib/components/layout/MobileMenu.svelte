<script lang="ts">
  import { page } from '$app/stores';
  import { services } from '$lib/data/services';
  import { getBookHref } from '$lib/utils/booking';
  import { t, pick } from '$lib/i18n';

  interface Props {
    open?: boolean;
    onClose?: () => void;
  }

  let { open = false, onClose }: Props = $props();
  let servicesExpanded = $state(false);

  const bookHref = $derived(getBookHref($page.url.pathname));
</script>

<div class="mobile-menu" class:open aria-hidden={!open}>
  <div class="mm-top">
    <img class="mm-logo" src="/assets/logo.png" alt="Kavour" width="170" height="56" />
    <button class="mm-close" type="button" aria-label={$t('close_menu')} onclick={onClose}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <nav>
    <a href="/" onclick={onClose}>{$t('nav_home')}</a>
    <button type="button" class="mm-services-toggle" onclick={() => (servicesExpanded = !servicesExpanded)}>
      {$t('nav_services')}
      <svg class:open={servicesExpanded} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </button>
    {#if servicesExpanded}
      <div class="mm-services">
        {#each services as svc}
          <a href="/services/{svc.slug}" onclick={onClose}>{$pick(svc.title)}</a>
        {/each}
      </div>
    {/if}
    <a href="/about" onclick={onClose}>{$t('nav_about')}</a>
    <a href="/approach" onclick={onClose}>{$t('nav_approach')}</a>
    <a href="/contact" onclick={onClose}>{$t('nav_contact')}</a>
  </nav>
  <a class="btn btn-primary" href={bookHref} onclick={onClose}>
    {$t('nav_book')} <span class="arrow" aria-hidden="true">→</span>
  </a>
</div>

<style>
  .mm-logo {
    height: 56px;
    width: auto;
    max-width: 190px;
    object-fit: contain;
  }

  .mm-services-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    font-family: var(--display);
    font-size: 2rem;
    padding-block: 0.5rem;
    border-bottom: 1px solid var(--hairline-on-dark);
    color: inherit;
    text-align: left;
  }

  .mm-services-toggle svg {
    width: 1.1rem;
    height: 1.1rem;
    transition: transform 0.3s var(--ease);
  }

  .mm-services-toggle svg.open {
    transform: rotate(180deg);
  }

  .mm-services {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    padding: 0.5rem 0 0.75rem 1rem;
    border-bottom: 1px solid var(--hairline-on-dark);
  }

  .mm-services a {
    font-family: var(--body);
    font-size: 1rem;
    padding-block: 0.35rem;
    color: var(--sage);
    border: none;
  }

  .mm-services a:hover {
    color: var(--bone);
  }
</style>
