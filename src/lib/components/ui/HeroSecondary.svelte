<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  interface Props {
    text?: string;
    class?: string;
  }

  let { text = '', class: className = 'ap-hero-greek' }: Props = $props();
</script>

{#if text}
  <p class="{className} reveal" lang="el" use:reveal>{text}</p>
{/if}
