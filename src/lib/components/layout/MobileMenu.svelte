<script lang="ts">
  import { page } from '$app/stores';
  import { services } from '$lib/data/services';
  import { lang } from '$lib/stores/lang';
  import { getBookHref } from '$lib/utils/booking';
  import { t, pick } from '$lib/i18n';

  interface Props {
    open?: boolean;
    onClose?: () => void;
  }

  let { open = false, onClose }: Props = $props();

  const bookHref = $derived(getBookHref($page.url.pathname));
  const path = $derived($page.url.pathname);

  function close() {
    onClose?.();
  }

  function isCurrent(href: string) {
    if (href === '/') return path === '/';
    return path === href || path.startsWith(`${href}/`);
  }
</script>

<div
  id="mobile-menu"
  class="mobile-menu"
  class:open
  role="dialog"
  aria-modal="true"
  aria-label={$t('nav_primary_aria')}
  aria-hidden={!open}
  inert={open ? undefined : true}
>
  <div class="mm-top">
    <p class="mm-brand">Kavour Physio</p>
    <div class="mm-top-actions">
      <button
        class="lang-toggle mm-lang"
        type="button"
        onclick={() => lang.toggle()}
        aria-label={$t('lang_toggle_aria')}
      >
        {$t('lang_toggle')}
      </button>
      <button id="mm-close" class="mm-close" type="button" aria-label={$t('close_menu')} onclick={close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
  </div>

  <div class="mm-scroll">
    <nav>
      <a href="/" class:is-current={isCurrent('/')} onclick={close}>{$t('nav_home')}</a>
      <a href="/services" class:is-current={path === '/services'} onclick={close}>{$t('nav_services')}</a>
      <div class="mm-services">
        {#each services as svc}
          <a
            href="/services/{svc.slug}"
            class:is-current={path === `/services/${svc.slug}`}
            onclick={close}
          >
            {$pick(svc.title)}
          </a>
        {/each}
      </div>
      <a href="/about" class:is-current={isCurrent('/about')} onclick={close}>{$t('nav_about')}</a>
      <a href="/approach" class:is-current={isCurrent('/approach')} onclick={close}>{$t('nav_approach')}</a>
      <a href="/contact" class:is-current={isCurrent('/contact')} onclick={close}>{$t('nav_contact')}</a>
    </nav>
  </div>

  <div class="mm-bottom">
    <a class="btn btn-primary" href={bookHref} onclick={close}>
      {$t('nav_book')} <span class="arrow" aria-hidden="true">→</span>
    </a>
  </div>
</div>

<style>
  .mm-brand {
    font-family: var(--display);
    font-size: 1.35rem;
    line-height: 1;
    letter-spacing: -0.02em;
    color: var(--bone);
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mm-top-actions {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    flex: none;
  }

  :global(.mobile-menu .mm-close) {
    flex: none;
  }

  .mm-lang {
    border-color: var(--hairline-on-dark);
    color: var(--bone);
  }

  .mm-lang:hover {
    background: var(--bone);
    color: var(--ink);
    border-color: var(--bone);
  }

  .mm-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
    padding-bottom: 0.5rem;
  }

  .mm-services {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 0.2rem 0 0.45rem;
    margin: 0 0 0.15rem;
    border-bottom: 1px solid var(--hairline-on-dark);
  }

  .mm-services a {
    font-family: var(--body);
    font-size: 1.02rem;
    font-weight: 500;
    min-height: 44px;
    display: flex;
    align-items: center;
    padding-block: 0.45rem;
    padding-inline: 0.85rem;
    color: var(--sage);
    border: none;
    line-height: 1.3;
  }

  .mm-services a:hover,
  .mm-services a:active,
  .mm-services a.is-current {
    color: var(--bone);
  }

  .mm-bottom {
    flex: none;
    padding-top: 0.85rem;
  }

  .mm-bottom .btn {
    width: 100%;
    justify-content: center;
  }
</style>
