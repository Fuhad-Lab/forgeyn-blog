title: Introducing FSP, a security scanner that shows its work
category: Announcements
date: Dec. 4, 2026
author: The Forgeyn Team
image: images/fsp-hero.png
snippet: One command reads your whole repo and comes back with prioritized findings, evidence attached.

---

Today we're shipping FSP. The name is short for Forgeyn Security Platform, and it's a command line tool that reads through an entire repository and tells you where the real problems are. Leaked API keys. Vulnerable dependencies. Insecure infrastructure code. Even running web apps and APIs if you point it at them.

You install it with npm, run one command against your codebase and go get coffee. A few minutes later there's a prioritized list of findings, each one pointing at the exact file and line, severity attached, evidence stored on your own disk. No dashboard to configure, no agent to deploy, no sales call before you're allowed to see your own results.

The part we care most about is the evidence. Every finding carries a trail. You can see which checks ran, which ones couldn't run and why, and pull the raw report in SARIF whenever you want it for your own tooling. When a check needs something your machine doesn't have, FSP says so plainly instead of quietly skipping it and calling the code clean.

There are focused profiles so you scan only what you need. Secrets. Code. Dependencies. Infrastructure. Runtime. APIs. Or run the full sweep when you want everything at once. Every assessment is stored locally with its evidence, so you can go back later, compare against a previous run, and retest to confirm a finding is actually fixed and not just hiding.

We built FSP for ourselves first. Every time we shipped a new service at Forgeyn we ran the same battery of checks by hand, pasted the results into a doc and argued about what mattered. The arguing part hasn't gone away, but the manual part has. Now it's one command, the same way every time, in CI or on a laptop.

Here's the entire setup:

npm i -g @forgeyn/fsp
fsp install
fsp scan --profile full

It runs on macOS, Linux and Windows. If you build software that other people depend on, run it before your next release and see what comes back. The first scan is usually educational.

There's more coming. Retest workflows are already in, and connectors for pushing findings into the platforms teams already use are next. If something looks broken, tell us. The best part of shipping a security tool is watching it get sharper.
