<script>
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import ArrowIcon from '$lib/components/ArrowIcon.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';
</script>

<SeoHead
  title={`${page.status} — Paarangat Jain`}
  description="The requested page could not be found."
  path={page.url.pathname.startsWith(base) ? page.url.pathname.slice(base.length) || '/' : page.url.pathname}
  noindex
/>

<section class="error-page shell section page-section">
  <div class="error-card">
    <p class="error-code"><span class="error-marker">&gt;</span> {page.status}</p>
    <p class="error-message">{page.error?.message ?? 'That page could not be found.'}</p>
    <a class="text-link" href={`${base}/`}>Back to the home page <ArrowIcon /></a>
  </div>
</section>

<style>
  .error-card {
    display: grid;
    justify-items: start;
    gap: var(--s-3);
    padding: clamp(24px, 3vw, 36px);
    border: 1px solid var(--line);
    background: var(--surface);
  }

  .error-code {
    font-family: var(--font-mono);
    font-size: var(--t-h3);
    font-weight: 500;
    color: var(--ink);
  }

  .error-marker {
    color: var(--accent-light, var(--accent));
  }

  .error-message {
    color: var(--muted);
    max-width: var(--measure);
  }
</style>
