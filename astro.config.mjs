import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.marceaub.lat',
  output: 'static',
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
});
