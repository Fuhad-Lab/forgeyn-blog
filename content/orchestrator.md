title: Why we built our own task orchestrator
category: Engineering
date: Nov. 12, 2026
author: The Forgeyn Team
image: images/orchestrator-card.png
snippet: Long agent runs needed something that keeps them on the rails. So we built it.

---

Agents are messy. A long-running build touches dozens of steps, and the moment one of them stalls the whole thing used to grind down with it. We got tired of that and built the Forgeyn task orchestrator, the piece that keeps long agent runs on the rails.

It tracks every task, note and decision in a work tree. It survives restarts, escalates conflicts instead of dropping them, and exposes the whole state over both MCP and a clean REST API with an OpenAPI spec. It runs as its own service and it's now standard equipment behind every long run on the platform.

One detail worth calling out. The orchestrator refuses config it doesn't understand. If a project file is missing a required field, it says exactly which entry and which field at boot instead of failing three steps later in a place that has nothing to do with the problem. We learned that one the hard way.

It's also the most tested component we have. That was deliberate.
