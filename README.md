# RAYAN KSA — Engineering Portfolio

Personal portfolio for Rayan Albalawi, focused on network and infrastructure engineering, enterprise networking, hybrid cloud and operations.

**Saudi Mind. Global Vision.**

## Development

```bash
npm ci
npm run dev
npm run build
npm run preview
```

The Vite base is relative (`./`) so the compiled site works at the custom domain root and under a GitHub project path. The live site is https://rayanksa.tech/. In GitHub Settings → Pages, select Deploy from a branch → `gh-pages` → `/ (root)`. Do not deploy uncompiled source from `main`. `npm run deploy` builds and publishes `dist/` to `gh-pages`; `public/CNAME` preserves the custom domain and `.nojekyll` disables Jekyll processing.

## Content & branding

- `src/portfolioData.js`: project case studies, experience, expertise, achievements and public contact links.
- `src/App.jsx`: accessible responsive navigation, project filtering and case-study dialogs.
- `src/NetworkConsole.jsx`: interactive logical lab topology, component inspector, illustrative CLI samples and animated links.
- `src/assets/console/`: illustrative, generated visual assets (Riyadh skyline, night-time field operations, project and equipment images). These visuals are not photographs of Rayan or employer sites.
- `src/index.css` and `src/App.css`: approved green RAYAN KSA brand colors and responsive engineering-console layout.
- `src/assets/brand/`: approved vector identity, locally served Space Grotesk fonts and OFL license.
- The original project photographs remain in `assets/images/`, imported using Vite.

The Hybrid Enterprise Network Infrastructure case study is explicitly marked as in progress. The topology is a simplified logical concept, not a production network diagram. Do not add employer configurations, live addressing, credentials or restricted data to this public repository. Confirm current job title, inventory figures, achievement details and certification status before publishing.

© Rayan Albalawi. All rights reserved.
