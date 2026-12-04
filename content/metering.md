title: How we meter agent work now
category: Engineering
date: Dec. 3, 2026
author: The Forgeyn Team
image: images/billing-card.png
snippet: Tokens split three ways, sandbox time measured from inside the machine, and limits that answer honestly.

---

When agents do real work they consume real things. Tokens, sandbox time, CPU, memory. Until recently our billing treated all of that loosely, and loosely is a polite word for it.

The new system, which rolled out this week across the platform, splits token usage into the three classes providers actually charge for. Ordinary input, cached input and output each get their own line now. The cached part matters more than people think, because a long agent run hits the same context over and over, and providers charge a fraction of the price for those repeats. You shouldn't pay full price for a repeat, so you don't.

Sandbox time is metered by the second on vCPU and memory actually used, sampled from inside the machine rather than guessed at the boundary. Every completed tool execution is counted. Concurrency slots are held and released honestly, and when you hit a limit you get a clear answer about which limit it was instead of a mystery error.

The short version: the number on the invoice now matches what actually got used. That was the whole point.
