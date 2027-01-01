---
title: The Value of Caring About Software
description: Why engineering judgement and long-term maintenance still matter when software is cheap to create.
pubDate: 2027-01-01
tags: [ai, agents, open-source]
---

I recently read [I'm done with software](https://burkeholland.github.io/posts/im-done-with-software/) by Burke Holland. His argument is that software is now just a prompt away. He no longer needs tools built by other devs, because he can generate his own on the fly, even if he never touches them again. Engineering skill, in his view, has lost most of its value, and nobody is impressed by software anymore. He does point out that there are a few exceptions, such as massive applications and software in regulated industries.

I agree with more of that than you might expect. In my own [2026 in Development](/blog/2026-in-development/) post, I wrote about how software development has shifted from writing code to planning, directing and reviewing it. I've embraced that shift wholeheartedly. I rarely write code by hand anymore, and I don't really miss doing so.

But the ease with which we can now create software doesn't diminish the value of software engineering, nor does it diminish the value of building and maintaining software for others.

## Someone still has to taste the dish

Imagine a futuristic professional kitchen that cooks for you. You describe a dish, and a few minutes later it arrives.

Could I get something edible out of it? Almost certainly.

Would it be as good as what an experienced chef would get out of the same kitchen? I seriously doubt it. The chef knows what to ask for. More importantly, they can taste the result, recognise what's missing and know how to fix it. I might happily serve the first plate without realising anything was wrong.

Software engineering is no different. An experienced engineer brings years of accumulated knowledge to every interaction with a coding agent. They know how to break down problems, recognise bad abstractions, anticipate failure modes and push back on implementations that don't feel right.

I see this whenever I build terminal interfaces with an agent. It just spits out everything onto the screen. All of it is accurate, and nothing is technically broken. But it doesn't necessarily know which information a developer actually needs to answer the question they came with. Deciding what to leave out is still my job.

Similarly, with web apps, you can get something operational really quickly. But unless you take the time to think about the layout and visual language, you'll end up with something that looks remarkably similar to thousands of other websites.

Someone without the experience to properly evaluate and improve a generated application might end up with something that looks and behaves perfectly well, without even being aware of its shortcomings.

Holland makes a similar point about massive applications like Photoshop and Word. They wrap so much domain knowledge that you wouldn't know what to ask for or what you were missing. I think that's true of far more software than he allows for.

Experienced engineers are at risk of underestimating their own expertise. When you've spent a decade or more building software, much of what you know becomes instinctive. So when an agent produces a satisfactory result, it's easy to credit the model and overlook your own ability to describe, direct, evaluate and refine the implementation.

## Software is more than its first implementation

Do we still need software built by other people when we can generate our own tools on demand?

Often, we don't. There are plenty of situations where I'll ask an agent to write a small utility rather than spend time looking for an existing one. If I'm going to use something once and can easily check the result, generating it makes perfect sense.

The question I'd ask is how costly it would be if the software failed and you didn't notice. The higher that cost, the less sense it makes to generate your own.

Consider a mature open-source project. Its value isn't limited to the features it implements. Its value also lies in years of independent review, reported issues, bug fixes, security patches, regression tests, architectural improvements and edge cases discovered by real users.

Every one of those improvements represents something that someone learned, often as a result of something going wrong.

A newly generated implementation doesn't necessarily inherit all of that accumulated knowledge.

Take SQLite. You could ask an agent for a small embedded database and probably get something that works. But SQLite has spent more than two decades being refined, and its [extensive testing](https://sqlite.org/testing.html) even covers power failures, corrupted files and running out of memory. Your version might pass every test you thought to write and still lose data in a situation you never considered.

That's the risk with relying on software we haven't adequately verified. It could fail without us ever knowing.

Some tools are also awkward to generate on the fly. I built [Harpeek](https://github.com/rvanhoepen/harpeek) to analyse HAR files and scan them for sensitive information before they're shared. You could ask an agent for your own version, but you'd need to know that it works on your files. The easiest way to find out might be to let the agent inspect them, potentially sending the very information you were trying to protect to a hosted model.

You can avoid that with synthetic data or a local model, but you have to recognise the problem in the first place. You can't necessarily rely on the agent to warn you against giving it a real HAR file containing session cookies or authentication tokens.

When an issue is discovered in a maintained project, it can be fixed, accompanied by a regression test, and distributed to everyone who uses that software. If each of us generates our own disposable implementation, we risk independently rediscovering the same problems over and over again.

One of the great achievements of open source is that we've been able to collectively solve problems, share the resulting knowledge and iterate on it in a collaborative way. It would be ironic if AI encouraged us to move away from that.

## The difference between AI-generated and AI-abandoned software

I fully expect GitHub to become increasingly saturated with projects that were generated in an afternoon and abandoned shortly afterwards. When the barrier to creating software is this low, that's hardly surprising.

Abandoned software projects are nothing new. AI is simply making it easier to create them in much greater numbers.

But we shouldn't confuse those projects with software that happens to have been created with AI and is actively maintained by someone who genuinely cares about it.

The fact that a maintainer uses AI to improve their software doesn't diminish their commitment to the project or the value those improvements provide.

I've used AI extensively in building my own open-source projects. I still care about the quality of the software I release. I care about whether it works correctly, whether people find it useful and whether it can be improved. So they often go through hundreds of iterations before I make them public (if at all).

Having an agent implement a fix doesn't make the bug any less fixed. Having an agent write a regression test doesn't make that test inherently less valuable.

What matters is whether the maintainer takes responsibility for the result.

Expertise is what lets you notice that something is wrong. Caring is what makes you keep looking after it appears to work.

If anything, a maintainer's commitment to their software will become more important as the cost of creating new alternatives approaches zero.

## I'm still impressed by good software

The act of creating an application is becoming less impressive. Building something that would previously have taken months can now take days or less.

But I'm still impressed by thoughtfully designed software, and [DwarfStar](https://github.com/antirez/ds4) is a good example. It's an engine for running large language models on your own machine, created by Salvatore Sanfilippo, who also created Redis.

He built the initial version in about a week with a lot of help from AI, and [he's open about that](https://antirez.com/news/165). He's just as open that the AI wasn't enough by itself. It took 14-hour days, the groundwork laid by projects like llama.cpp, and knowing how to direct the model.

What impresses me is the judgement behind it. Instead of trying to run every model, it's deliberately limited to a small selection, so that those few can work well.

None of that is less impressive because an LLM helped write the code.

Software should ultimately be judged by how well it serves the people who use it, not by how many lines of code its author typed or how difficult those lines were to write.

There's still a great deal of value in building something that someone else can depend on. AI has made creating software remarkably cheap. It hasn't made caring about software obsolete.
