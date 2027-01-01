# Pages

Boards are in `boards/public/`. Each name also has `Light`, `Phone` and `PhoneLight`. Layout and wording come from the boards; this file covers what a picture can't show.

| Page | Route | Boards |
|---|---|---|
| Home | `/` | `Home` |
| News | `/news` | `News` |
| Gallery | `/gallery` | `Gallery` |
| A season's photos | `/gallery/:season` | `Season`, `SeasonOpen` (a photo open), `SeasonEnd` (the end of the list) |
| Maps | `/map` (the page is called "Maps") | `Maps` |
| The map viewer | the route the site already uses | `MapLoadingDark`, `MapLoadingLight`, `MapLoadingPhoneDark`, `MapLoadingPhoneLight`, then `MapOpen` |
| Downloads | `/downloads` | `Downloads` |
| Join | `/join` | `Join` |
| Terms of Service | not decided, suggest `/terms` | `Terms` |
| Privacy Policy | not decided, suggest `/privacy` | `Privacy` |
| Page not found | everything else | `NotFound` |
| The site broke | | `SiteError` |

**Redirects:** `/about` goes to `/`, because About is part of Home now. `/contact` goes to `/join#contact`.

**Anchors:** `/join#questions`, `/join#contact`, and one per season on Maps and Downloads, such as `/map#season-7` and `/downloads#season-7`. Arriving at a season on Downloads brightens its card for a moment.

Links that leave the site, such as the download host, open in a new tab.

## On every page

- **Navbar.** See `DESIGN.md`. The links are centred on the page, not between the two ends. Over Home's hero it's 80px and see-through, and turns into the 64px solid band once the portal is behind you.
- **Theme.** The first visit follows the device setting, then the site remembers the choice. The toggle shows the mode you'd switch to: a sun in dark mode, a moon in light mode. The new colours spread out in a circle from the button (0.6s), or as a short fade with reduced motion.
- **Phone menu.** Only an older drawing exists: `boards/older-parts/SR12MobileNav.html`. Keep how it works: a full screen that spreads out from the menu button as a circle (about 0.55s, closing about 0.3s), then the links follow one after another. Use the final colours and corners. It holds News, Gallery, Maps, Downloads, a full-width "Apply to Join" button, the theme toggle as a full-width button and, on Home, Pause animations. While it's open, the "Apply to Join" in the bar fades out. Keep focus inside, close on Escape.
- **Footer.** On every public page except the map viewer. No back to the top button on the 404 and error pages.
- **Never mention the admin pages anywhere public.**

## Seasons come from data

- Each season is one record: number, name, dates, Minecraft version, colours, its download, and for each dimension a photo and a map. Adding or changing one is a change of data, with no change to the layout.
- **Build Seasons 4 and 5 as finished seasons,** the same as 6 and 7: full cards, all three dimensions, and working links to the map, gallery and download. Their worlds are ready. Only the map renders and screenshots aren't uploaded yet, so use the stand-in photos from the boards until Jason swaps them.
- Don't design a "no map yet" version for them, and keep the boards' "Seasons 4 to 7" wording.
- The Season 7 maps are named `s7_overworld`, `s7_nether` and `s7_end`. Expect `s4_` and `s5_` names to follow the same pattern, but keep them in the season's data and confirm them with Jason.
- Until the renders are up, those six maps won't load. That's expected. If a map fails to load for any reason, the viewer shows the normal "Something went wrong" state from `messages.md`, never a broken frame.

## Colours from photos

News posts and gallery photos take three colours from their picture: `bright`, `deep` and `edge`.

| Use | Colours |
|---|---|
| A news post with a banner | `bright` title block, `deep` text part, `edge` bottom edge |
| A news post without one | One of the four fixed sets in `DESIGN.md` |
| An open photo's panel in the gallery | `deep`, with `bright` for the quiet button on it |
| A photo's placeholder while it loads | `deep` |

- **How you build it is up to you:** where it runs, how it's stored, and how the code is written. What it has to produce is in `docs/colour-checks.md`.
- Visitors shouldn't wait for a colour, or see it change after the page loads.
- Posts and photos that already exist need colours too.
- Check early whether the image hosts let you read their pictures. If not, tell Jason what the options are.
- Season colours, section colours and the slashes on the boards were picked by hand. Keep them.

## Home

- The opening is the portal. Everything in it follows the scroll position, so the same position always shows the same picture, in both directions. Values are in `motion.md`.
- The whole opening of the portal can be clicked and plays the trip (9s). Any scroll, tap or key stops it. Its screen reader name is "Scroll to enter".
- "Skip" jumps to "What's The Rift?" with no animation and moves keyboard focus to that heading. Its screen reader name is "Skip to the rest of the page".
- The valley picture stays behind the page under a tint that builds from 0 to 93%, and eases at the end ("Join The Rift"): to 60% in dark mode, 65% in light. The tint is #1a1424 in dark mode and #fff2d5 in light. Coloured sections stay solid over it.
- **Meet some of us** is a slideshow: one slice open at a time, 5 seconds each, with a progress bar under each slice and a pause button. Pointing at, tapping or tabbing to a slice opens it.
- **Maps, Gallery, Downloads:** the one you're on brightens and its link underlines, and the other two darken.
- The shop section has no button, because nothing is open yet.

## News

- Posts are plain markdown with a title, a date posted and an optional banner image. No other fields, and the markdown is never changed for the design. `boards/older-parts/SR42Plain.html` shows headings, lists, quotes, tables, code and photos.
- Headings inside a post are always smaller than its title, whatever level was typed: 21px for levels 1 and 2 (20px on a phone), 18px for level 3.
- Only "Posted on ..." shows. The date created is for the admin pages.
- "Load more" adds the next batch below. Only the newest post gets the large treatment.
- **A post's colours** come from its banner, or from a fixed set if it has none. See "Colours from photos".

## Gallery and a season's photos

- The photos are columns of equal width with photos of different heights, cropped to a mix of shapes: three columns with 16px gaps, two with 8px on a phone. Every column ends on the same line, so photos in a shorter column stretch slightly. Each "Load more" batch is its own block, so nothing already on screen moves.
- At rest a photo is only a photo. On hover or focus it brightens and shows its caption on one line, cut off with "…", and a menu with Download and Copy link. No caption, no text. On touch screens a tap opens the photo.
- **Filters.** Picking several shows photos that have all of them. Once they've scrolled away, a band with the same filters slides out from under the navbar (0.24s) and back when you scroll up. On a phone that band is one row you swipe sideways. The first filter in every row has a straight left side, which needs a few lines of script. The filter names are placeholders that Jason will change later, so keep them as data.
- **An open photo** sits beside the gallery on the right, 640px wide and the full height under the navbar. The gallery goes from three columns to two and keeps the clicked photo in view. The panel takes the photo's colour and stays put while the gallery scrolls. Other photos dim. Close with the cross, Escape or a click on the same photo; arrow keys go to the previous and next. On a phone it slides up from the bottom.
- **Credits.** Same person: "Built and photographed by X". Otherwise "Built by X", "X and Y" or "X, Y and Z", and "Photographed by Z", on separate lines. Leave out whatever isn't known.
- **The end of a season** shows only once every photo has loaded. The large card is that season's map, with the older season on the left and the newer one on the right. With no map, the large card is the next season, or the previous one if there's nothing newer.

## Maps and the map viewer

- The three dimensions are the same width at rest (416px at full width). The one you point at grows to 576px and the others shrink to 336px (0.36s, 0.24s back). Its name moves up and "Open the map" appears under it. On a phone they're stacked and a tap opens the map. With reduced motion the widths don't change.
- **Opening:** the picture you clicked goes on widening until it fills the map's space (0.5s), dims with the loading ring on it, then the map fades in (0.35s). The ring and "Loading the map…" only show after 0.35s. Closing plays it backwards, to the same season.
- The `MapLoading` boards have an older navbar line and button. Use the final navbar.
- **The panel** is 288px and tucks into a 56px strip (0.32s, 0.42s back). Test that the real BlueMap resizes smoothly. If it stutters, resize the map once, at the end.
- BlueMap's own buttons are at the top left, top right and bottom right. Stay clear of them.
- No season dates in the viewer, only the season's name. Season 8 has no map.

## Downloads

- Every season is the same size and layout. None leads.
- Only the Download button can be pressed. No file size on the page.
- The dimensions aren't named on the card, but the photos' alt text names them.

## Join

- Joining happens on Discord. There's **no join form on the website**. The invite link sits in a panel with a Copy button, and must not look like an editable field. Set the link in one place.
- The questions are an accordion, all closed at first (0.28s open, 0.18s close).
- **The contact form** posts to `POST /api/contact`, a separate Cloudflare Worker with its own brief. Until it exists, build the form against this contract:

```
{ "replyBy": "email" | "discord", "contact": "...", "topic": "...", "message": "...", "turnstileToken": "..." }
200 { "ok": true, "ref": "K7PM" }
4xx/5xx { "error": { "code": "VALIDATION_FAILED", "message": "...", "fields": { "topic": "Choose a topic." } } }
```

- The dashed box on the board is where Cloudflare Turnstile goes, with `action: "contact"`.
- Turn off the button while sending. On an error keep everything they typed. Connect each message to its field for screen readers.

## Terms and Privacy

- The "On this page" list is sticky. The part being read is marked, and clicking a name glides to it, or jumps with reduced motion. On a phone it's a 52px bar under the navbar that opens the list.
- Both are written for things that aren't all true yet. See `placeholders.md`.

## Admin and edit mode

Boards: `boards/admin/` and `boards/edit-mode/`, named `Dark` and `Light`.

- Plain, practical and standard software wording ("collections", "2 selected"). Corners are 4px on buttons, rows, panels and pop-ups, and 2px on things inside them, on every admin page.
- **Admin bar on public pages:** 52px across the top, above the navbar, and it scrolls away with the page. Admin link, that page's actions, and an Edit mode switch. Turning Edit mode off never hides the bar, so it can be turned on again.
- **Edit tabs** stick up behind a card's top edge and only show in Edit mode. Single photos get a 44px pencil button instead. Home and the 404 have none.
- In a signed-in admin's navbar, a 36px circle with their initial sits at the far right, beside "Apply to Join". Its menu has Admin page and Log out.
- Lists use pages, never "Load more".
- **Analytics** already exists in the code and was left out of the boards on purpose, because it uses pre-built charts. The page calls our own API, which gets the numbers from Cloudflare's Web Analytics API. Keep that, its charts and what it shows, and never call Cloudflare from the browser. Only restyle it, so it looks like the other admin pages:
  - The same navbar, page title, spacing, corners, panels and buttons as `AdminNews`, `AdminGallery` and `AdminDownloads`, in dark and light mode and on a phone.
  - Theme the chart library through its own options, using `tokens.css`: Figtree for all text, `--text` and `--text-soft` for labels, `--admin-row` for panels, `--line` for the main series, and a quiet tint of the panel colour for grid lines.
  - If a chart needs several colours, don't rely on colour alone. Add labels or a legend, and check each colour is at least 3:1 against its panel.
  - Charts must change with the theme, without a reload. Turn off their animations with reduced motion on.
  - Loading, empty and failed states use the same parts as the rest of the admin.
- It's an item in the admin navbar. The boards were drawn without it, so they show four items: News, Gallery, Maps and Downloads.
- No footer on the admin pages or the login.
- **The API doesn't cover all of this yet:** paged lists with a total, separate "Built by" and "Photographed by" on gallery images, and three images per download. Check before building those screens.
- Not drawn: up and down buttons for reordering (they go in the row menus), and Maps, New season, New download and Manage collections on a phone.
