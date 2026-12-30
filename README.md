# Rochester Classical Guitar Society

A starter website built with [Next.js](https://nextjs.org/), React, and TypeScript.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Edit the content

Start with `src/data/site.ts`. That file contains:

- the society name and description
- contact email and social links
- example events
- program descriptions

Replace every `TODO` and example event with confirmed information before publishing.

Pages live in:

- `src/app/page.tsx` — home
- `src/app/events/page.tsx` — events
- `src/app/about/page.tsx` — about
- `src/app/contact/page.tsx` — contact

Shared header/footer components live in `src/components/`, and the visual design is in `src/app/globals.css`.

## Check the production build

```bash
npm run typecheck
npm run build
```

## GitHub

This project lives at
<https://github.com/rocclassicalguitar/rochester-classical-guitar>.

To work on it locally:

```bash
git clone https://github.com/rocclassicalguitar/rochester-classical-guitar.git
cd rochester-classical-guitar
npm install
npm run dev
```

## Deploy

The easiest deployment path is [Vercel](https://vercel.com/): import the GitHub repository, keep the detected Next.js settings, and deploy. Every push to `main` can then publish an updated site automatically.

Netlify and other Next.js hosts will also work.

## Good next steps

1. Add the real logo, photos, contact email, and social links.
2. Replace the example events with confirmed dates, venues, and ticket links.
3. Add membership / donation links.
4. Add a mailing-list signup or contact form.
5. Add past festival and guest-artist pages as the archive grows.
