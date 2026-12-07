// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// URL pública canónica. En Vercel la principal es www.poyagorda.com (poyagorda.com redirige a ella,
// conservando la ruta). Si cambias la redirección en Vercel, cambia también esto.
const site = (process.env.SITE_URL || 'https://www.poyagorda.com').replace(/\/$/, '').replace('https://poyagorda.com', 'https://www.poyagorda.com');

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
      filter: (page) => !/\/(confirmado|enlace-caducado|navidad|404)$/.test(page) && new URL(page).pathname !== '/',
    }),
  ],
});
