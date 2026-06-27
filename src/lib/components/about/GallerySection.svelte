<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { galleryImages } from '$lib/data/gallery';
  import { t } from '$lib/i18n';
</script>

<section class="section lab-gallery" aria-labelledby="lab-gallery-heading">
  <div class="wrap">
    <div class="section-head reveal" use:reveal>
      <span class="section-num">{$t('about_gallery_num')}</span>
      <span class="eyebrow">{$t('about_gallery_eyebrow')}</span>
      <h2 id="lab-gallery-heading">{$t('about_gallery_h2')}</h2>
      <p class="gallery-lead">{$t('about_gallery_lead')}</p>
    </div>

    <div class="gallery-grid">
      {#each galleryImages as src, i}
        <figure class="gallery-item reveal" class:gallery-feature={i === 0} use:reveal>
          <img src={src} alt={$t('about_gallery_alt')} loading="lazy" decoding="async" />
        </figure>
      {/each}
    </div>
  </div>
</section>
