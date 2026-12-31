# Rochester Classical Guitar Society

A starter website built with [Next.js](https://nextjs.org/), React, and TypeScript.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Edit the content with Sanity

This site integrates [Sanity](https://www.sanity.io/) for content editing.
The embedded Sanity Studio is available at **`/studio`** (for example,
<https://rochester-classical-guitar.netlify.app/studio>).

To connect a Sanity project:

1. Create a project at <https://www.sanity.io/manage> with a dataset named
   `production`.
2. Copy `.env.example` to `.env.local` and set
   `NEXT_PUBLIC_SANITY_PROJECT_ID` to your project ID. Set the same
   environment variables in Netlify (Site configuration → Environment
   Variables).
3. In your Sanity project's API settings, add your site origins to the CORS
   origins with credentials allowed:
   - `http://localhost:3000`
   - `https://rochester-classical-guitar.netlify.app`
4. Redeploy, then visit `/studio` and sign in with your Sanity account.

Content types live in `src/sanity/schemaTypes/`:

- **Event** — title, start/end, venue, description, and ticket URL. Upcoming
  occurrences are shown on the Calendar page (`/events`).
- **Event exception** — cancel or move one occurrence of a recurring event.

### Recurring events

Turn on **Recurring event** on an Event to repeat it daily, weekly, monthly,
or yearly, every N periods, at the first occurrence's time of day
(America/New_York, so daylight saving is handled). Monthly and yearly events
can repeat on the same day of the month or on an nth weekday (for example,
the first Sunday of every month), and a series can end never, on a date, or
after a number of occurrences.

To change a single occurrence — for example, move one month from the first
Sunday to the second, or cancel it entirely — create an **Event exception**
document: pick the recurring event, enter the original occurrence date, and
choose cancel or reschedule (with optional title/venue/description/ticket
overrides for that occurrence). The Calendar page expands the next 12 months
of occurrences and applies exceptions automatically.
- **Site settings** — title, navigation logo, favicon, home page hero
  (headline, description, image, and button labels/links), tagline,
  description, and contact/social links. Upload a logo or favicon image
  there to replace the built-in defaults; leave fields empty to keep the
  defaults.

Until a Sanity project is configured, the site falls back to the placeholder
content in `src/data/site.ts`, and `/studio` shows setup instructions.

### Instant updates with a revalidation webhook

Pages refresh from Sanity every 60 seconds, but for immediate updates add a
webhook so publishing in Sanity revalidates the site right away:

1. Set a `SANITY_REVALIDATE_SECRET` environment variable in Netlify (and
   `.env.local`) to a long random value.
2. In Sanity Manage, open your project → API → Webhooks → Create webhook:
   - **URL:** `https://rochester-classical-guitar.netlify.app/api/revalidate`
   - **Dataset:** `production`
   - **Trigger on:** Create, Update, Delete
   - **Secret:** the same value as `SANITY_REVALIDATE_SECRET`

The endpoint (`src/app/api/revalidate/route.ts`) verifies the webhook
signature, then revalidates the home, Calendar, About, and Contact pages.

## Edit the fallback content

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

This site is deployed on [Netlify](https://www.netlify.com/) from the GitHub
repository: every push to `main` publishes an updated site automatically.
Build settings live in `netlify.toml` (Node 22, `npm run build`), and Netlify's
Next.js runtime is installed automatically.

Set these environment variables in Netlify (Site configuration → Environment
variables), with scopes covering Builds and Functions:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_API_VERSION`
- `SANITY_REVALIDATE_SECRET`

Environment variable changes require a redeploy to take effect.

## Good next steps

1. Add the real logo, photos, contact email, and social links.
2. Replace the example events with confirmed dates, venues, and ticket links.
3. Add membership / donation links.
4. Add a mailing-list signup or contact form.
5. Add past festival and guest-artist pages as the archive grows.
