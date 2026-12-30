import { z } from 'astro/zod';
import { ActionError, defineAction } from 'astro:actions';
import { env } from 'cloudflare:workers';

import { site } from '@/data/site';

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z
        .string({ error: 'Please tell me your name.' })
        .trim()
        .min(1, 'Please tell me your name.')
        .max(100),
      email: z.email('That doesn’t look like an email address.').max(200),
      message: z
        .string({ error: 'Please write a message.' })
        .trim()
        .min(10, 'Your message is a bit short. Say a little more?')
        .max(5000, 'Please keep it under 5000 characters.'),
      // Honeypot: hidden from people, but bots tend to fill it in.
      website: z.string().nullish(),
      'cf-turnstile-response': z.string({ error: 'Please complete the spam check.' }),
    }),
    handler: async (input, context) => {
      // Pretend bots succeeded so they don't retry.
      if (input.website) return { ok: true };

      const ip = context.request.headers.get('CF-Connecting-IP') ?? context.clientAddress;

      const { success: withinLimit } = await env.CONTACT_RATE_LIMIT.limit({ key: ip });
      if (!withinLimit) {
        throw new ActionError({
          code: 'TOO_MANY_REQUESTS',
          message: 'That’s a lot of messages. Please wait a minute and try again.',
        });
      }

      const verification = await fetch(TURNSTILE_VERIFY_URL, {
        method: 'POST',
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: input['cf-turnstile-response'],
          remoteip: ip,
        }),
      });
      const { success: isHuman } = await verification.json<{ success: boolean }>();
      if (!isHuman) {
        throw new ActionError({
          code: 'FORBIDDEN',
          message: 'The spam check failed. Please refresh the page and try again.',
        });
      }

      try {
        await env.EMAIL.send({
          from: { email: 'contact@ricardo.dev', name: 'ricardo.dev contact form' },
          to: site.email,
          replyTo: { email: input.email, name: input.name },
          subject: `New message from ${input.name}`,
          text: [
            `From: ${input.name} <${input.email}>`,
            '',
            input.message,
            '',
            '—',
            'Sent from the contact form on ricardo.dev. Reply to this email to answer.',
          ].join('\n'),
        });
      } catch (error) {
        console.error('Failed to send contact email', error);
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: `Sorry, your message couldn’t be sent. Please email me at ${site.email} instead.`,
        });
      }

      return { ok: true };
    },
  }),
};
