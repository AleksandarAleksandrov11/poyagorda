// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// URL pública canónica. En Vercel la principal es www.poyagorda.com (poyagorda.com redirige a ella),
// así que la canónica, el sitemap y los enlaces de los correos usan www. Si alguien deja SITE_URL
// en Vercel apuntando al dominio sin www, se corrige aquí para que nunca vuelvan a chocar.
const envSite = (process.env.SITE_URL || '').replace(/\/$/, '');
const site =
  !envSite || envSite === 'https://poyagorda.com' ? 'https://www.poyagorda.com' : envSite;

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
