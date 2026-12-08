# Workshop: from a Figma design system to code that agents can use

About 30 minutes. Work in pairs and take turns driving. Each step has a prompt to paste into Claude Code and a **Done when** check. Stuck for more than 3 minutes? Use the fallback variant of the prompt, or ask the facilitator.

Advanced? Skip the prompts: the **Goal** line of each step is enough. Write your own.

Figma file: your facilitator shares the link in the invite and at the start of the session. It is not in this repo on purpose, because the repo is public. Paste the link wherever a prompt says `<FIGMA_LINK>`.

## 1. Get your own copy and run it (about 4 min)

1. Open https://github.com/david-hellman/ai-upskilling-ds and press **Use this template** > **Create a new repository**.
2. Turn on **Include all branches**, give it a name, set visibility to **Public** (Claude fetches files over https, which needs a public repo; switch to Private after the session) and press Create.
3. Clone your new repo and run it:

```bash
mkdir -p ~/repos && cd ~/repos
git clone <URL of your new repo>
cd <your-repo-name>
npm install
npm run dev
```

**Done when:** the page "Open assignments" loads in your browser (the address is printed by `npm run dev`). It looks off-brand on purpose: blue, serif font, emoji icons, mixed buttons.

Then start Claude in this folder (Claude Desktop: Code > Choose folder; terminal: open a new tab, `cd` into the repo, run `claude`).

## 2. Read Figma and write `DESIGN.md` (about 5 min)

**Goal:** a `DESIGN.md` in the repo root, built from the Figma file.

```
Using the Figma MCP and the design system in <FIGMA_LINK>, help me create a DESIGN.md in the repo root following the conventions from https://github.com/google-labs-code/design.md.git
```

**Done when:** `DESIGN.md` exists and has front matter and sections for colors, typography, components and more. The first draft may still have lint warnings; that is what step 3 is for.

*Fallback (no Figma access, or out of reads):* instead of the Figma MCP, tell Claude: "Read `fallback/figma-snapshot.json` and look at `fallback/screenshots/` instead."

## 3. Lint it, then break it (about 5 min)

```bash
npm run lint:design
```

Fix every finding with Claude (paste the output and ask it to fix `DESIGN.md`) until the summary says **0 errors and 0 warnings** (info messages are fine).

**Break it:** in `DESIGN.md`, find the `button-primary` component under `components:` and change its `textColor` to `"#FFFFFF"` and run lint again. You should see a `contrast-ratio` warning: white on lavender is about 2.4:1 and fails WCAG AA. Now revert it.

**Done when:** you saw the warning, and lint is back to 0 errors and 0 warnings.

## 4. Show the tokens in Storybook (about 5 min)

**Goal:** see the design system in Storybook before you apply it to the components.

In a second terminal tab in the repo folder (the first tab keeps running the page):

```bash
npm run storybook
```

Open `http://localhost:6006` and look at `Button`, `Card` and `Design system` > `Icons`. The components are blue with a serif font and square corners. Leave Storybook running, then paste this into Claude:

```
Add a Storybook page called Design system / Tokens that shows the colors, corner radii and typography from DESIGN.md. Finish with npm run build-storybook.
```

**Done when** `Design system` > `Tokens` shows your lavender colors, radii and Figtree, while `Button` and `Card` are still blue. The next step fixes that.

## 5. Apply `DESIGN.md` to the page (about 8 min)

**Goal:** the page uses the design system, with no hardcoded colors.

```
Apply the following from my design system in DESIGN.md: theme tokens, Figtree font, the Button and Card components, and lucide-react icons instead of the emoji. Keep raw colors in a single source of truth only. Finish with npm run build.
```

**Done when** both checks print nothing:

```bash
grep -rnEi '#[0-9a-f]{3,8}\b' src --exclude=theme.css
grep -rnE 'text-white|bg-white' src
```

## 6. Check it in the browser (about 3 min)

Reload the page and look at Storybook again. `Button` and `Card` should now match the Tokens page. **Done when** it matches the Figma file on colors, corner radii, font and icons. Open the Figma file side by side, or look at `fallback/screenshots/` if you have no access.

## Stuck?

- Use the fallback variant of the prompt (step 2), or check out the finished result: `git checkout solution`.
- `npm install` fails with `EPERM` on `~/.npm`: `sudo chown -R $(id -u):$(id -g) ~/.npm`.

## Keep your work (optional, after the session)

Your repo is public. Switch it to Private afterwards: GitHub > your repo > Settings > General > Danger Zone > Change visibility.
