# Course notes — system 04 · Figma SDS, customized

> **This file is ours. The components and tokens are Figma's; the stories were rewritten for the course.**
> SDS is [github.com/figma/sds](https://github.com/figma/sds), MIT, by Figma.
> Cloned 2026-09-17 at commit `6afa4b4` (their push of 2026-09-15).
> Their components and tokens are unchanged. Two deliberate exceptions:
> Storybook was upgraded from 8.6 to 10 for the MCP server, which touched
> `package.json` and three files in `.storybook/`; and on 2026-09-22 their
> story files in `src/stories/` were replaced by ours, one file per component
> (see `docs/decisions.md` and `DEMO-NOTES.md`). Everything else the course
> added is a new file, listed below.

This is design system **04** in a course that compares how design systems are
built. The others: `01-base-ui`, `02-shadcn`, `03-altitude`, and Carbon, which
moved to `05`.

## The idea in one paragraph

Figma publishes SDS with a Community file, and their scripts pull tokens *out
of* that Figma file into code. Here it runs the other way, as in system 01:
**the code is the source, and the Figma library is built from it.** The Figma
file *Figma sds* (`e24pu4u3xplVzYuBpTR1Ti`) started empty. Its variables, styles,
icons and components were generated from this repository, with names that match
the code, so a frame that says `Button · variant=neutral, size=small` means
`<Button variant="neutral" size="small">` and nothing else.

## What we added, and nothing else

| Path | What |
| --- | --- |
| `COURSE-NOTES.md` | This file |
| `README.md` (top section only) | *Course edition* intro and the stack explained for beginners. Figma's text below it is unchanged |
| `.claude/launch.json` | Storybook on port **6004** (upstream's script uses 6006) |
| `.claude/skills/ds-inspection/` | The health check ([Brad Frost](https://github.com/bradfrost/skills), MIT), bundled |
| `.claude/skills/figma-mirror/` | How the Figma library is built and updated from this code |
| `src/stories/primitives`, `layout`, `compositions` | **Rewritten** (2026-09-22): one file per component, a description, a Playground, one story per variant and state, everything side by side. Figma's originals are in git history |
| `src/stories/_course/` | Storybook pages: *Getting started*, *Foundations* (Colour, Typography, Size and effects), the hidden *Mirror* harness, and a **Docs** page for every component (`docs/`: description, all stories, then the component's `.tsx` and `.css`) |
| `scripts/course/docs-pages.mjs` | Writes those Docs pages from `src/stories` and `src/ui`. Run it again after a story file changes or an upstream update |
| `DEMO-NOTES.md` | What the story rewrite changed, what is still missing, what surprised us |
| `scripts/figma-mirror/` | The pipeline: tokens → Figma, icons → Figma, the probe (browser), the builder (Figma), the upstream check |
| `figma/` | `contracts.json` (what each Figma component is), `token-map.json`, `icon-paths.json`, `manifest.json`, **`GAPS.md`** |
| `docs/decisions.md` | Decisions and why |

## How to see it

```bash
npm ci
npm run storybook      # http://localhost:6004 · MCP: http://localhost:6004/mcp
```

SDS follows the operating system for dark mode (`prefers-color-scheme`). There
is no theme switch, because the code has none.

## "If Figma updates SDS, can I still use this?"

Yes. Almost everything added is a new file, so their updates merge cleanly. Two exceptions: the Storybook 10 upgrade (`package.json` and `.storybook/` can conflict; keep our Storybook lines) and the stories (`src/stories/` can conflict; keep ours, then look at what their story changed and add it to ours by hand).

```bash
git fetch upstream
git log --oneline main..upstream/main      # what is new on their side
git merge upstream/main                    # only package.json and .storybook/ can conflict
node scripts/figma-mirror/check-upstream.mjs
```

The last command compares the code with `figma/manifest.json` (a snapshot taken
when the Figma library was last built) and lists what changed since: tokens,
icons, and components by file. Only those need to go through the mirror again.
Nothing is rebuilt blindly, and nothing is deleted in Figma automatically,
because deleting a variable unbinds it everywhere. That stays a decision for a
person.

Think of it as three layers:

1. **Theirs** — `src/ui`, `src/theme.css`, their scripts. Never edited here. Updates arrive by `git merge`.
2. **Generated from theirs** — the Figma library. Follows layer 1 through the mirror.
3. **Ours** — the files in the table above, and since 2026-09-22 the stories in `src/stories/`. Survive every update.

The moment one of *their* files is edited (a rebrand in `theme.css`, a fixed
component), this becomes a fork, and the next merge can conflict in exactly
that file. That is fine, and sometimes the point. Do it on purpose, and write
it down in `docs/decisions.md`.

The remote is called `upstream` and its push address is disabled, so nothing
here can be pushed to Figma's repository by accident. `origin` is
https://github.com/christinevall/figma-sds-custom (a fork of figma/sds). Every push
to `main` publishes Storybook to https://christinevall.github.io/figma-sds-custom/

## What makes this system different from 01, 02 and 03

- **It was designed in Figma first.** The token names (`background/brand/default`), the 100–1000 ramps and the text styles all started as Figma variables and styles. The code was written to match. You can feel it: almost every value in the CSS is a token.
- **Two token tiers, split by collection.** Primitives (`color/brand/800`, `typography/scale/03`) and semantic tokens (`color/background/brand/default`). Sizes have one tier and are used directly.
- **Every shadow value is a variable**, down to the offsets. No other system in the course does that.
- **React Aria underneath**, not Base UI. States arrive as `data-hovered`, `data-selected`, `data-disabled`.
- **Code Connect files** (`src/figma/`) ship with it. They point at Figma's own file, not ours, and need an Organization or Enterprise plan. See `figma/GAPS.md`.
- **Storybook 10 with the MCP server.** Upstream ships Storybook 8.6. This edition runs 10.6 so `@storybook/addon-mcp` works: an AI assistant in Cursor or Claude can ask Storybook which components exist (http://localhost:6004/mcp). Also added: the accessibility panel, and a *Code* page per component group.
- **The stack, explained for beginners**, is at the top of `README.md`.

## Known gaps

`figma/GAPS.md` lists everything the code does that Figma cannot express, what
was done instead, and a few bugs in upstream's code that the mirror ran into.
Read it before teaching from this system.
