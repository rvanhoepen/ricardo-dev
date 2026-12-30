<p align="center">
  <a href="https://ricardo.dev"><img src="public/og.png" alt="ricardo.dev: Hi, I'm Ricardo." width="720"></a>
</p>

<h1 align="center">ricardo.dev</h1>

<p align="center">
  My personal website and blog. Mostly static, and a little bit playful.
  <br>
  <a href="https://ricardo.dev"><strong>ricardo.dev</strong></a> ·
  <a href="https://ricardo.dev/blog/">Writing</a> ·
  <a href="https://ricardo.dev/projects/">Projects</a> ·
  <a href="https://ricardo.dev/rss.xml">RSS</a>
</p>

---

## What's inside

- **Five colour themes.** System (follows your OS), Paper, Ink, Marmalade and Night swim. Every colour is a CSS custom property built on `light-dark()`, and even the favicon and code blocks change with the theme.
- **Writing and projects** as Markdown/MDX content collections, validated by a schema. Drafts show up locally and never make it to production.
- **Code blocks** highlighted by Shiki at build time, with line highlights and diffs.
- **A contact form** with no third-party services: an Astro Action on a Cloudflare Worker, a honeypot, a rate limit, Turnstile, and Cloudflare's email binding.
- **Barely any JavaScript.** Pages are plain HTML. Scripts are limited to the theme picker and the contact form.
- **The boring essentials:** RSS feed, sitemap, social preview image, a 404 page, and responsive images.

## Built with

|           |                                                                                                                                     |
| :-------- | :---------------------------------------------------------------------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build) with MDX                                                                                               |
| Styling   | Plain CSS, no framework                                                                                                             |
| Fonts     | [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://rsms.me/inter/), self-hosted via the Astro Fonts API     |
| Hosting   | [Cloudflare Workers](https://developers.cloudflare.com/workers/) with static assets                                                 |
| Tooling   | [Oxlint](https://oxc.rs/docs/guide/usage/linter), [Oxfmt](https://oxc.rs/docs/guide/usage/formatter), `astro check`, GitHub Actions |

## Getting started

You need Node.js 22.23.4 or newer.

```sh
npm install
cp .dev.vars.example .dev.vars   # local secrets for the contact form
npm run dev                      # http://localhost:4321
```

`astro dev` runs the site in Cloudflare's real Workers runtime, so the contact form works locally too. The email binding is simulated: messages are printed in the terminal and saved under `.cloudflare/tmp/`, and nothing is sent. Turnstile uses Cloudflare's test keys, which always pass.

### Commands

| Command           | What it does                                            |
| :---------------- | :------------------------------------------------------ |
| `npm run dev`     | Start the dev server                                    |
| `npm run build`   | Build the site into `.cloudflare/output/`               |
| `npm run preview` | Preview the production build locally                    |
| `npm run deploy`  | Build and deploy to Cloudflare                          |
| `npm run fmt`     | Format everything with Oxfmt                            |
| `npm run lint`    | Lint with Oxlint (`lint:fix` to auto-fix)               |
| `npm run check`   | Generate Worker types and type-check with `astro check` |

A pre-commit hook runs the format check, lint and type check, just like CI.

## Writing

Posts live in `src/content/blog/` and projects in `src/content/projects/`. A post needs a little frontmatter:

```md
---
title: My new post
description: One sentence for the post list, RSS feed and search results.
pubDate: 2027-01-15
tags: [css, astro]
draft: true # remove when it's ready
---
```

Use `.mdx` to drop in components, like captioned images:

```mdx
import Figure from '@/components/Figure.astro';
import screenshot from '@/assets/blog/my-post/screenshot.png';

<Figure src={screenshot} alt="What the image shows" caption="A caption." />
```

To start a project write-up, copy `src/content/projects/_template.md`. Files starting with `_` are ignored. Set `pinned: true` to show a project on the homepage, and `order` to sort pinned projects.

## Project structure

```text
src/
├── actions/       # Contact form action (runs on the Worker)
├── assets/        # Images processed at build time
├── components/    # Header, footer, theme picker, cards, figure, contact form
├── content/       # Blog posts and project write-ups (Markdown/MDX)
├── data/          # Site settings: name, email, nav, socials
├── layouts/       # Base page layout and meta tags
├── lib/           # Helpers: posts, projects, themes, favicon, dates
├── pages/         # Routes, RSS feed, favicons
└── styles/        # Global CSS, themes and prose styles
```

## Deploying

Every push to `main` deploys to Cloudflare Workers from [GitHub Actions](.github/workflows/ci.yml), after formatting, lint, type checks and the build pass. Pull requests get the same checks plus a deploy dry run. Configuration lives in [`cloudflare.config.ts`](cloudflare.config.ts).

The workflow needs these repository settings (_Settings → Secrets and variables → Actions_):

| Name                        | Kind               | What it is                                                                                  |
| :-------------------------- | :----------------- | :------------------------------------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`      | Secret             | API token with _Workers Scripts: Edit_ and _Workers Routes: Edit_ on the `ricardo.dev` zone |
| `CLOUDFLARE_ACCOUNT_ID`     | Secret             | Your Cloudflare account ID                                                                  |
| `PUBLIC_TURNSTILE_SITE_KEY` | Variable or secret | The Turnstile site key (public)                                                             |
| `TURNSTILE_SECRET_KEY`      | Secret, optional   | The Turnstile secret. Leave it out if it's set on the Worker in Cloudflare instead          |

One-time setup for the contact form:

1. **Email Service:** onboard `ricardo.dev` under _Compute → Email Service → Email Sending_, and verify `hello@ricardo.dev` as a destination address.
2. **Turnstile:** create a widget for `ricardo.dev` in Managed mode, and store its keys as above.

To deploy by hand instead, log in with `npx cf auth login` and run:

```sh
PUBLIC_TURNSTILE_SITE_KEY=<site key> npm run deploy
```

## License

The **code** is [MIT](LICENSE): borrow whatever you like. The **writing** in `src/content/` is [CC BY-NC 4.0](LICENSE-CONTENT): share it with credit, but not commercially.
