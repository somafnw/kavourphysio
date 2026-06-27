<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { site } from '$lib/data/site';
  import { services } from '$lib/data/services';
  import HeroSecondary from '$lib/components/ui/HeroSecondary.svelte';
  import SeoHead from '$lib/components/seo/SeoHead.svelte';
  import { googleMapsEmbed, googleMapsLink } from '$lib/utils/maps';
  import { breadcrumbSchema } from '$lib/seo/schema';
  import { t, pick, tStatic } from '$lib/i18n';

  let sent = $state(false);
  let submitting = $state(false);
  let error = $state('');
  let name = $state('');

  const formAction = `https://formsubmit.co/ajax/${site.email}`;

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    submitting = true;
    error = '';

    try {
      const response = await fetch(formAction, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      const data = await response.json();
      if (!response.ok || data.success !== 'true') {
        throw new Error('submit failed');
      }

      sent = true;
    } catch {
      error = tStatic('contact_form_error');
    } finally {
      submitting = false;
    }
  }
</script>

<SeoHead
  title={$t('contact_meta_title')}
  description={$t('contact_meta_desc')}
  path="/contact"
  jsonLd={breadcrumbSchema([
    { name: $t('home'), path: '/' },
    { name: $t('contact_breadcrumb'), path: '/contact' }
  ])}
/>

<section class="ap-hero">
  <div class="wrap">
    <nav class="breadcrumb reveal" use:reveal aria-label={$t('breadcrumb_aria')}>
      <a href="/">{$t('home')}</a><span class="sep">/</span>
      <span class="here">{$t('contact_breadcrumb')}</span>
    </nav>
    <span class="eyebrow reveal" use:reveal>{$t('contact_eyebrow')}</span>
    <h1 class="reveal" use:reveal>
      {$t('contact_h1')} <span class="accent-word">{$t('contact_h1_accent')}</span>
    </h1>
    <HeroSecondary text={$t('contact_greek')} />
    <p class="ap-hero-lead reveal" use:reveal>{$t('contact_lead')}</p>
  </div>
</section>

<section class="section contact-main" id="contact-form">
  <div class="wrap">
    <div class="contact-form reveal" class:sent use:reveal>
      <div class="f-head">
        <span class="section-num">{$t('contact_form_num')}</span>
        <h2>{$t('contact_form_h2')}</h2>
      </div>

      {#if !sent}
        <form onsubmit={handleSubmit} novalidate>
          <input type="hidden" name="_subject" value="New contact form — kavourphysio.com" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />
          <div class="form-row">
            <div class="form-field">
              <label for="cf-name">{$t('contact_name')} <span class="req" aria-label={$t('required')}>*</span></label>
              <input type="text" id="cf-name" name="name" bind:value={name} placeholder={$t('contact_name_ph')} required />
            </div>
            <div class="form-field">
              <label for="cf-phone">{$t('contact_phone')}</label>
              <input type="tel" id="cf-phone" name="phone" placeholder={$t('contact_phone_ph')} />
            </div>
          </div>
          <div class="form-field">
            <label for="cf-email">{$t('contact_email')} <span class="req" aria-label={$t('required')}>*</span></label>
            <input type="email" id="cf-email" name="email" placeholder={$t('contact_email_ph')} required />
          </div>
          <div class="form-field">
            <label for="cf-service">{$t('contact_service')}</label>
            <select id="cf-service" name="service">
              <option value="">{$t('contact_service_ph')}</option>
              {#each services as svc}
                <option>{$pick(svc.title)}</option>
              {/each}
            </select>
          </div>
          <div class="form-field">
            <label for="cf-message">{$t('contact_message')} <span class="req" aria-label={$t('required')}>*</span></label>
            <textarea id="cf-message" name="message" placeholder={$t('contact_message_ph')} required></textarea>
          </div>
          {#if error}
            <p class="form-error" role="alert">{error}</p>
          {/if}
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" disabled={submitting}>
              {submitting ? $t('contact_form_sending') : $t('contact_send')}
              {#if !submitting}<span class="arrow" aria-hidden="true">→</span>{/if}
            </button>
            <span class="note">{$t('contact_note')}</span>
          </div>
        </form>
      {/if}

      <div class="form-success" class:show={sent} role="status" aria-live="polite">
        <span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg></span>
        <h3>{$t('contact_success_h')}{name ? `, ${name.split(' ')[0]}` : ''}.</h3>
        <p>{$t('contact_success_p')}</p>
      </div>
    </div>

    <aside class="contact-info reveal" use:reveal>
      <h3>{$t('contact_info_h')}</h3>
      <div class="ci-list">
        <div class="ci-row">
          <span class="ci-k">{$t('contact_address')}</span>
          <span class="ci-v">{$pick(site.address.line1)}<br />{$pick(site.address.line2)}</span>
        </div>
        <div class="ci-row">
          <span class="ci-k">{$t('contact_phone')}</span>
          <span class="ci-v"><a href="tel:{site.phoneTel}">{site.phone}</a></span>
        </div>
        <div class="ci-row">
          <span class="ci-k">{$t('contact_email')}</span>
          <span class="ci-v"><a href="mailto:{site.email}">{site.email}</a></span>
        </div>
        <div class="ci-row">
          <span class="ci-k">{$t('contact_insurance')}</span>
          <span class="ci-v">{$t('contact_insurance_v')}</span>
        </div>
      </div>
      <div class="ci-hours">
        <p class="ci-hours-summary">{$t('hours_summary')}</p>
        <div class="h-row"><span>{$pick(site.hours.weekdays)}</span><span>{site.hours.weekdays.time}</span></div>
        <div class="h-row"><span>{$pick(site.hours.saturday)}</span><span>{$pick(site.hours.saturday.time)}</span></div>
        <div class="h-row"><span>{$pick(site.hours.sunday)}</span><span>{$pick(site.hours.sunday.time)}</span></div>
      </div>
    </aside>
  </div>
</section>

<section class="section map-section">
  <div class="wrap">
    <div class="map-wrap reveal" use:reveal>
      <iframe
        class="map-embed"
        title={$t('map_iframe_title')}
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src={googleMapsEmbed()}
      ></iframe>
      <div class="map-card">
        <span class="mc-k">{$t('contact_map_find')}</span>
        <p class="mc-addr">{$pick(site.address.map)}</p>
        <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
          {$t('contact_map_open')} <span class="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .map-embed {
    width: 100%;
    height: 100%;
    border: 0;
    position: absolute;
    inset: 0;
  }

  .ci-row {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-bottom: 1rem;
  }

  .ci-hours-summary {
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--sage);
    margin-bottom: 0.75rem;
    line-height: 1.45;
  }

  .honeypot {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  .form-error {
    color: #b42318;
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }
</style>
