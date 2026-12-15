# Mahim Khan — Portfolio

A responsive English/Bangla portfolio built with React, TypeScript, and Vite. Includes an interactive engineering map, project filters, published app galleries, locally hosted technology icons and fonts, a real CV download, portrait, and working contact links.

## Production

Live at [mahim-khan-portfolio.vercel.app](https://mahim-khan-portfolio.vercel.app/).

Source code: [Mahim-Khan/mahim-khan-portfolio](https://github.com/Mahim-Khan/mahim-khan-portfolio).

Vercel project: [mahim-0b73 / mahim-khan-portfolio](https://vercel.com/mahim-0b73/mahim-khan-portfolio). GitHub integration is connected: pushes to `main` automatically trigger production deployments.

This local folder is also linked to that project. To publish directly from this folder using the CLI:

```sh
npx vercel --prod --scope mahim-0b73
```

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Production build

```sh
npm run build
npm run preview
```

The build includes TypeScript checking and produces the `dist` directory. No environment variables or backend are required. Contact actions open the visitor's email app; copy email uses the browser clipboard with a fallback.

## Deploy on Vercel

Push this folder as a repository to your Git provider, then import it into Vercel. Select **Vite**, use `npm run build`, and set the output directory to `dist`. If this folder is inside a larger repository, set its Vercel Root Directory to the portfolio folder. The included `vercel.json` defines the framework and build output.

Alternatively, run the Vercel CLI from this folder:

```sh
npx vercel
```

Sign in and follow the project prompts. After reviewing the preview, publish production with:

```sh
npx vercel --prod
```

See [Vercel's Vite documentation](https://vercel.com/docs/frameworks/frontend/vite).

## Update the content

- `src/content.ts`: contact information, project descriptions, project contributions, and expertise.
- `src/App.tsx`: hero, professional experience, architecture workflow, and about text.
- `src/components/`: project cards, dialogs, galleries, stack illustration, and technology grid.
- `src/i18n.tsx`: language context, persistence, document language, and metadata.
- `src/locales/bn.ts`: Bangla translations. Product and technology brands keep their published names; the downloadable CV remains in English.
- `src/styles.css`: responsive layout, motion, and design tokens.
- `src/showcase.css`: published app layouts and screenshot galleries.
- `src/refinements.css`: current visual refinements, technology cards, language switch, and Bangla typography.
- `public/Mahim_Khan_CV.pdf`: downloadable CV.
- `public/mahim-khan.jpg`: portrait, supplied in the CV folder.
- `index.html`: page title and sharing metadata.

Onubot, Muslim Corner, and Memorizing 99 Names of Allah each include published product screenshots, an accessible image selector, full-size image links, and source credits. Onubot also includes a captured screenshot of AnchorBlock's public company profile. See the `SOURCES.md` files in each `public/projects/` directory for provenance. The payments and automation visuals remain labeled illustrative concepts. Individual contributions and role titles are based on the supplied CV and confirmed app authorship; no client revenue, usage, or performance metrics were invented.

A 1200×630 PNG sharing card is included as `public/social-card.png`, alongside its editable SVG artwork. The production canonical URL, Open Graph URL, and absolute sharing-image URL are set in `index.html`. Update them if you move to a custom domain.

Language defaults to English and remembers the visitor's selection when local storage is available. Explicit `?lang=en` and `?lang=bn` links override the saved preference. Switching from an explicit language link updates that parameter while preserving the section anchor. Both languages use the same components and layout; Bengali has its own self-hosted font, line heights, and letter spacing.

See [THIRD_PARTY.md](./THIRD_PARTY.md) for icon licenses and design references. Verification for this visual update used the TypeScript/production build and manual browser checks at desktop, 400px, and 320px widths. No regression test suite was added.
