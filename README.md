# ai-upskilling-ds

> **This repo is public. Do not add anything non-public** (client names, internal documents, brand PDFs, logos, fonts you do not have a license for, the Figma link). Run `./scripts/check-public.sh` before you push.

A hands-on workshop starter: turn a Figma design system into a `DESIGN.md` that coding agents can read, then apply it to a small React page.

Chain you will run: **Figma (source) -> `DESIGN.md` (agent-readable) -> code -> checks**.

## Where you start and where you end

| Start: the page as you get it | End: after the workshop |
|---|---|
| ![Starting point: the Open assignments page with a blue header, serif font, emoji icons and mixed buttons](fallback/screenshots/starting-point.png) | ![Target: the same page with lavender pill buttons, 24px cards, Figtree and Lucide icons](fallback/screenshots/target-page.png) |

The starting page is off-brand on purpose: blue, serif font, emoji icons and mixed buttons. When you are done, `npm run dev` and Storybook should look like the page on the right (colors, corner radii, font and icons match the Figma file).

## Setup

You need Node 22.12 or newer, git, and Claude (Claude Desktop or Claude Code) with the Figma MCP. Your facilitator sends the Figma link and the Claude setup instructions in the invite. They are not in this repo on purpose.

1. Press **Use this template** > **Create a new repository** on GitHub. Turn on **Include all branches**, keep it **Public** for the session (Claude fetches files over https), and create it. Switch it to Private afterwards.
2. Clone your copy and start it:

   ```bash
   git clone https://github.com/<you>/<your-repo-name>.git
   cd <your-repo-name>
   npm install
   npm run dev
   ```

   Open the URL it prints (usually http://localhost:5173). You should see the starting page above.
3. Open the folder in Claude (Claude Desktop: **Code** > **Choose folder**, or run `claude` in a new terminal tab).

## What you do

| # | Step | Done when |
|---|---|---|
| 1 | Clone and run | The starting page loads |
| 2 | Ask Claude to write `DESIGN.md` from the Figma file | `DESIGN.md` exists in the repo root |
| 3 | `npm run lint:design`, fix what it finds, then break it on purpose | 0 errors and 0 warnings |
| 4 | `npm run storybook`, then have Claude build a **Design system / Tokens** page from `DESIGN.md` | The page shows your tokens while `Button` and `Card` are still blue |
| 5 | Apply `DESIGN.md` to the page | The build passes and no hardcoded colors are left |
| 6 | Compare with the picture above and the Figma file | Colors, radii, font and icons match |

The prompts are in [`workshop/PARTICIPANT.md`](workshop/PARTICIPANT.md). No Figma access? Every step has a fallback that uses `fallback/` instead. Stuck? `git checkout solution` shows the finished result.

## Branches and folders

- `main`: the starting point. `solution`: the finished result, including the golden `DESIGN.md` and the Tokens page.
- `fallback/`: an offline snapshot of the Figma file (`figma-snapshot.json`) and screenshots, including the before and after pictures above.
- `workshop/`: the participant guide, the day-before checklist ([`PREFLIGHT.md`](workshop/PREFLIGHT.md)) and the slide deck (`presentation.html`). Running the workshop yourself? Ask the owner for the facilitator kit: it is not in this public repo.
- `scripts/check-public.sh`: checks that nothing sensitive is about to be published.

## Stack and licenses

Vite, React, TypeScript, Tailwind v4, Storybook, and `@google/design.md` (alpha spec, version pinned). The font is Figtree (SIL OFL) as a stand-in for the brand font, and the icons are Lucide (MIT). Both are installed as npm packages, not copied into this repo.

License: [MIT](LICENSE).
