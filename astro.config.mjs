// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.allthatspainted.com',
  // Wix URLs have no trailing slash; keep them identical so existing links keep working.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
