<script lang="ts">
  import { page } from '$app/stores';
  import { services } from '$lib/data/services';
  import { lang } from '$lib/stores/lang';
  import { getBookHref } from '$lib/utils/booking';
  import { t, pick } from '$lib/i18n';

  interface Props {
    scrolled?: boolean;
    onMenuOpen?: () => void;
  }

  let { scrolled = false, onMenuOpen }: Props = $props();
  let servicesOpen = $state(false);

  const ctaHref = $derived(getBookHref($page.url.pathname));

  function closeServicesMenu() {
    servicesOpen = false;
  }
</script>

<header class="nav" class:scrolled id="nav">
  <div class="wrap">
    <a class="brand" href="/" aria-label={$t('nav_home_aria')}>
      <span class="mark logo-mark" aria-hidden="true">
        <img src="/assets/logo.png" alt="" width="160" height="64" />
      </span>
    </a>

    <nav aria-label={$t('nav_primary_aria')}>
      <ul class="nav-links">
        <li><a href="/" class:active={$page.url.pathname === '/'}>{$t('nav_home')}</a></li>
        <li
          class="has-dropdown"
          class:is-open={servicesOpen}
          onmouseenter={() => (servicesOpen = true)}
          onmouseleave={() => (servicesOpen = false)}
        >
          <a
            href="/services"
            class:active={$page.url.pathname.startsWith('/services')}
            aria-expanded={servicesOpen}
            aria-haspopup="true"
            onclick={(e) => {
              if (window.matchMedia('(hover: none)').matches) {
                e.preventDefault();
                servicesOpen = !servicesOpen;
              }
            }}
          >
            {$t('nav_services')}
            <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </a>
          <div class="dropdown" class:open={servicesOpen}>
            {#each services as svc}
              <a href="/services/{svc.slug}" onclick={closeServicesMenu}>
                <strong>{$pick(svc.title)}</strong>
                <span>{$pick(svc.format)}</span>
              </a>
            {/each}
          </div>
        </li>
        <li><a href="/about" class:active={$page.url.pathname === '/about'}>{$t('nav_about')}</a></li>
        <li><a href="/approach" class:active={$page.url.pathname === '/approach'}>{$t('nav_approach')}</a></li>
        <li><a href="/contact" class:active={$page.url.pathname === '/contact'}>{$t('nav_contact')}</a></li>
      </ul>
    </nav>

    <div class="nav-cta">
      <button class="lang-toggle" type="button" onclick={() => lang.toggle()} aria-label={$t('lang_toggle_aria')}>
        {$t('lang_toggle')}
      </button>
      <a class="btn btn-primary" href={ctaHref}>
        {$t('nav_book')} <span class="arrow" aria-hidden="true">→</span>
      </a>
      <button class="menu-toggle" type="button" aria-label={$t('open_menu')} onclick={onMenuOpen}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
</header>

<style>
  .nav-links a.active::after {
    width: 100%;
  }
</style>
