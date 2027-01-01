---
paths:
    - "src/**/*.html"
    - "src/**/*.scss"
---

# UI standards

## Colours

Every colour comes from the palette in `src/theme-colours.scss`.

### Redesigned pages

- Use the custom properties (`var(--page)`, `var(--text)`, …), not the SCSS
  variables: the maps in `theme-colours.scss` list them, and `src/_tokens.scss`
  emits them per theme (through `App`'s styles, see
  [rendering.md](../docs/rendering.md)). Add a token to `$tokens-shared`, or to
  both theme maps.
- `ThemeStore` (`src/app/core/theme/`) sets `data-theme` on `<html>`; without
  scripts the tokens follow the device setting.
- The focus ring uses `--focus`: white on dark, near-black on light.

#### Base styles

- Put `class="redesigned"` on the root of each redesigned area (the shell, a
  page, a pop-up; CDK overlays render outside their component, so give them the
  class too). It sets the font, text colour, page background, plain links and
  focus ring inside, and switches off the old global font rule there, so don't
  wrap an old page in it.
- `@use` the mixins a component needs from `src/`: `layout`, `typography`,
  `links`, `focus`, `surfaces`. Give headings a typography mixin; sizes used
  only once stay with their page. Give headings and paragraphs their own margins
  (Material's still apply).
- `page-grid` children need a `grid-column`. Flex children with long words need
  `min-width: 0`. `standalone-link` isn't for links inside a sentence.
- Space with the `--space-*`, `--page-edge`, `--grid-gap`, `--section-gap` and
  `--radius*` properties (`src/_redesigned.scss`).
- Everything focusable in `.redesigned` already has the ring; include
  `focus-ring` only where another rule removes it. Inside a clipping container,
  set a negative `outline-offset`.
- A section or card that stays dark or coloured in both themes includes
  `coloured-surface`; a page-coloured card inside one includes `theme-surface`.
- Icons are data from `lucide`, drawn by `Icon` (`src/app/shared/ui/icon/`):
  `<svg [appIcon]="ArrowRight"></svg>`. Don't switch to `@lucide/angular`: the
  dev server loads all of its one 12.5 MB file, which hangs server rendering.

#### Motion

- `appArrive` (`src/app/shared/ui/arrive/`) moves content in once, as the
  visitor reaches it: `up` (default), `left` or `right`, with `arriveOrder` to
  stagger items. Choose what moves, rather than giving everything the same one.
  Never long text, players, slashes, the footer, or the main content at the top
  of a page.
- Filled buttons crumble on hover by themselves (`src/app/shared/ui/crumble/`).
  Things used all the time, such as the navbar, just fade. The crumble copies a
  button's content, so don't style that content by position (`:last-child`) or
  from outside the button (`button > span`): the copy can differ.
- A new animation asks `Motion` (`src/app/shared/ui/motion/`) first, so they can
  all be switched off in one place.

#### Controls

- `appButton` (`src/app/shared/ui/button/`), on a `<button>` or a link: `main`
  for the page's one main action, `main-outline` for "Read the news" and "Load
  more", `second` for every other action, `delete` for destroying something (not
  on the crimson section). A plain link stays a link (`standalone-link`). Let a
  row of buttons wrap: two may not fit side by side on a phone with large text.
- `appIconButton` (`src/app/shared/ui/icon-button/`) for an icon alone, with an
  `aria-label`: `filled`, or `plain` in a bar such as the navbar.
- `aria-disabled="true"` on a button only looks disabled: ignore the click
  yourself, and guard the submit handler, since a submit button still submits.
  Use it instead of `disabled` where the button must keep focus (while sending).
- A link can't be disabled: leave out its `href` or `routerLink`
  (`[routerLink]="null"`).
- Fields use the mixins in `src/_fields.scss` on a real label, input, textarea
  or select, and an element for the error, wired with `aria-describedby`. Set
  `aria-invalid="true"` on the field control, and keep the error element empty
  until there's a message. Field controls reserve room below for their line. On
  a failed submit, focus the first invalid field.

### Pages not yet redesigned, and admin

They use the SCSS variables (which `src/theme.scss` builds the Material theme
from):

- Use role names (`$colour-primary` etc.) where a colour plays that role.
- Reuse an existing colour rather than adding a near-duplicate. Derive
  transparent variants from it, e.g. `rgba($colour-primary, 0.9)`.
- Add genuinely new colours to the palette with a descriptive name, never as a
  raw hex/`rgb()` in a component stylesheet. Replace raw literals in styles you
  touch.
- Keep the palette organized: grouped by purpose under comment headings, base
  colours before the role names that reference them, `$colour-<name>` naming, no
  unused colours (except tokens a planned redesign page needs).

## Components

- Build interactive patterns (menus, tabs, listboxes, selects, accordions, etc.)
  on [Angular Aria](https://angular.dev/guide/aria): headless directives that
  handle keyboard, focus, and ARIA, styled with our own SCSS. Use `@angular/cdk`
  for what Aria doesn't cover (overlays, dialogs, focus traps, drag and drop).
- Angular Material is only for the admin pages. Don't add it elsewhere.
- `src/theme.scss` themes only the Material components the public pages use;
  `src/admin-theme.scss`, a separate stylesheet the admin page loads, themes the
  ones only the admin tools use (keeping them out of every page's CSS). Add a
  component's theme to one of them when you start using it.

## Accessibility (WCAG 2.2 AA)

- Semantic HTML and Aria patterns over clickable `div`s.
- Meaningful `alt` (empty if decorative); accessible names on icon-only buttons
  and iframes.
- AA contrast.
- Motion is pausable and respects `prefers-reduced-motion`.

## Keyboard

The whole site works by keyboard alone:

- Logical Tab order; real `<button>`/`<a>` elements (no positive `tabindex`).
- Always-visible focus.
- No focus traps outside dialogs/menus, which close on Escape and restore focus.
  Exception: an alert dialog over a page that no longer works (the session-ended
  dialog) stays open and offers its own ways out.
- Sensible focus on route changes.
- When the focused element is removed (a dismissed notice, a retry that
  succeeds, content swapped for an error), move focus somewhere sensible
  (`<main>` or the new content's heading); never let it fall to `<body>`.

## Dynamic content

- Announce changes with a live region that's already in the DOM, or the CDK
  `LiveAnnouncer`. A `role="alert"`/`status` element inserted with its text
  already in it often isn't read, and one re-created on every navigation is read
  again each time.
- Put `role="alert"` on the message only, not on a container with buttons, so
  changing a button label doesn't re-read everything.
- Async results: ignore any response but the latest request's (a request counter
  or `switchMap`), not "is this still the current page".

## States and layout

- Every view backed by data has a loading, an empty, and an error state, and
  shows when a refetch is under way instead of leaving stale content looking
  current.
- Show each fact once: don't repeat a date or status in a badge and the text
  beside it.
- Bars and messages that appear on interaction (a selection bar, a hint) take
  reserved space or overlay the page, instead of pushing down the content the
  user is acting on.
- Keep secondary text (hints, metadata) visibly quieter than labels and content.
- On narrow screens, show what a row is for (its name and main status) and move
  the rest into its detail or a menu. Don't stack every column into labelled
  lines.

## Responsive

- Mobile-first `min-width` queries reusing the breakpoints in
  `src/app/core/config/breakpoints.ts`.
- Flexible layouts (flexbox, grid, `clamp()`, relative units) over fixed widths;
  images and embeds scale to their container.
- Reflow at 320px and 200% zoom without horizontal scroll; 24×24 CSS px minimum
  targets; nothing hover-only.
- Every page keeps the page scrollbar's place, so content doesn't shift when the
  scrollbar appears or disappears. A band whose background spans the page (a
  bar, a section's colour or image) includes `fill-scrollbar-gap` (or
  `fixed-fill-scrollbar-gap` if fixed) so its background fills that place
  (`src/scrollbar-gap.scss`).
- Check how a change looks on other screen sizes. If it doesn't translate
  smoothly, ask whether mobile and desktop should diverge or share one scalable
  approach.

## SEO

- One `<h1>` per page and a logical heading order.
- Descriptive link text and real `<a routerLink>` links for navigation.
- Compressed WebP images sized for their use; nothing render-blocking.
- Content and background images use `<app-optimized-image>`
  (`src/app/shared/ui/optimized-image/`), not `<img>` or CSS `background-image`,
  so they're resized. The browser loads the smallest width that covers the
  image's drawn size, so give `sizes`, or `uncroppedSizes` where a narrow box
  crops a wider image. Mark the page's LCP image (e.g. its banner) `priority`,
  and full-screen views `original`. The admin page serves originals (its own
  `IMAGE_LOADER`), and Discord avatars stay plain `<img src>`.
- Route titles and descriptions: see [seo.md](./seo.md).
