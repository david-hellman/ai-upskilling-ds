# ai-upskilling-ds

> **This repo is public. Do not add anything non-public** (client names, internal documents, brand PDFs, logos, fonts you do not have a license for, the Figma link). Run `./scripts/check-public.sh` before you push.

A hands-on workshop starter: turn a Figma design system into a `DESIGN.md` that coding agents can read, then apply it to a small React page.

Chain you will run: **Figma (source) -> `DESIGN.md` (agent-readable) -> code -> checks**.

## Where you start and where you end

| Start: the page as you get it | End: after the workshop |
|---|---|
| ![Starting point: the Open assignments page with a blue header, serif font, emoji icons and mixed buttons](fallback/screenshots/starting-point.png) | ![Target: the same page with lavender pill buttons, 24px cards, Figtree and Lucide icons](fallback/screenshots/target-page.png) |

The starting page is off-brand on purpose: blue, serif font, emoji icons and mixed buttons. When you are done, `npm run dev` and Storybook should look like the page on the right (colors, corner radii, font and icons match the Figma file).

## How it works

About 30 minutes. Work in pairs and take turns driving. Each step has a prompt to paste into Claude and a **Done when** check. Stuck for more than 3 minutes? Ask your facilitator, or see [Stuck?](#stuck) below. Advanced? Skip the prompts: the **Goal** line of each step is enough, and there is an optional [bonus](#bonus-turn-it-into-a-skill-about-10-15-min) at the end.

You need Node 22.12 or newer, git, and Claude (Claude Desktop or Claude Code) with the Figma MCP. Your facilitator sends the Figma link and the Claude setup instructions in the invite. They are not in this repo on purpose. Paste the Figma link wherever a prompt says `<FIGMA_LINK>`.

### 1. Get your own copy and run it (about 4 min)

1. Press **Use this template** > **Create a new repository** on GitHub. Turn on **Include all branches**, keep it **Public** for the session (Claude fetches files over https), and create it. Switch it to Private afterwards.
2. Clone your copy and start it:

   ```bash
   git clone https://github.com/<you>/<your-repo-name>.git
   cd <your-repo-name>
   npm install
   npm run dev
   ```

3. Open the URL it prints (usually http://localhost:5173).
4. Open the folder in Claude (Claude Desktop: **Code** > **Choose folder**, or run `claude` in a new terminal tab).

**Done when:** the "Open assignments" page loads and looks like the starting picture above.

### 2. Read Figma and write `DESIGN.md` (about 5 min)

**Goal:** a `DESIGN.md` in the repo root, built from the Figma file.

```
Using the Figma MCP and the design system in <FIGMA_LINK>, help me create a DESIGN.md in the repo root following the conventions from https://github.com/google-labs-code/design.md.git
```

**Done when:** `DESIGN.md` exists, with front matter and sections for colors, typography, components and more. The first draft may still have lint warnings. That is what step 3 is for.

*No Figma access, or out of reads:* instead of the Figma MCP, tell Claude: "Read `fallback/figma-snapshot.json` and look at `fallback/screenshots/` instead."

### 3. Lint it, then break it (about 5 min)

```bash
npm run lint:design
```

Paste the output to Claude and ask it to fix `DESIGN.md`. Repeat until the summary says **0 errors and 0 warnings** (info messages are fine).

**Break it on purpose:** in `DESIGN.md`, find the primary button under `components:` (lavender background, black text). Change its `textColor` to `"#FFFFFF"` and lint again. You should see a `contrast-ratio` warning: white on lavender is about 2.4:1 and fails WCAG AA. Then revert it.

**Done when:** you saw the warning, and lint is back to 0 errors and 0 warnings.

### 4. Show the tokens in Storybook (about 5 min)

**Goal:** see the design system in Storybook before you apply it to the components.

In a second terminal tab in the repo folder (the first tab keeps running the page):

```bash
npm run storybook
```

Open the URL it prints (usually http://localhost:6006) and look at `Button`, `Card` and `Design system` > `Icons`. The components are blue with a serif font and square corners. Leave Storybook running, then paste this into Claude:

```
Add a Storybook page called Design system / Tokens that shows the colors, corner radii and typography from DESIGN.md. Finish with npm run build-storybook.
```

**Done when:** `Design system` > `Tokens` shows your lavender colors, radii and Figtree, while `Button` and `Card` are still blue. The next step fixes that.

### 5. Apply `DESIGN.md` to the page (about 8 min)

**Goal:** the page uses the design system.

```
Apply the following from my design system in DESIGN.md: theme tokens, Figtree font, the Button and Card components, and lucide-react icons instead of the emoji. Keep raw colors in a single source of truth only. Finish with npm run build.
```

**Done when:** you reload the page and Storybook, and colors, corner radii, font and icons match the Figma file and the "End" picture above. The build passes.

### Bonus: turn it into a skill (about 10-15 min)

**Goal:** a project skill that tells Claude *how* to work in this design system, so it applies `DESIGN.md` without being asked. `DESIGN.md` says what the design is. The skill says which steps to follow and what to check.

1. Install Anthropic's `skill-creator` plugin for this repo only, then reload plugins in your Claude session:

   ```bash
   claude plugin install skill-creator@claude-plugins-official --scope local
   ```

   In the session, run `/reload-plugins`. In Claude Desktop use **+** > Add plugins > skill-creator > local scope. If the marketplace is missing, run `/plugin marketplace add anthropics/claude-plugins-official`.

2. Ask Claude to write the skill with you:

   ```
   Use the skill-creator to help me create a project skill at .claude/skills/design-system/SKILL.md for working in this repo's design system. Anyone adding or changing UI should follow DESIGN.md. Interview me briefly, point to DESIGN.md instead of copying values, use two test prompts, and skip description optimization and packaging.
   ```

   If Claude doesn't see the new skill, run `/reload-skills`, then restart Claude.

3. Test it on a task with a trap. The palette has no green or red:

   ```
   Add a status badge (Open, Closed, Draft) to each assignment card on the page.
   ```

**Done when:** Claude reuses your tokens, or proposes a new one in `DESIGN.md` and lints it. No raw colors outside `src/theme.css`, `npm run lint:design` is at 0 errors and 0 warnings, and the build passes. You can say what the skill changed. The `solution` branch has a reference skill at `.claude/skills/design-system/SKILL.md` to compare with.

### Stuck?

- Step 2 has a fallback (see above). For any step, `git checkout solution` shows the finished result.
- `npm install` fails with `EPERM` on `~/.npm`: run `sudo chown -R $(id -u):$(id -g) ~/.npm` once.
- Node too old (a build error from Vite): install the current LTS from https://nodejs.org.

### Keep your work (optional, after the session)

Your repo is public. Switch it to Private afterwards: GitHub > your repo > Settings > General > Danger Zone > Change visibility.

## Branches and folders

- `main`: the starting point. `solution`: the finished result, including the golden `DESIGN.md`, the Tokens page and a reference design system skill for the bonus.
- `fallback/`: an offline snapshot of the Figma file (`figma-snapshot.json`) and screenshots, including the before and after pictures above.
- `workshop/`: the day-before checklist ([`PREFLIGHT.md`](workshop/PREFLIGHT.md)) and the slide deck (`presentation.html`). Running the workshop yourself? Ask the owner for the facilitator kit: it is not in this public repo.
- `scripts/check-public.sh`: checks that nothing sensitive is about to be published.

## Stack and licenses

Vite, React, TypeScript, Tailwind v4, Storybook, and `@google/design.md` (alpha spec, version pinned). The font is Figtree (SIL OFL) as a stand-in for the brand font, and the icons are Lucide (MIT). Both are installed as npm packages, not copied into this repo.

License: [MIT](LICENSE).
