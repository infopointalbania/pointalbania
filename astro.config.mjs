import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://pointalbania.com',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  security: {
    allowedDomains: [
      { hostname: 'pointalbania.com', protocol: 'https' },
      { hostname: 'www.pointalbania.com', protocol: 'https' },
      { hostname: 'localhost', protocol: 'http' },
      { hostname: '127.0.0.1', protocol: 'http' }
    ]
  },
  integrations: [tailwind()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'sq', 'fr', 'it', 'de', 'ru', 'he'],
    routing: 'manual'
  }
});
