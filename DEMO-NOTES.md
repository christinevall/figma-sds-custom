# Demo notes — what the story rewrite changed, what is missing, what surprised us

Session of 2026-09-22. The goal: turn Figma's thin stories into a demo that designers can read and an AI agent can build from. Everything here was checked in the browser (dev server) and by a production build unless a line says otherwise. Decisions and their reasons are in `docs/decisions.md`; this file is the honest inventory.

## What changed

**Stories.** Every story file under `src/stories/primitives`, `layout` and `compositions` was rewritten (Figma's originals are in git history, commit `6afa4b4`). Numbers, from the built index:

| | Before | After |
| --- | --- | --- |
| Sidebar entries for components, layout and patterns | 22 titles | 50 titles, one per component |
| Stories | 58 | 342 |
| Docs pages | 22 "Code" pages, one per group | 50 "Docs" pages, one per component |
| Components with no story at all | 6 (Header, Footer, Hero, Panel, Logo, Icon) | 0 |

Every component now has the same set: a **description** (2–3 sentences: what it is for, when to use it, when to use something else), a **Playground** with every prop as a control and the code's defaults as args, **one story per variant** written with args only (so the code an agent sees is `<Button variant="neutral">…`), **Sizes**, the **states** the component really has (disabled, error, selected, read-only, indeterminate, loading skeleton …), **With icon** / **As link** where they apply, and **All variants** side by side.

Files that held several components were split: Button / Button Danger / Button Group / Icon Button / Destructive Icon Button; the four Avatars; the three Tags; the six Cards. Six components got their first story: Header, Footer, Hero, Panel, Logo, Icon. Demo content is neutral: fictional people (Alex Rivera, Sam Okafor, Jamie Lee, Priya Nair, Tomás Ferreira, Mei Tanaka), `example.com`, fictional products.

**Wrong things in Figma's stories that are gone:** a `padded` Card variant that does not exist (and the real `brand` one was hidden); a `secondary` Section variant that does not exist (`neutral` and `image` were hidden); `color` passed to a Tag whose prop is `scheme`, so every status tag rendered brand; `useState` imported from `@storybook/preview-api`; "Hello world" with two icons as the only Button; Porky Pig, hipster ipsum and a link to figma.com as demo content.

**Sidebar.** Getting started → Foundations → Components → Layout → Patterns → Utilities → About SDS. Inside a component: Docs, Playground, then the stories in file order. Families keep Figma's page names as folders (Buttons, Inputs, Avatars, Tags, Cards). The sort is a function in `.storybook/preview.tsx`; it has to be, because an `order` array cannot say "Docs first" at two different depths.

**Docs pages.** `scripts/course/docs-pages.mjs` writes one page per component: the description (read from the story file), every story, then the component's `.tsx` and `.css` straight from `src/ui`. Re-run it after a story file changes.

**Getting started.** New sections: how to read a story, how to ask an agent to build a screen (with a neutral example prompt), and a checklist for the result.

**Manifest and MCP.** `features.componentsManifest: true` in `.storybook/main.tsx`. Storybook now writes `manifests/components.json` (57 entries) in dev and in the build, and `@storybook/addon-mcp` turns on its docs tools: `docs-list`, `docs-show`, `docs-show-story`. Verified by talking to `http://localhost:6004/mcp` directly. The Button entry an agent reads is at the end of this file.

**Not changed:** nothing in `src/ui`, no tokens, no CSS, no new dependency. The Figma library is unaffected: the mirror renders through the hidden *Mirror* story with explicit props, not through these stories.

## What an agent reads, per component

From the story file: the JSDoc above `meta` (description), the JSDoc above each story (story description), and a code snippet per story generated from its `args` (or the `render` source). From the component: the props via react-docgen-typescript. From the Docs page: its text. That is why the rewrite put the descriptions **in the story files** and wrote the variant stories **with args, not JSX**: the manifest is only as good as the stories.

## What is still missing

- **The manifest lists things that are not components.** Every story file becomes an entry, so the four Foundations pages, Figma's Hello page, the hidden Mirror harness and the `useMediaQuery` example show up in `docs-list` with "No component found". No tag or option in Storybook 10.6 excludes a file from the manifest. An agent has to ignore them.
- **Props defaults in the manifest can be wrong.** react-docgen-typescript merges the destructuring defaults of *every* function in a file. `Button.tsx` also contains `ButtonDanger`, so the manifest says Button's `variant` defaults to `danger-primary`. The story args say `primary`, which is right. Same risk in every file with two components sharing a prop name (Avatar/AvatarButton, Tag/TagButton, Text*). The only fix is one component per file, which would touch `src/ui`. Not done.
- **The import line in snippets says `from 'sds'`**, the package name. The override (`@import` in JSDoc) only works in the component file, not in the story. In this repo the real import is `from "primitives"`.
- **Flex and Grid snippets are marked incomplete**: their stories use a local `renderChild` helper the manifest cannot resolve statically. The stories work; only the snippet says so.
- **No test runner.** Every story was rendered once in a browser loop (342 stories, 51 docs pages, 0 errors, 0 console errors after one key warning was fixed), by hand for this session. Nothing runs that check again in CI. Adding `@storybook/addon-vitest` would, and would also turn on the MCP `test` toolset.
- **Not shown because the prop does nothing or has no CSS** (all verified in source, listed so nobody thinks the story forgot it): `AccordionItem isExpanded`/`isDisabled` (dropped by the component); `Tag className` (dropped); `TextareaField isResizable` (never reaches the textarea; works on the bare `Textarea`); `Card align` (children are `width: 100%`, so nothing moves); `PricingCard listSlot` and `sku`/`interval`/`list` land on a DOM `div`; `Table align="right"` (CSS only knows `end`, and column headers never align because the inner div is flex); `Tabs orientation` and `isDisabled` (no CSS); `Slider orientation` (removed by the component); `SwitchField errorMessage` (a Switch has no validation); `Image size="fill"` (needs a parent that stretches it); `Flex alignSecondary="space-between"` (invalid CSS for `align-items`).
- **No visible "required" or "read-only" state.** The system has no CSS for either, so `Required` and `ReadOnly` stories look like Default; the difference appears on submit or when typing.
- **Header content comes from the mock data layer**, not the story: signed in it shows "John Doe" and fetches an avatar from `api.dicebear.com` (an external request). Its own Log in button signs in as "Charlie Brown". Both live in `src/data`, which was left alone. The Footer's links are hard-coded to figma.com in `src/ui`. Both are Figma's files.
- **Prettier is configured but not installed**, so the new files are formatted by hand. `npm i -D prettier` and one run would normalise them.
- **ESLint** flags `import … from "@storybook/react"` in every story file (`storybook/no-renderer-packages`); Storybook 10 prefers `@storybook/react-vite`. Pre-existing in Figma's files, left as is for consistency.
- **Dark mode** was not looked at story by story. SDS follows the operating system; the stories were checked in light mode.

## What surprised us (found while writing stories; all in Figma's code)

- **`isDismissable` never reaches the modal.** `DialogModal` destructures it and does not pass it on, so no dialog closes on a backdrop click, with or without the prop. Escape still works. The *NotDismissable* story uses `isKeyboardDismissDisabled`, which does work.
- **Pagination's Previous/Next are not disabled on the first/last page.** The component passes `disabled` to a React Aria button, which only knows `isDisabled` and drops the rest. Result: an enabled button that does nothing, styled as normal. Verified in React Aria's prop filter, not only by eye.
- **A `<Section>` without `variant` gets the class `section-variant-undefined`.** The default `"subtle"` goes into an unused variable. Every story passes `variant` explicitly.
- **`Fieldset disabled`** sets the native attribute but never applies the `.fieldset-disabled` class its own CSS defines, so the fields block input without looking disabled.
- **`ListBox` selection has no visible mark**: the CSS only reveals an icon child that a bare `ListBoxItem` does not have (Select adds its own). Selected items are correct in the DOM.
- **Auth state leaks between stories** through `localStorage`; the Header stories sign out or in on mount to control it.
- **Storybook evaluates the `storySort` function as plain JavaScript**, so TypeScript annotations in it break the whole index with `Unexpected token ':'`.
- **`scripts/dev-resources/devResources.mjs`** (Figma's) points Figma dev resources at story ids that no longer exist (`sds-compositions-cards--story-card` …). Not touched.
- The upstream findings already in `figma/GAPS.md` were confirmed again from the story side: `lineHeight` only works on `Text`, `TextInput` uses a CSS variable that does not exist, `MenuSection`/`MenuHeader` render empty, a disabled Tab looks enabled.

## Keeping it

- Story file changed → `node scripts/course/docs-pages.mjs`, then `npx tsc --noEmit` (7 errors are Figma's, in `Button.tsx`, `AnchorOrButton.tsx`, `Tag.figma.ts`; anything else is new).
- `git merge upstream/main` can now conflict in `src/stories/`. Keep ours, read what their story changed, add it by hand.
- The manifest is written on every dev start and build; nothing to run.

## The Button entry, as the MCP `docs-show` tool returns it

```
# Button

ID: components-buttons-button

A button starts an action: save, continue, add. `primary` is the one action you want people to
take on a screen, `neutral` sits next to it for the alternative, and `subtle` is for actions
that should not compete for attention. For a destructive action use Button Danger, for a button
that only shows an icon use Icon Button, and for text that only navigates use Link.

## Stories

### Playground
Story ID: components-buttons-button--playground
Every prop as a control. Start here to try combinations.
    import { Button, Flex, IconArrowRight, IconPlus } from 'sds';
    const Playground = () => <Button variant="primary" size="medium" isDisabled={false}>Save changes</Button>;

### Primary
Story ID: components-buttons-button--primary
The one main action on a screen. Use it once per view.
    const Primary = () => <Button variant="primary" size="medium" isDisabled={false}>Save changes</Button>;

### Neutral
Story ID: components-buttons-button--neutral
The alternative next to a primary action, for example Cancel next to Save.
    const Neutral = () => <Button variant="neutral" size="medium" isDisabled={false}>Save changes</Button>;

### Other Stories
- Subtle (components-buttons-button--subtle): Low-emphasis actions that should not pull attention …
- Sizes (components-buttons-button--sizes): Two sizes. `medium` is the default; `small` fits dense places …
- Disabled (components-buttons-button--disabled): `isDisabled` on each variant. The button stays in the layout but cannot be pressed.
- With Icon (components-buttons-button--with-icon): Icons are children, before or after the label. There is no icon prop …
- As Link (components-buttons-button--as-link): With `href` the same component renders as a link …
- All Variants (components-buttons-button--all-variants): Every variant in both sizes, enabled and disabled, in one view.

## Props
    export type Props = {
      /** A URL to link to. */
      href?: string;
      /** The behavior of the button when used in an HTML form. */
      type?: "button" | "submit" | "reset" = 'button';
      size?: "small" | "medium" = medium;
      variant?: "primary" | "neutral" | "subtle" = danger-primary;   // wrong default, see "What is still missing"
    }

## Docs
(the text of the generated Docs page follows)
```

The raw JSON behind it is `dist/storybook/manifests/components.json` → `components["components-buttons-button"]`: `id`, `name`, `path`, `description`, `import`, `jsDocTags`, `reactDocgenTypescript` (props with types, defaults, descriptions and where each prop is declared), `stories` (id, name, description, snippet per story) and `docs`.
