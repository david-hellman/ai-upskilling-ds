---
name: design-system
description: Use when adding or changing UI in this repo (pages, components, styles, icons or Storybook stories). Makes sure the work follows DESIGN.md, reuses the existing Button and Card, keeps raw colors in src/theme.css only, and ends with the design checks.
---

# Working in this design system

`DESIGN.md` in the repo root is the source of truth for what the design is. This skill is the procedure for changing the UI without drifting from it. Do not copy token values into this skill or into code comments: point to `DESIGN.md`.

## Before you write any UI

1. Read `DESIGN.md` in full: front matter (tokens, components) and the prose (voice, Do's and Don'ts).
2. Look in `src/components/` and `src/design-system/` for something that already does the job. Reuse `Button` and `Card` and their variants before writing a new component.

## While you build

- **Colors:** use the theme tokens through Tailwind classes (for example `bg-primary`, `text-on-surface`). Raw color values (hex, rgb, hsl) belong in `src/theme.css` only.
- **Type, radii, spacing:** use the tokens and the scale in `DESIGN.md`. Do not invent sizes.
- **Icons:** Lucide via `lucide-react`, as described in the Iconography section. No emoji or text glyphs as icons.
- **Voice:** follow the Overview section for any visible copy.
- **Order of change:** `DESIGN.md` first, then `src/theme.css` (which mirrors it), then components, then stories.

## If the system is missing something

Do not invent a color, size or component style to fill the gap (for example a status color the palette doesn't have).

1. Prefer a combination of existing tokens (for example the tint color with on-surface text).
2. If a new token is really needed, propose it in `DESIGN.md` first, run `npm run lint:design` (it checks contrast), then mirror it in `src/theme.css`.
3. Tell the user what you added and why, before or at the end of the task.

## New components

Add a Storybook story next to the component, in the same style as `Button` and `Card`. Add the component to the Components section and the `components:` front matter in `DESIGN.md` if it is part of the system.

## Definition of done

Run these and report the results. Do not claim done if any fail:

1. `npm run lint:design`: 0 errors and 0 warnings (info messages are fine).
2. No raw colors outside `src/theme.css`:
   `grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src --include='*.ts' --include='*.tsx' --include='*.css' | grep -v 'src/theme.css'` should print nothing.
3. `npm run build` passes.
4. `npm run build-storybook` passes if you touched a component or story.

Finish with a short summary: what you reused, what you added, and any token you proposed.

## Limits

This skill is advice. The lint and the build are the enforcement. If a check can't run, say so instead of skipping it quietly.
