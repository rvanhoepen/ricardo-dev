---
name: Harpeek
summary: A fast, local CLI for HAR files. Analyse a capture, compare two fairly, and scan for leaked secrets before you share one. Written in Blood.
logo: ../../assets/projects/harpeek.svg
stack: [Blood, CLI, TUI]
links:
  live: https://harpeek.dev
  repo: https://github.com/rvanhoepen/harpeek
status: active
startDate: 2026-12-26
pinned: true
order: 2
---

## What it does

HAR files are the network exports from browser DevTools. They're great for debugging performance, and terrible to share: they're full of URLs with tokens, cookies, headers and response bodies. Harpeek works with them locally, from the terminal:

- **Analyse** one capture: latency, failures, transfer sizes, cache use and page timing, with findings ranked by impact, such as slow servers, API waterfalls, and oversized, uncompressed or repeated requests.
- **Compare** two captures, with a verdict built only from numbers that are fair to compare, and a warning when different cache use makes them unfair.
- **Scan** a capture for what it would leak if you shared it: tokens, session cookies, API keys and personal data, named with their values masked.
- **Inspect** it full screen in the terminal: requests, a waterfall, findings and exposures, down to a single request.

Reports come as text, Markdown for pull requests, or JSON for scripts. It runs on Linux and macOS, and on Windows through WSL 2.

## Decisions

### Findings you can act on

Every finding says how much it matters, how sure Harpeek is, what it's based on, what fixing it could save, and which requests to look at. When the evidence is thin, it says so: a chain of API requests that looks sequential might be a coincidence, because a HAR doesn't record why a request waited.

### Private by default

Harpeek runs entirely on your machine and never uploads anything. Reports identify requests by entry number (`#12`) and never include URLs, headers, cookies, page titles or bodies. Hosts only appear when you ask. The inspector shows redacted paths like `/api/users/:id/orders`, and `harpeek scan` masks what it finds to at most the first four and last two characters of a long token.

### Honest comparisons

A before-and-after comparison is only meaningful if both captures used the cache the same way. Instead of printing a misleading verdict, Harpeek says when two captures aren't comparable, and explains how to capture ones that are.

### Built for agents too

Coding agents can run Harpeek instead of reading a multi-megabyte HAR full of secrets. The repository includes a skill that tells them how.

### Written in Blood

Harpeek is written in [Blood](https://blood-lang.org), a new language from Anomaly, the team behind [OpenCode](https://opencode.ai). I built Harpeek as an experiment, to see how capable the language is, and how well agents can build with it.

## Try it

```sh
brew install rvanhoepen/tap/harpeek

harpeek analyze before.har
harpeek compare before.har after.har
harpeek scan leaky.har
```

The [documentation](https://harpeek.dev) has install options for Linux and macOS, example captures, and a reference for every command.
