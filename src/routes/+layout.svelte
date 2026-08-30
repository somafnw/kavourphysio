<script lang="ts">
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import UtilityBar from '$lib/components/layout/UtilityBar.svelte';
  import Navbar from '$lib/components/layout/Navbar.svelte';
  import Footer from '$lib/components/layout/Footer.svelte';
  import MobileMenu from '$lib/components/layout/MobileMenu.svelte';
  import GlobalSchema from '$lib/components/seo/GlobalSchema.svelte';
  import { lang } from '$lib/stores/lang';

  let { children } = $props();
  let scrolled = $state(false);
  let menuOpen = $state(false);
  let savedScrollY = 0;
  let locked = false;

  $effect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = $lang;
    }
  });

  function lockScroll() {
    if (!browser || locked) return;
    savedScrollY = window.scrollY;
    document.documentElement.classList.add('menu-open');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
    locked = true;
  }

  function unlockScroll() {
    if (!browser || !locked) return;
    const html = document.documentElement;
    html.classList.remove('menu-open');
    document.body.style.removeProperty('position');
    document.body.style.removeProperty('top');
    document.body.style.removeProperty('left');
    document.body.style.removeProperty('right');
    document.body.style.removeProperty('width');
    document.body.style.removeProperty('height');
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, savedScrollY);
    html.style.removeProperty('scroll-behavior');
    scrolled = window.scrollY > 24;
    locked = false;
  }

  $effect(() => {
    if (!browser) return;
    if (menuOpen) lockScroll();
    else unlockScroll();
    return () => unlockScroll();
  });

  $effect(() => {
    $page.url.pathname;
    menuOpen = false;
  });

  onMount(() => {
    const onScroll = () => {
      if (locked) return;
      scrolled = window.scrollY > 24;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') menuOpen = false;
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 1081px)').matches) menuOpen = false;
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
      unlockScroll();
    };
  });
</script>

<div class="site" inert={menuOpen ? true : undefined}>
  <div class="grain" aria-hidden="true"></div>
  <GlobalSchema />
  <UtilityBar />
  <Navbar {scrolled} {menuOpen} onMenuOpen={() => (menuOpen = true)} />

  <main id="top">
    {@render children()}
  </main>

  <Footer />
</div>
<MobileMenu open={menuOpen} onClose={() => (menuOpen = false)} />
