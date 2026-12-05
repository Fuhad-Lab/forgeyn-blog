// Blog content as data — every post's copy lives here, rendered through
// MUI components (no HTML strings anywhere). Blocks: paragraph, code,
// heading, quote.
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'code'; lines: string[] }
  | { kind: 'h3'; text: string };

export interface Post {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  snippet: string;
  body: Block[];
}

export const posts: Post[] = [
  {
    slug: 'fsp',
    title: 'Introducing FSP, a security scanner that shows its work',
    category: 'Announcements',
    date: 'Dec. 4, 2026',
    author: 'The Forgeyn Team',
    image: '/images/fsp-hero.png',
    imageAlt: 'Announcement artwork for FSP, the Forgeyn security scanner',
    snippet: 'One command reads your whole repo and comes back with prioritized findings, evidence attached.',
    body: [
      { kind: 'p', text: "Today we're shipping FSP. The name is short for Forgeyn Security Platform, and it's a command line tool that reads through an entire repository and tells you where the real problems are. Leaked API keys. Vulnerable dependencies. Insecure infrastructure code. Even running web apps and APIs if you point it at them." },
      { kind: 'p', text: "You install it with npm, run one command against your codebase and go get coffee. A few minutes later there's a prioritized list of findings, each one pointing at the exact file and line, severity attached, evidence stored on your own disk. No dashboard to configure, no agent to deploy, no sales call before you're allowed to see your own results." },
      { kind: 'p', text: 'The part we care most about is the evidence. Every finding carries a trail. You can see which checks ran, which ones couldn\u2019t run and why, and pull the raw report in SARIF whenever you want it for your own tooling. When a check needs something your machine doesn\u2019t have, FSP says so plainly instead of quietly skipping it and calling the code clean.' },
      { kind: 'p', text: 'There are focused profiles so you scan only what you need. Secrets. Code. Dependencies. Infrastructure. Runtime. APIs. Or run the full sweep when you want everything at once. Every assessment is stored locally with its evidence, so you can go back later, compare against a previous run, and retest to confirm a finding is actually fixed and not just hiding.' },
      { kind: 'p', text: 'We built FSP for ourselves first. Every time we shipped a new service at Forgeyn we ran the same battery of checks by hand, pasted the results into a doc and argued about what mattered. The arguing part hasn\u2019t gone away, but the manual part has. Now it\u2019s one command, the same way every time, in CI or on a laptop.' },
      { kind: 'p', text: "Here's the entire setup:" },
      { kind: 'code', lines: ['npm i -g @forgeyn/fsp', 'fsp install', 'fsp scan --profile full'] },
      { kind: 'p', text: 'It runs on macOS, Linux and Windows. If you build software that other people depend on, run it before your next release and see what comes back. The first scan is usually educational.' },
      { kind: 'p', text: "There's more coming. Retest workflows are already in, and connectors for pushing findings into the platforms teams already use are next. If something looks broken, tell us. The best part of shipping a security tool is watching it get sharper." },
    ],
  },
  {
    slug: 'studio',
    title: 'Forgeyn Studio is live',
    category: 'Products',
    date: 'Nov. 21, 2026',
    author: 'The Forgeyn Team',
    image: '/images/studio-card.png',
    imageAlt: 'Forgeyn Studio, the workspace for building with agents',
    snippet: 'Describe what you want built, watch the sandboxes do the work, get a deployed app at the end.',
    body: [
      { kind: 'p', text: 'Forgeyn Studio, the workspace for building with agents, is now live at forgeyn.com.' },
      { kind: 'p', text: 'The idea is simple. You describe what you want built, the platform spins up isolated sandboxes, and agents do the work inside them while you watch. When a run finishes you get a real deployed app, not a screenshot of one. Everything an agent does happens inside a sandbox with its own lifetime, its own resources and its own metering, so nothing steps on anything else.' },
      { kind: 'p', text: 'Runs survive disconnects. Close the tab, come back tomorrow, pick up where the work left off. If a run does go off the rails you get the full journal of what happened, and you can fork the moment things were still good instead of starting over.' },
      { kind: 'p', text: "There's a free tier if you want to kick the tires. Bring a project idea and a little patience." },
    ],
  },
  {
    slug: 'metering',
    title: 'How we meter agent work now',
    category: 'Engineering',
    date: 'Dec. 3, 2026',
    author: 'The Forgeyn Team',
    image: '/images/billing-card.png',
    imageAlt: 'Usage metering on the Forgeyn platform',
    snippet: 'Tokens split three ways, sandbox time measured from inside the machine, and limits that answer honestly.',
    body: [
      { kind: 'p', text: 'When agents do real work they consume real things. Tokens, sandbox time, CPU, memory. Until recently our billing treated all of that loosely, and loosely is a polite word for it.' },
      { kind: 'p', text: 'The new system, which rolled out this week across the platform, splits token usage into the three classes providers actually charge for. Ordinary input, cached input and output each get their own line now. The cached part matters more than people think, because a long agent run hits the same context over and over, and providers charge a fraction of the price for those repeats. You shouldn\u2019t pay full price for a repeat, so you don\u2019t.' },
      { kind: 'p', text: 'Sandbox time is metered by the second on vCPU and memory actually used, sampled from inside the machine rather than guessed at the boundary. Every completed tool execution is counted. Concurrency slots are held and released honestly, and when you hit a limit you get a clear answer about which limit it was instead of a mystery error.' },
      { kind: 'p', text: 'The short version: the number on the invoice now matches what actually got used. That was the whole point.' },
    ],
  },
  {
    slug: 'orchestrator',
    title: 'Why we built our own task orchestrator',
    category: 'Engineering',
    date: 'Nov. 12, 2026',
    author: 'The Forgeyn Team',
    image: '/images/orchestrator-card.png',
    imageAlt: 'The Forgeyn task orchestrator',
    snippet: 'Long agent runs needed something that keeps them on the rails. So we built it.',
    body: [
      { kind: 'p', text: 'Agents are messy. A long-running build touches dozens of steps, and the moment one of them stalls the whole thing used to grind down with it. We got tired of that and built the Forgeyn task orchestrator, the piece that keeps long agent runs on the rails.' },
      { kind: 'p', text: 'It tracks every task, note and decision in a work tree. It survives restarts, escalates conflicts instead of dropping them, and exposes the whole state over both MCP and a clean REST API with an OpenAPI spec. It runs as its own service and it\u2019s now standard equipment behind every long run on the platform.' },
      { kind: 'p', text: 'One detail worth calling out. The orchestrator refuses config it doesn\u2019t understand. If a project file is missing a required field, it says exactly which entry and which field at boot instead of failing three steps later in a place that has nothing to do with the problem. We learned that one the hard way.' },
      { kind: 'p', text: "It's also the most tested component we have. That was deliberate." },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
