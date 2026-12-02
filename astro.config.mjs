import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site's public address. It lives in a sub-folder of github.io, so `base` is set;
// with a domain of its own, put the domain in `site` and delete `base`.
export default defineConfig({
  site: 'https://debaiudh97.github.io',
  base: '/string-theory-group',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
