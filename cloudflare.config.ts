import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'ricardo-dev',
    compatibilityDate: '2026-12-30',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    domains: ['ricardo.dev'],
    assets: {
      // Serve src/pages/404.astro for unknown URLs.
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),

      // Contact form: messages go from contact@ to hello@, nowhere else.
      // Locally the binding is simulated: emails are logged, not sent.
      // Set `dev: { remote: true }` to send real email while developing.
      EMAIL: bindings.sendEmail({
        destinationAddress: 'hello@ricardo.dev',
        allowedSenderAddresses: ['contact@ricardo.dev'],
      }),

      // At most 3 messages per minute from the same visitor.
      CONTACT_RATE_LIMIT: bindings.rateLimit({
        namespace: '1001',
        simple: { limit: 3, period: 60 },
      }),

      // Turnstile secret key. Locally from .dev.vars, in production via
      // `npx cf secret put TURNSTILE_SECRET_KEY`.
      TURNSTILE_SECRET_KEY: bindings.secret(),
    },
    observability: {
      enabled: true,
    },
  },
});
