---
title: '2026: The Last Year We Wrote Code by Hand'
description: Looking back on the year agents became the default, and what that means for the year ahead.
pubDate: 2026-12-31
tags: [ai, agents, year-in-review]
---

Writing code got cheap this year. Knowing whether it's right didn't, and I think that gap will define 2027.

It's the last day of the year, so here's a look back. When I think about 2026, one thing stands out: it felt like the beginning of the end of writing code by hand as the default.

That's not because nobody used "AI" before. Plenty of us had autocomplete and chat windows open long before this year. But for most of 2026, writing the code yourself was still the default, and the AI helped. That's flipped. Going into 2027, almost everyone I know starts with an agent, and the code they write by hand is the exception (if there is any at all).

## From writing to planning and reviewing

I spent most of the year using OpenAI's models, most recently GPT-6 Sol, through [OpenCode](https://opencode.ai), my coding agent of choice, inside Neovim. Since Claude Opus became available through OpenCode, I've switched exclusively to Opus 5.5.

What changed most wasn't how fast the code gets written. It's how I spend my day. I write less code and read more of it. I describe what I want, check the plan, read the diff and push back where it's wrong. Planning and review used to bookend the implementation. Now they occupy most of my day, and they're where my experience matters most.

## The hard part used to be starting

For most engineers I know, the hardest part of writing software was never typing the code. It was getting started: setting up the project, talking through the constraints, gathering the facts, making a plan and writing the first tests. That's the part where side projects die and work tickets sit for a week.

Agents made all of it easier. Setting up a project takes minutes. Gathering facts and talking through constraints is a conversation instead of an afternoon of reading docs. First drafts of plans and tests take minutes. So building software now has constant momentum: there's always a next step, and it's always small.

That cuts both ways. If anyone can get a project off the ground in an afternoon, getting something off the ground stops being impressive. It's going to be harder to stand out.

But I think the developers who learn the new tools and bring their existing knowledge with them will pull ahead. The agent fills in the gaps, and if you pay attention you learn as you go instead of skipping the learning. Someone who knows what good software looks like can now ship it much faster than before, even working alone. Momentum is only useful if you're pointed in the right direction, and knowing the right direction is still our job.

I experienced this firsthand towards the end of the year while building [Harpeek](https://github.com/rvanhoepen/harpeek), an open-source developer tool. I spent far less time writing the implementation than deciding what a good one looked like: architecture, edge cases, testing and how it feels to use. I'll go into how that went, including what the agent got wrong, in tomorrow's post.

That takes discipline and knowledge. An agent does what you ask, so you have to know what to ask. Telling it to "act like a senior engineer with 100 years of experience" doesn't make it one; the experience has to come from you. You still need to know your data structures and programming paradigms, so you can tell when the agent picks the wrong one. You need to know when test-driven development is the right approach, or when table-driven tests are a good fit. The agent can write all of it, and it can even recommend an approach, but you still need enough knowledge to judge whether that approach is right for the problem. And it takes discipline to read every diff, run the tests and say "not like that" when accepting what's there would be easier.

The hardest part of the job is now knowing when to stop. Deciding what goes in the first version and what's out of scope used to be easier, because every feature carried a meaningful implementation cost. Now the first implementation of a feature might cost a prompt, so much of that natural friction is gone, and it's hard not to turn every app into a super app. Code is cheap, but every feature still has to be designed, tested, maintained and understood by the people using it. Saying no has become a skill you have to practise on purpose.

## When language choice is no longer the bottleneck

When an agent writes most of the code, familiarity with a language matters less to the person directing it. Its performance characteristics, safety guarantees, ecosystem and operational trade-offs remain just as important. For years, one of the biggest factors in choosing a programming language was whether the people on your team knew it. As that constraint weakens, we can spend more time considering which language is actually best suited to the problem.

Two things this year showed where that leads.

The first was Laravel going multi-language. With [Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust) and Laravel Go both in beta, Taylor Otwell now describes Laravel as [a multilingual, full-stack framework](https://laravelpodcast.com/episodes/laravel-is-a-multilingual-framework-with-taylor-otwell), not just a PHP one. Both are expected to be stable early in 2027. Laravel was always more about its conventions than its language. AI has lowered the cost of bringing those conventions to entirely different ecosystems.

The second was [Blood](https://blood-lang.org/), a programming language built for agents. It comes from Anomaly, the team behind OpenCode. Blood compiles to native code and WebAssembly, checks memory ownership at compile time, and is designed to give agents the fastest possible feedback on their changes through type checking, ownership verification and testing. It does that incrementally. When only a function's body changes, Blood reuses the type checks for its callers, and it only reruns the tests the change can affect. That's a great fit for the small patches agents make all day. Others have experimented with languages for agents, but Blood is the first one I've seen people actually pick up, even though it's only a few weeks old and still pre-alpha.

Both come from the same idea: when machines write the code, we can reconsider who our tools are designed for.

## Open source sped up

The other big change was how fast open source moved. Contributing used to mean learning a codebase before you could change anything. With an agent, you can understand a project well enough to fix a bug in an afternoon. Projects I follow shipped faster this year than I've ever seen. [Bun](https://bun.sh) and [Wails v3](https://v3.wails.io) are two that stood out to me: both started moving noticeably faster.

You can see signs of it in contribution graphs, too. Some developers I follow, like [Theo Browne](https://github.com/t3dotgg), [DHH](https://github.com/dhh) and [Matz](https://github.com/matz), have gone from a couple of dozen contributions a day or fewer to well over 100. Contribution counts aren't a measure of software quality, but the change in activity is striking.

There's a cost, though. Maintainers are getting far more AI-written pull requests than they can review, and plenty of them aren't good. Again, review is the bottleneck.

I suspect that's going to change how open source works. To keep the slop out, I expect fewer projects to accept unsolicited pull requests, with more maintainers relying on smaller groups of trusted contributors. Issues will stay open, because a good bug report is still worth more than a patch nobody asked for. More of the initial review and security screening will likely happen autonomously, leaving maintainers to focus their attention on the changes that actually warrant it.

## Local AI is catching up

This is the change I'm most excited about for 2027.

Professional programming doesn't need to stay on the frontier of AI for much longer. Most of my day-to-day work doesn't need the smartest model in the world. It needs a model that's good enough, reliable and fast. The frontier will keep moving, but not every programming task needs frontier-level intelligence. As smaller models improve, an increasing share of everyday software development could happen entirely on our own machines.

Tools like Blood help here too. If the compiler and the tests catch mistakes quickly, a smaller model that tries again fast can do the job. More of the checking moves out of the model and into deterministic tools.

Local models aren't there for everything yet. Long tasks and reliable tool use are still where the frontier models win. But for most tasks, the gap is closing, and I expect running a coding model on my own machine to be a real option by the end of next year.

## Into 2027

If 2026 was the year writing code by hand stopped being the default, 2027 is the year we find out what developers are for when we don't have to. My bet is the same things as always: knowing what to build (and what not to), knowing what good looks like, and caring enough to check.

That last part is where I think much of our work will shift. When we aren't delegating, our job will be making sure software behaves: that it does what it should, and nothing it shouldn't. I expect security, correctness and reliability to become increasingly important areas of engineering.

When code gets written faster than anyone can read it, the ability to verify what it actually does becomes more valuable than the ability to write it. I expect entire categories of developer tooling to emerge around that problem.

Happy new year. See you in 2027.
