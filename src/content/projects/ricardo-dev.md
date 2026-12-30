---
name: ricardo.dev
summary: My personal website and blog. Hand-built with Astro, written in Markdown, and open source.
stack: [Astro, TypeScript, MDX, CSS, Oxc]
links:
  live: https://ricardo.dev
  repo: https://github.com/rvanhoepen/ricardo-dev
status: active
startDate: 2026-12-01
pinned: true
order: 1
---

## Why

I wanted a place on the web that's mine: somewhere to write, keep track of projects, and try out new CSS without asking anyone for permission.

## Stack

- **Astro** for static pages, with content collections for posts and projects.
- **MDX** so a post can include a component when Markdown isn't enough.
- **Plain CSS** with custom properties. No framework, no utility classes.
- **Oxlint and Oxfmt** for linting and formatting, plus `astro check` for types.
- **GitHub Actions** to check formatting, lint, types and the build on every push.

## Decisions

### Themes built on `light-dark()`

The default theme follows the operating system. Every colour is defined once with CSS `light-dark()`, so supporting both modes didn't mean writing every colour twice. The extra themes (Marmalade and Night swim) just override the same handful of custom properties.

### A theme picker without a framework

The picker uses the native popover API, so closing on Escape or an outside click comes for free. A tiny inline script applies the saved theme before the first paint to avoid a flash of the wrong colours.

### Code and writing licensed separately

The code is MIT, so anyone can borrow it. The writing is CC BY-NC 4.0: share it with credit, but not commercially.

## Problems

- **Disappearing spaces.** Astro's compiler dropped the whitespace at some line breaks between inline links, which glued words together in the footer. The fix was explicit `{' '}` spaces.
- **A theme button that grows.** The button expands on hover to reveal its label. Growing the grid column from `0fr` to `1fr` animates it to the text's natural width without hard-coding one.

## What's next

An RSS feed, a sitemap, social preview images, and tag pages for the blog.
