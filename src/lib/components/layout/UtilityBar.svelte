<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { site } from '$lib/data/site';
  import { t, pick } from '$lib/i18n';
  import { getClinicStatus } from '$lib/utils/hours';

  let status = $state(getClinicStatus());
  let timer: ReturnType<typeof setInterval> | undefined;

  onMount(() => {
    const tick = () => {
      status = getClinicStatus();
    };
    tick();
    timer = setInterval(tick, 60_000);
  });

  onDestroy(() => {
    if (timer) clearInterval(timer);
  });
</script>

<div class="utility">
  <div class="wrap utility-inner">
    <span class="u-item u-address">
      <span class="dot" aria-hidden="true"></span>
      <span class="u-text">{$pick(site.address.short)}</span>
    </span>

    <a class="u-item u-phone" href="tel:{site.phoneTel}">
      <span class="dot" aria-hidden="true"></span>
      <span class="u-text">{site.phone}</span>
    </a>

    <a class="u-item u-email" href="mailto:{site.email}">
      <span class="dot" aria-hidden="true"></span>
      <span class="u-text">{site.email}</span>
    </a>

    <span class="u-item u-status" aria-live="polite">
      <span class="status-dot" class:open={status.isOpen} class:closed={!status.isOpen} aria-hidden="true"></span>
      <span class="u-text status-text">{status.isOpen ? $t('util_open_now') : $t('util_closed_now')}</span>
    </span>

    <span class="u-item u-schedule">
      <span class="dot" aria-hidden="true"></span>
      <span class="u-text">{$t('util_hours_schedule')} · {$t('util_weekends_closed')}</span>
    </span>

    <span class="u-item u-eopyy">
      <span class="dot" aria-hidden="true"></span>
      <span class="u-text">{$t('util_eopyy')}</span>
    </span>
  </div>
</div>

<style>
  .utility-inner {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: clamp(0.55rem, 1.6vw, 1.35rem);
    flex-wrap: nowrap;
    padding-block: 0.55rem;
    overflow: hidden;
    min-width: 0;
  }

  .u-item {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
    flex: none;
    min-width: 0;
    white-space: nowrap;
    font-family: var(--mono);
    font-size: clamp(0.62rem, 1.35vw, 0.72rem);
    letter-spacing: 0.04em;
    color: inherit;
    text-decoration: none;
  }

  .u-item:hover {
    color: var(--bone);
  }

  .u-text {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--clay-soft);
    flex: none;
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex: none;
    background: var(--muted);
    transition: background 0.3s ease;
  }

  .status-dot.open {
    background: #8ecf8e;
  }

  .status-dot.closed {
    background: var(--clay-soft);
  }

  .status-text {
    font-weight: 500;
    color: var(--bone);
  }

  /* Progressive hide — always one line */
  @media (max-width: 1180px) {
    .u-eopyy {
      display: none;
    }
  }

  @media (max-width: 1024px) {
    .u-schedule {
      display: none;
    }
  }

  @media (max-width: 880px) {
    .u-email {
      display: none;
    }
  }

  @media (max-width: 720px) {
    .u-address {
      display: none;
    }
  }

  /* Mobile: open/closed + tap-to-call only */
  @media (max-width: 520px) {
    .utility-inner {
      justify-content: space-between;
      gap: 0.75rem;
    }

    .u-status {
      flex: 1 1 auto;
      min-width: 0;
    }

    .u-phone {
      flex: none;
    }
  }
</style>
