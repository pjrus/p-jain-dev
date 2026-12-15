<script>
  import { base } from '$app/paths';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import '../app.css';

  let { children } = $props();
</script>

<SiteHeader />

<main id="main-content">
  {@render children()}
</main>

<footer class="site-footer closing">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-identity">
        <a class="footer-name" href={`${base}/#top`} aria-label="Paarangat Jain, back to top">Paarangat Jain</a>
        <span class="footer-meta">Melbourne, Australia</span>
      </div>

      <nav class="footer-nav" aria-label="Footer navigation">
        <a href={`${base}/Paarangat-Jain-Resume.pdf`} target="_blank" rel="noreferrer">Résumé</a>
        <a class="social-link--github" href="https://github.com/pjrus" target="_blank" rel="noreferrer">GitHub</a>
        <a class="social-link--linkedin" href="https://www.linkedin.com/in/paarangat-jain-6aa1321ba/" target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
    </div>
  </div>
</footer>
