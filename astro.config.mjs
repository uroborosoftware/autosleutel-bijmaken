import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://auto-sleutelkwijt.nl',
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
});
