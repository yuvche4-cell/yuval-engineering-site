// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yuvalengineering.co.il',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false }
});
