# Kazel Tuazon — Portfolio

A Next.js App Router migration of the original portfolio. The homepage includes About, What I do, Projects, and Contact.

## Local development

Use Node.js 22 and npm. Run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify a production build, stop the development server and run the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Edit content

Update the skill groups, project descriptions and links, or social links in the corresponding TypeScript files in `data/`. Update hero copy in `app/page.tsx` and metadata in `app/layout.tsx`. The original images and downloadable CV live in `public/`. Keep asset paths case-sensitive.

## Contact delivery

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` to a Resend sending key, `CONTACT_FROM_EMAIL` to an address from a verified Resend sending domain, and `CONTACT_TO_EMAIL` to your preferred receiving address. These variables stay on the server. Form messages include the sender’s email as the reply address. Check inbox receipt with a test submission after configuring the provider.

## Deploy to Vercel

Import the repository into Vercel and select this project directory as the root if it is inside a parent repository. Use the detected Next.js preset and default build settings with Node.js 22. Add the contact delivery variables to the applicable Vercel environments and deploy. Vercel supplies the production URL used for the social sharing metadata.