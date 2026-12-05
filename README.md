# News from Forgeyn

The Forgeyn blog — announcements, product news and engineering notes.

Built with **Next.js (App Router) + Material UI + MUI icons** on the
[arcforge](https://github.com/Fuhad-Lab/arcforge) design system: THE
THREE-COLOR LAW in light (pure white canvas, neutral greys, the #E5E7EB
hairline family, ink #191C20, Google Blue #1A73E8) and THE ONE-SHADE LAW
in dark (warm charcoal #161514, never pure black, #1E1F20 surfaces,
#8AB4F8 blue). Typography: Google Sans Flex (UI), Space Grotesk (brand),
JetBrains Mono (code). No hand-written HTML or CSS anywhere — fonts load
via `next/font/local`, styling is MUI theme + `sx`.

## Develop

    npm install
    npm run dev

## Deploy

Render web service — build `npm ci && npm run build`, start
`npm run start` (binds `$PORT`).
