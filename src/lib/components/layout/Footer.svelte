<script lang="ts">
  import { site } from '$lib/data/site';
  import { services } from '$lib/data/services';
  import { t, pick } from '$lib/i18n';
</script>

<footer class="footer" id="footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-col">
        <a class="brand" href="/">
          <span class="mark logo-mark" aria-hidden="true">
            <img src="/assets/logo.png" alt="Kavour Physiotherapy" width="200" height="64" />
          </span>
        </a>
        <p class="footer-blurb">{$t('footer_blurb')}</p>
        <p class="hours-summary">{$t('hours_summary')}</p>
        <div class="footer-eopyy">
          <img src="/assets/eopyy.png" alt="ΕΟΠΥΥ" width="170" height="56" />
          <span class="badge-eopyy"><span class="dot"></span> {$t('footer_eopyy')}</span>
          <p class="footer-insurance">{$t('footer_insurance_private')}</p>
        </div>
      </div>

      <div class="footer-col">
        <h4>{$t('footer_services')}</h4>
        <ul>
          {#each services as svc}
            <li><a href="/services/{svc.slug}">{$pick(svc.title)}</a></li>
          {/each}
        </ul>
      </div>

      <div class="footer-col">
        <h4>{$t('footer_visit')}</h4>
        <ul>
          <li>{$pick(site.address.line1)}<br />{$pick(site.address.line2)}</li>
          <li><a href="tel:{site.phoneTel}">{site.phone}</a></li>
          <li><a href="mailto:{site.email}">{site.email}</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>{$t('footer_hours')}</h4>
        <ul>
          <li class="hours">
            <span>{$pick(site.hours.weekdays)}</span><span>{site.hours.weekdays.time}</span>
          </li>
          <li class="hours">
            <span>{$pick(site.hours.saturday)}</span><span>{$pick(site.hours.saturday.time)}</span>
          </li>
          <li class="hours">
            <span>{$pick(site.hours.sunday)}</span><span>{$pick(site.hours.sunday.time)}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span class="copy">{$t('footer_copy')}</span>
      <p class="credit">
        {$t('footer_credit_before')}
        <span class="heart" role="img" aria-label={$t('footer_credit_love')}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
        {$t('footer_credit_after')}
        <a href={site.creditUrl} target="_blank" rel="noopener noreferrer">kuzko</a>
      </p>
      <div class="socials">
        <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label={$t('social_facebook')}><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2a1 1 0 0 1 1-1z"/></svg></a>
        <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label={$t('social_instagram')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
      </div>
    </div>
  </div>
</footer>

<style>
  .hours-summary {
    margin-top: 1rem;
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    line-height: 1.5;
    color: var(--sage);
    max-width: 28ch;
  }

  .footer-eopyy {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    margin-top: 1.2rem;
  }

  .footer-eopyy img {
    height: 56px;
    width: auto;
    filter: brightness(1.05);
  }

  .footer-insurance {
    margin: 0;
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    line-height: 1.45;
    color: var(--sage);
    max-width: 28ch;
  }

  .credit {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.35em;
    margin: 0;
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    color: var(--muted);
    opacity: 0.9;
  }

  .heart {
    display: inline-flex;
    color: var(--clay-soft);
    line-height: 1;
  }

  .heart svg {
    width: 0.85em;
    height: 0.85em;
  }

  .credit a {
    color: var(--sage);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: color 0.3s var(--ease), border-color 0.3s var(--ease);
  }

  .credit a:hover {
    color: var(--clay-soft);
    border-bottom-color: var(--clay-soft);
  }

  .footer-bottom {
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
  }
</style>
