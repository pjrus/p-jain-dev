# Architecture

TanStack Start prerenders the React routes during the Vite build. GitHub Pages serves the contents of `dist/client/`. The server bundle runs during prerendering and stays out of the Pages artifact.

- `src/router.tsx` creates the router using the generated `src/routeTree.gen.ts`.
- `src/routes/__root.tsx` owns the HTML document, global styles and navigation.
- `src/routes/index.tsx` renders the introduction, featured projects, experience and contact form.
- `src/routes/about.tsx` renders the biography, education and skills.
- `src/lib/head.ts` produces metadata for each route. Update the canonical origin there and in the static sitemap, robots file and CNAME if the domain changes.
- `src/lib/contact.js` validates form fields and encodes a mailto link. The visitor reviews and sends the draft in their mail application.
- Vite copies `static/` to the public output. Fonts are bundled from Fontsource.

The homepage renders Summit, the skills marquee, featured projects, experience and contact in that order. The Melbourne clock starts after hydration to keep the static markup independent of build time.

The marquee repeats one list for a continuous transform loop. The second copy is hidden from assistive technology. Reduced motion and script-free browsing show a single wrapping list.

Project cards use native horizontal scrolling and snapping above 760 CSS pixels. The previous and next buttons scroll one card at a time. Smaller screens stack the same content in document order.
