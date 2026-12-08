# Workshop: from a Figma design system to code that agents can use

About 30 minutes. Work in pairs and take turns driving. Each step has a prompt to paste into Claude Code and a **Done when** check. Stuck for more than 3 minutes? Use the fallback variant of the prompt, or ask the facilitator.

Advanced? Skip the prompts: the **Goal** line of each step is enough. Write your own.

Figma file: your facilitator shares the link in the invite and at the start of the session. It is not in this repo on purpose, because the repo is public. Paste the link wherever a prompt says `<FIGMA LINK>`.

| Frame | Node ID |
|---|---|
| Tokens | `5:2` |
| Button | `4:37` |
| Card | `4:57` |
| Brand notes | `5:81` |

## 1. Clone and run (about 4 min)

```bash
git clone https://github.com/david-hellman/ai-upskilling-ds.git
cd ai-upskilling-ds
git remote set-url --push origin DISABLED   # so an accidental git push fails
npm install
npm run dev
```

**Done when:** the page "Open assignments" loads in your browser (the address is printed by `npm run dev`). It looks off-brand on purpose: blue, serif font, emoji icons, mixed buttons.

Then start Claude Code in this folder.

## 2. Read Figma and write `DESIGN.md` (about 5 min)

**Goal:** a `DESIGN.md` in the repo root, built from the Figma file.

```
Create DESIGN.md in the repo root from the Figma file at <FIGMA LINK> (the link from your facilitator).
Use the Figma MCP only. Creating a session and loading the Figma skill the tools ask for are fine. Make exactly these reads and no others:
- get_variable_defs on node 5:2 (all design tokens)
- get_design_context on node 4:37 (Button), 4:57 (Card) and 5:81 (Brand notes)
Do not call get_metadata or get_screenshot, and do not repeat a read.
Do not open the fallback/ folder, other git branches, or any other DESIGN.md.
Learn the format by running: npm run design -- spec
Write YAML front matter with colors, typography, rounded, spacing and components (components reference tokens like "{colors.primary}"), followed by these sections in this order: Overview (include the voice), Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Iconography, Do's and Don'ts.
Use the token names from Figma (primary, on-primary, secondary, on-secondary, accent, tint, highlight, background, surface, on-surface). Round the h1 letter spacing to -1.4px. Figma does not define line heights or the exact type names: pick sensible ones (h1, h2, body-lg, body, label).
Every color token must be used by at least one component, or lint warns about orphaned tokens. Give each color a home: for example a card-action component for accent, and a thin card highlight bar component for highlight (yellow is only ever a thin marker, never text).
```

**Done when:** `DESIGN.md` exists and has front matter plus those sections. The first draft may still have lint warnings; that is what step 3 is for.

*Fallback (no Figma access, or out of reads):* replace the middle of the prompt with "Do not use the Figma MCP. Read `fallback/figma-snapshot.json` and look at `fallback/screenshots/` instead."

## 3. Lint it, then break it (about 5 min)

```bash
npm run lint:design
```

Fix every finding with Claude (paste the output and ask it to fix `DESIGN.md`) until the summary says **0 errors and 0 warnings** (info messages are fine).

**Break it:** in `DESIGN.md`, find the `button-primary` component under `components:` and change its `textColor` to `"#FFFFFF"` and run lint again. You should see a `contrast-ratio` warning: white on lavender is about 2.4:1 and fails WCAG AA. Now revert it.

**Done when:** you saw the warning, and lint is back to 0 errors and 0 warnings.

## 4. Apply `DESIGN.md` to the page (about 8 min)

**Goal:** the page uses the design system, with no hardcoded colors.

```
Read DESIGN.md and apply it to this app. Do not open the fallback/ folder or other branches.
- Rewrite src/theme.css so its @theme block holds the DESIGN.md tokens (e.g. --color-primary, --color-on-primary, --radius-pill, --font-sans). It must be the only file with raw color values.
- Use the Figtree font from the installed package @fontsource-variable/figtree (family name "Figtree Variable").
- Re-theme src/components/Button.tsx and Card.tsx from the Components section: primary is lavender with black text, secondary is black with white text, pill buttons, 24px cards. Make all buttons one consistent size: remove the size prop and fix every place that used it, including the stories. Update src/index.css too (it still uses the old token names), and import the font there.
- Replace every one-off <button> and the "legacy" colors in src/App.tsx with the Button component and tokens.
- Replace the emoji with lucide-react icons (Search, MapPin, ArrowRight), 24px or smaller, 2px stroke.
Finish by running npm run build and npm run lint:design.
```

**Done when** both checks print nothing:

```bash
grep -rnEi '#[0-9a-f]{3,8}\b' src --exclude=theme.css
grep -rnE 'text-white|bg-white' src
```

## 5. Check it in the browser (about 3 min)

Reload the page. **Done when** it matches the Figma file on colors, corner radii, font and icons. Open the Figma file side by side, or look at `fallback/screenshots/` if you have no access.

## Stretch: Storybook

```bash
npm run storybook
```

Look at the `Button` and `Card` stories with all variants.

## Stuck?

- Use the fallback variant of the prompt (step 2), or check out the finished result: `git checkout solution`.
- `npm install` fails with `EPERM` on `~/.npm`: `sudo chown -R $(id -u):$(id -g) ~/.npm`.

## Keep your work (optional, after the session)

This repo is public and push is disabled on purpose. To keep your own private copy:

```bash
gh repo create my-ai-upskilling-ds --template david-hellman/ai-upskilling-ds --private --clone
```
