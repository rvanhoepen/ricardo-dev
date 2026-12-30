## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Linting and formatting

Linting uses [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (`.oxlintrc.json`, type-aware via `tsrs`) and formatting uses [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) (`.oxfmtrc.json`). Type checking uses `astro check`. Before committing, run:

```
npm run fmt
npm run lint
npm run check
```

A pre-commit hook (`simple-git-hooks`, configured in `package.json`) runs `fmt:check`, `lint`, and `check`, and blocks the commit if any fail. Fix the problems rather than disabling rules or bypassing the hook. `npm run lint:fix` applies safe automatic fixes.

## Links

External links (any `http` or `https` URL outside ricardo.dev) must always open in a new tab, with `target="_blank"` and `rel="noopener noreferrer"`. Keep any existing `rel` values, such as `me`. This applies to links in components and pages as well as in Markdown and MDX content.

Internal links and `mailto:` links open normally, in the same tab.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages:

```
type(scope): message
```

- `type` is one of `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `perf`, `test`, `build`, or `ci`.
- `scope` is optional. This site is small, so omit it when the message already makes the affected area clear (e.g. `fix: sort posts newest first`). Add it only when it disambiguates (e.g. `feat(blog): add tag pages`).
- Write the message in lowercase imperative mood, without a trailing period.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
