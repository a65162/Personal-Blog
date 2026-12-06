import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: 換成你的網域。canonical 網址與 sitemap 都由這個值產生。
export default defineConfig({
  site: 'https://example.com',
  integrations: [sitemap()],
});
