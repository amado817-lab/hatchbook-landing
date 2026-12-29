import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { launchApproved, site } from './src/config/site';

/** Nothing goes live by accident: a merge can't replace the live site until launchApproved is true. */
const launchGuard = {
  name: 'launch-guard',
  hooks: {
    'astro:config:setup': () => {
      const production = process.env.VERCEL_ENV === 'production' || process.env.WORKERS_CI_BRANCH === 'main';
      if (production && !launchApproved) throw new Error('Production build stopped: launchApproved is false in src/config/site.ts');
    },
  },
};

export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  integrations: [sitemap(), launchGuard],
  vite: { build: { assetsInlineLimit: 0 } },
});
