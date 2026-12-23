# Paarangat Jain — Portfolio

A Melbourne software developer’s projects, experience and education, built with TanStack Start, React and TypeScript.

![Portfolio home page](static/images/portfolio.png)

## Development

Use Node 22.13 or newer and npm. Run `npm ci` followed by `npm run dev`. The router generates its route tree during development and builds.

Run `npm run check` for TypeScript. Run `npm run build` before `npm test` so the tests can inspect the prerendered pages.

## Content

Edit projects, experience and education in [content.js](src/lib/data/content.js), and the marquee skills list in [SkillsMarquee.tsx](src/lib/SkillsMarquee.tsx). Set a project's `featured` flag to show it on the homepage. Put screenshots in `static/images/` and replace `static/Paarangat-Jain-Resume.pdf` to update the résumé.

## Deployment

GitHub Actions publishes `dist/client/` to GitHub Pages on pushes to main. The build prerenders the homepage and About page. See [architecture](architecture.md) for the route and asset layout.

The earlier portfolio drew inspiration from [Aditya Tripathi’s portfolio](https://github.com/aditya04tripathi/aditya04tripathi).

© 2026 Paarangat Jain
