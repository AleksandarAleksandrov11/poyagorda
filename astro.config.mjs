// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// URL pública canónica: poyagorda.com (sin www). En Vercel, www.poyagorda.com debe redirigir aquí.
const envSite = (process.env.SITE_URL || '').replace(/\/$/, '');
const site = !envSite || envSite === 'https://www.poyagorda.com' ? 'https://poyagorda.com' : envSite;

export default defineConfig({
  site,
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !/\/(confirmado|enlace-caducado|navidad|404)$/.test(page),
    }),
  ],
});
