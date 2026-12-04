import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://aivoicedb.com',
  output: 'static',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  session: {
    driver: 'memory',
  },
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
