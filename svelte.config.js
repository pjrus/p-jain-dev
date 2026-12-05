import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
  preprocess: [vitePreprocess()],

  kit: {
    paths: {
      // GitHub Pages serves project sites from the repository name.
      base: process.env.BASE_PATH ?? '',
    },
    // Every route is prerendered, so the build is a folder of static files that
    // any host can serve — no Node runtime required.
    adapter: adapter({
      // Serves as the 404 document for hosts that ask for one.
      fallback: '404.html',
    }),
  },
};
