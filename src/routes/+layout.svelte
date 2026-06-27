<script lang="ts">
  import { onMount } from 'svelte';
  import UtilityBar from '$lib/components/layout/UtilityBar.svelte';
  import Navbar from '$lib/components/layout/Navbar.svelte';
  import Footer from '$lib/components/layout/Footer.svelte';
  import MobileMenu from '$lib/components/layout/MobileMenu.svelte';
  import GlobalSchema from '$lib/components/seo/GlobalSchema.svelte';
  import { lang } from '$lib/stores/lang';

  let { children } = $props();
  let scrolled = $state(false);
  let menuOpen = $state(false);

  $effect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = $lang;
    }
  });

  onMount(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 24;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') menuOpen = false;
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
    };
  });

  $effect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  });
</script>

<div class="grain" aria-hidden="true"></div>
<GlobalSchema />
<UtilityBar />
<Navbar {scrolled} onMenuOpen={() => (menuOpen = true)} />

<main id="top">
  {@render children()}
</main>

<Footer />
<MobileMenu open={menuOpen} onClose={() => (menuOpen = false)} />
