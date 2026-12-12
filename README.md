# Kazel Portfolio Quest

A single-page portfolio for Kazel Tuazon, with three skill levels, an experience timeline, four project quests, and her original pixel character.

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Content and links live in `data/portfolio.ts`. The original downloadable CV is in `public/file/`.

## Contact delivery

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the access key for Kazel’s Web3Forms inbox. The browser submits directly to Web3Forms and the provider’s form identifier is visible in the browser. Leave the value empty to show the unavailable state. Keep configured environment files outside Git.

When inbox testing is authorized, submit a test message, confirm delivery, and check that replying targets the visitor’s address.

## Verification and Vercel

Stop the dev server before building. Run:

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The live portfolio uses the Vercel project connected to the `main` branch of `kazelarwen/portfolio`. Use the repository root, the default Next.js preset and build settings, and Node.js 22.x. Add the Web3Forms environment variable in the relevant Vercel environments before deploying. The production URL from Vercel supplies canonical and social metadata. Set `SITE_URL` to the complete URL if a custom canonical domain is needed. Rebuild after changing these values.

Keep the updated CV, HTML prototype, and editable LibreSprite source outside the public repository. The website uses only the original public CV and the exported sprite PNG.
