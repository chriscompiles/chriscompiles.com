import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chriscompiles.com',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // Emit both palettes as CSS variables; global.css picks one with the system theme.
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },
});
