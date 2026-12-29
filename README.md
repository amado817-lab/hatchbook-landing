# Hatchbook landing site

The public site for [Hatchbook](https://app.gethatchbook.com) and Chicken Math 101. It is a static [Astro](https://astro.build) site that is moving from Vercel to Cloudflare. It works on both.

| Page | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/chicken-math-101` | `src/pages/chicken-math-101.astro` |
| `/breeders` | `src/pages/breeders.astro` |
| `/add-to-phone` | `src/pages/add-to-phone.astro`, with the steps in `src/config/browsers.ts` |

Sign-up links are in `src/config/site.ts`, and the questions are in `src/config/faqs.ts`, which also feeds the structured data.

## Commands

```sh
npm install
npm run dev      # work on the site
npm run check    # types
npm run build    # writes dist/
npm test         # build first; set CHROMIUM_PATH or run `npx playwright install chromium`
```

The app screenshots in `src/assets/shots/` show a made-up farm, never real customer data.

## Launch

Amado approved the launch on December 29, 2026, so `launchApproved` in `src/config/site.ts` is `true` and merges to `main` publish the site. Set it to `false` to stop production builds.

## Cloudflare

`wrangler.jsonc` has the settings. Cloudflare serves the pages from `dist/`, with the headers in `public/_headers`. Keep those the same as `vercel.json` until Vercel is closed.

`worker/index.ts` counts sign-up clicks. It keeps one total for each day (Central time), app and button, and nothing about the visitor. On Vercel, clicks are not counted. To read the totals, open the `hatchbook-landing-clicks` database under D1 in Cloudflare and run:

```sql
SELECT * FROM clicks ORDER BY day DESC;
```

The buttons it accepts are in `src/config/signups.ts`. `worker/clicks.sql` creates the table and has to run once in a new database.
