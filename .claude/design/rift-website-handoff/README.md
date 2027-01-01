# The Rift website: design handoff

Exported 1 January 2027. This folder holds the finished redesign of riftsmp.ca, the website of a small Minecraft SMP community. Rebuild the existing Angular site to match it.

## What's here

| Path | What it is |
|---|---|
| `DESIGN.md` | The design system: colours, type, spacing, components, voice, do's and don'ts. Read it in full before building anything visual |
| `tokens.css` | The same values as CSS custom properties, dark and light |
| `docs/pages.md` | Every page: its route, its boards, how it behaves |
| `docs/motion.md` | What moves, with timings, and how to keep Home's portal smooth |
| `docs/colour-checks.md` | What colours taken from photos have to look like, and how they're signed off |
| `reference/` | One worked example of the above, and a picture of its results. Not code to paste in |
| `docs/messages.md` | Text that only shows sometimes: errors, loading, empty states, form messages |
| `docs/placeholders.md` | Everything on the boards that's made up or a stand-in, and what must be true before launch |
| `boards/` | The designs as working HTML. Open them in a browser, hover, scroll and click |
| `boards/images/` | The images the boards use |
| `screenshots/` | A full-length picture of every board, in the same folders. Home is split into steps in `screenshots/public/home-steps/` |

## Which board to trust

Each public page has four boards: `News`, `NewsLight`, `NewsPhone`, `NewsPhoneLight`. Computer boards are 1440px wide and phone boards are 390px.

| Folder | Use it for |
|---|---|
| `boards/public/` | **The final design.** Exact layout and wording |
| `boards/admin/` | The admin pages. Final, and plainer on purpose. **Analytics has no board:** it already exists in the code. See `docs/pages.md` |
| `boards/edit-mode/` | **Only the admin bar across the top and the Edit tabs.** The pages underneath are an older layout with old wording ("Ask for an invite"). Put the bar and tabs on the pages from `boards/public/` |
| `boards/older-parts/` | **Only layout and behaviour** of parts that were never redrawn: toast, banner, modal, error and empty states, checkbox, switch, markdown, the phone menu. Their colours, corners, diagonal cuts and wording are out of date. Use `DESIGN.md` and `docs/messages.md` for those |

If sources disagree:

1. Jason
2. `boards/public/` for a page's layout and wording
3. `DESIGN.md` for everything else
4. The files in `docs/`

If a board and `DESIGN.md` really conflict, ask Jason. Don't pick one quietly.

## Reading the boards

The boards are pictures that happen to be HTML. They are **not code to ship**.

- **Trust the computed styles, not the stylesheet.** The CSS still holds rules from earlier rounds that later rules override, such as slanted buttons, skewed icon buttons and 4px corners. Measure the rendered element in the browser, or look at the screenshot.
- Don't copy `boards/support.js`, the `x-dc` markup, the `{{ }}` holes, the class names or the inline styles. `support.js` only makes the boards run.
- Each board puts the page in a fixed frame that scrolls inside itself (`.mvw`, `.vw`, `.vp`). On the real site the page scrolls normally, so read `window` scroll where a board reads `scrollTop`.
- Positions are often fixed pixels for 1440px or 390px. Build them fluid, using the grid in `DESIGN.md`. Nothing between 390px and 1440px was drawn: the phone layout applies below 900px, and tablets follow the layout rules in `DESIGN.md`.
- The dark, light, computer and phone boards of a page are **one** responsive, themed page. Don't build four.
- The text is the same on all four versions, apart from a few parts the phone leaves out.
- If a board doesn't load from disk, run `npx serve boards` and open it from there. Fonts come from Google Fonts on the boards.

## The project

- Angular, with `NgOptimizedImage`. Served by a Cloudflare Worker.
- News, gallery and downloads come from a separate Node and Express API.
- The maps are BlueMap, on `map.riftsmp.ca`, embedded in an iframe.
- Site images are hosted on Imgur and ImgBB.

Look at the repo before trusting this list. Keep its existing routes, data loading, tests and conventions unless a change is needed, and say so when it is.

## Who decides what

- **You decide how the code is written.** Jason's own instructions and the repo's conventions come first: structure, naming, libraries, tests, where things run. They win over any code or technique in this folder.
- **This folder decides how it looks and behaves.** Code and technical tips here are examples that are known to work. Use a better way if you have one, as long as the result matches.
- **Colours taken from photos have a final check** that has to pass before they're done. See `docs/colour-checks.md`.

## Build order

Build in small steps that can be reviewed. Stop after each one so Jason can look at it.

1. **Foundations.** Tokens, self-hosted Tilt Warp and Figtree, the light and dark theme, the grid, focus ring, links, buttons with the crumble, icon buttons, fields.
2. **Shell.** Navbar, phone menu, footer, back to the top, toast, banner, modal, error, empty and loading states.
3. **Quiet pages.** Terms, Privacy, 404, the page for when the site breaks.
4. **News,** including how markdown looks.
5. **Gallery:** the seasons, a season's photos, the open photo, the end of a season.
6. **Maps** and the map viewer.
7. **Downloads.**
8. **Join** and the contact form.
9. **Home.** Last, because it reuses most of the parts above and has the scrolling portal.
10. **Admin** and edit mode, then restyle the existing Analytics page to match.

## Leave room for

These aren't finished. Build the slot, use the stand-in, and make the swap a change of data or one file.

- **The hero logo.** The boards show "THE RIFT" as text in the portal. A rendered logo, without players on it, will replace it. Keep it as one component with a fixed box, and keep the `h1` text for screen readers.
- **The players.** The 20 players, the four in "Meet some of us" and the heads in "Join The Rift" are drawn stand-ins. Real renders will come as separate images, and some may stand around the hero. Load them from a list (name, image, size, position). They're never animated, apart from moving up a little on hover.
- **Seasons 4 and 5.** Build them as finished seasons. Their worlds are ready, but the map renders and screenshots aren't uploaded yet, so their pictures are stand-ins. See "Seasons come from data" in `docs/pages.md`.
- **The screenshots.** Nearly all of them will change. Keep each photo's source, alt text, focus point, brightness and stored colour together as data, never spread through the CSS.

## Done means

For each page:

- It matches its four boards at 1440px and 390px, and works at every width between.
- Every state exists: rest, hover, focus, pressed, disabled, loading, empty, error.
- It works with a keyboard and a screen reader. Text is at least 4.5:1, and everything you can press is at least 44px tall.
- With reduced motion on, nothing plays by itself and no text stays hidden.
- No placeholder from `docs/placeholders.md` ships without Jason knowing.
- The checklist at the end of `DESIGN.md` passes.
