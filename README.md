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

Create a free form in [Web3Forms](https://web3forms.com/) and connect the email address where you want to receive messages. Copy its access key into `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` for local development. The browser submits directly to Web3Forms. The key identifies the form and is visible in the browser. Submissions include the visitor's email as the reply address.

## Deploy to Vercel

Import the repository into Vercel and select this project directory as the root if it is inside a parent repository. Use the detected Next.js preset and default build settings with Node.js 22. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the applicable Vercel environments before deploying. Redeploy after changing the key and submit a test message to confirm inbox delivery. Vercel supplies the production URL used for the social sharing metadata.