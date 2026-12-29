# Hatchbook landing site

The public site for [Hatchbook](https://app.gethatchbook.com) and Chicken Math 101. It is a static [Astro](https://astro.build) site, made for Vercel.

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

`launchApproved` in `src/config/site.ts` is `false`. Until Amado approves the launch and it is set to `true`, Vercel production builds stop, and every page asks search engines not to index it. Preview builds work.

Before launch:

- Remove "coming soon" from the move to Hatchbook once that feature is live. Search `src` for "coming soon".
- Turn on Web Analytics in the Vercel project. Page views work on every plan; sign-up click counts need Pro.
