import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://poraodacerveja.com.br',
  trailingSlash: 'always',
  output: 'static',
  adapter: netlify(),
  integrations: [sitemap()],
});
