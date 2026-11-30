# Mohammad Abdullah — Portfolio

Personal portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Commands

- `npm run dev` — start the local development server
- `npm run build` — type-check and build the production bundle into `dist/`
- `npm run lint` — run ESLint
- `npm run preview` — preview the built site locally
- `npm run deploy` — build and publish `dist/` to the `gh-pages` branch

## Updating content

All profile details, navigation items, links, projects, experience, skills, and awards live in [`src/content/site.ts`](src/content/site.ts).

To replace the resume PDF, swap `src/mohammad_Abdullah_resume.pdf`.

## Changing the hero photograph

The hero uses responsive wide JPEG assets at `src/assets/porsche-wide-960.jpg` (960x600) and `src/assets/porsche-wide-1600.jpg` (1600x1000), imported in `src/components/Hero.tsx`.
