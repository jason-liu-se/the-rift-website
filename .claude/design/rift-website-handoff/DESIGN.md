---
name: The Rift
description: Design system for riftsmp.ca, the website of a small Minecraft SMP community
colors:
  # Brand, same in both modes
  rift-purple: "#9506f8"
  rift-purple-hover: "#c296ff"
  rift-purple-line: "#ab65fe"
  honey: "#fddb91"
  warm-white: "#fbfaf5"
  button-hover-ink: "#0d0a13"
  second-blue: "#284e99"
  second-blue-hover: "#c4d8fd"
  second-blue-hover-ink: "#0f1e3b"
  delete-red: "#a82a3c"
  # Dark mode
  page-dark: "#1f1b27"
  card-dark: "#363140"
  panel-dark: "#2b2634"
  deepest-dark: "#17131e"
  card-edge-dark: "#0d0a13"
  text-dark: "#fbfaf5"
  text-soft-dark: "#d5d0e0"
  highlight-dark: "#c296ff"
  error-dark: "#ff9aa5"
  # Light mode
  page-light: "#fff2d5"
  card-light: "#fffcf6"
  fill-light: "#f7e1b2"
  card-edge-light: "#e6cc93"
  text-light: "#231f33"
  text-soft-light: "#575168"
  highlight-light: "#7e00d3"
  error-light: "#a82a3c"
  # Sections, same in both modes
  section-blue: "#152d66"
  rules-crimson: "#801b34"
  footer-navy: "#060f35"
  footer-step-1: "#0e2050"
  footer-step-2: "#0a1743"
  field-on-blue: "#d9e1f6"
  hole-red: "#1f0908"
  shop-green: "#142c20"
  join-plum: "#3a1d4d"
  invite-panel: "#24102f"
  not-found: "#1c0d3d"
  # Seasons and dimensions
  season-8: "#12401f"
  season-7: "#33235c"
  season-6: "#173f1c"
  season-5: "#0b3f70"
  season-4: "#00474a"
  nether: "#4d0f14"
  end: "#2f1658"
typography:
  hero-name:
    fontFamily: "'Tilt Warp', sans-serif"
    fontSize: "148px"
    fontWeight: 400
    lineHeight: 0.9
  home-heading:
    fontFamily: "'Tilt Warp', sans-serif"
    fontSize: "52px"
    fontWeight: 400
    lineHeight: 1.1
  page-title:
    fontFamily: "'Tilt Warp', sans-serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.2
  section-heading:
    fontFamily: "'Tilt Warp', sans-serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.2
  item-heading:
    fontFamily: "'Tilt Warp', sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.2
  card-title:
    fontFamily: "'Tilt Warp', sans-serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.2
  body-large:
    fontFamily: "Figtree, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Figtree, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.2
  nav:
    fontFamily: "Figtree, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.2
  small:
    fontFamily: "Figtree, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  line: "3px"
  thin: "6px"
  all: "12px"
spacing:
  s4: "4px"
  s8: "8px"
  s12: "12px"
  s16: "16px"
  s24: "24px"
  s32: "32px"
  s48: "48px"
  s64: "64px"
  s96: "96px"
  s128: "128px"
components:
  button-main:
    backgroundColor: "{colors.rift-purple}"
    textColor: "{colors.warm-white}"
    typography: "{typography.button}"
    rounded: "{rounded.all}"
    padding: "0 24px"
    height: "48px"
  button-main-hover:
    backgroundColor: "{colors.rift-purple-hover}"
    textColor: "{colors.button-hover-ink}"
  button-second:
    backgroundColor: "{colors.second-blue}"
    textColor: "{colors.warm-white}"
    typography: "{typography.button}"
    rounded: "{rounded.all}"
    padding: "0 24px"
    height: "48px"
  button-second-hover:
    backgroundColor: "{colors.second-blue-hover}"
    textColor: "{colors.second-blue-hover-ink}"
  button-nav:
    backgroundColor: "{colors.rift-purple}"
    textColor: "{colors.warm-white}"
    rounded: "{rounded.all}"
    padding: "0 16px"
    height: "44px"
  button-hero:
    backgroundColor: "{colors.rift-purple}"
    textColor: "{colors.warm-white}"
    rounded: "{rounded.all}"
    padding: "0 40px"
    height: "72px"
  icon-button:
    backgroundColor: "{colors.second-blue}"
    textColor: "{colors.warm-white}"
    rounded: "{rounded.all}"
    size: "48px"
  card-dark:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.all}"
    padding: "32px"
  card-light:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.all}"
    padding: "32px"
  field:
    backgroundColor: "{colors.field-on-blue}"
    textColor: "{colors.text-light}"
    typography: "{typography.body}"
    rounded: "{rounded.all}"
    padding: "0 16px"
    height: "52px"
---

# Design System: The Rift

Updated 31 December 2026. This file holds the lasting rules and values. For the exact layout and wording of a page, build from its boards in `boards/public/`. If this file and a board disagree, ask Jason.

The system covers every public page and anything new we make for The Rift. Admin pages use the same colours and type but stay plain and practical. When Jason asks for a new direction or wants to explore, he can set any rule here aside.

## Overview

**The site should feel like the world we built and the people who play in it.** It gets its warmth from real screenshots, colours sampled from them, real names and plain wording. Warm doesn't mean brown or cosy everywhere. It's the opposite of sterile: neutral, generic, unowned.

It's one cohesive site. The type, corners, buttons and base colours are the same on every page. What makes a page its own place is its screenshots and the colours taken from them, not a new style.

Three ideas run through it:

- **Fractures:** diagonal slashes let several photos share one space.
- **Community:** real builds, players standing around, names where they belong, soft 12px corners.
- **Past, present and future:** the portal on Home goes back through the same valley over time, and every old season keeps its own colour.

Home is mostly for outsiders. It explains the server and makes them want to join. Every other page is mostly for members who came to do something: see a map, download a world, find a photo, read the news.

**It shouldn't look:**

- sci-fi, techno or futuristic
- old, aged or earthy
- like a software product
- like any other Minecraft server

**Key characteristics**

- A dark page with a slight purple tint, or a pale honey page in light mode. Never black, never cream.
- Purple marks what you can press. It's never the background of a section.
- Solid surfaces with a hard bottom edge. No glass and no glows.
- One corner size, 12px.
- Large screenshots that fade into colours taken from them.
- One big moment per page, and quiet around it.

## Colors

Purple is the brand colour. Honey is its warm partner. Everything else comes from the photos.

### Base colours

| Role | Dark mode | Light mode |
|---|---|---|
| Page | #1f1b27 | #fff2d5 |
| Card, pop-up | #363140 | #fffcf6 |
| Filter | #363140 | #f7e1b2 |
| Panel (news on Home) | #2b2634 | #fffcf6 |
| Deepest | #17131e | #f7e1b2 |
| Card edge | #0d0a13 | #e6cc93 |
| Text | #fbfaf5 | #231f33 |
| Smaller text | #d5d0e0 | #575168 |
| Highlighted words, links, icons | #c296ff | #7e00d3 for words and links, #9506f8 for icons |
| Lines, outlines, current page | #ab65fe | #9506f8 |
| Focus ring | #c296ff | #9506f8, but #c296ff on dark or coloured sections |
| Error | #ff9aa5 | #a82a3c, but #ff9aa5 on a blue section |

Both modes ship. The first visit follows the device setting, then the site remembers the choice.

### Buttons and controls (same in both modes)

| Role | Rest | Hover |
|---|---|---|
| Main button | #9506f8, text #fbfaf5 | #c296ff, text #0d0a13 |
| Second button, icon button | #284e99 with a 4px #ab65fe bottom edge | #c4d8fd, text #0f1e3b |
| Delete | #a82a3c, text #fbfaf5 | |
| Fields on a blue section | #d9e1f6, text #231f33 | |

### Sections (same in both modes, text #fbfaf5)

- **Blue section** #152d66: "What's The Rift?", Season 8 and "Good to know" on Home, and the contact form on Join.
- **Crimson** #801b34: only for the rules. It has to look like rules, not something to skip.
- **Footer** #060f35, with two 24px steps above it: #0e2050, then #0a1743.
- **From a photo:** the big hole #1f0908, the shop #142c20, the Join photo #3a1d4d, the Discord invite panel #24102f, the 404 page #1c0d3d. On Home, Maps #00346c, Gallery #642200 and Downloads #02383d.

### Seasons and dimensions

A season keeps its colour everywhere.

| | Card | Maps panel, dark | Maps panel, light | Accent, dark | Accent, light |
|---|---|---|---|---|---|
| Season 8 | #12401f | #2b2634 | #363140 | | |
| Season 7 | #33235c | #291f42 | #e8c6be | #c98a9f | #7d2c4c |
| Season 6 | #173f1c | #1b2d22 | #d3d9a6 | #9dbb6c | #235c2c |
| Season 5 | #0b3f70 | #152d4c | #c0d6cd | #74b3c4 | #0b4f85 |
| Season 4 (placeholder) | #00474a | #0b3335 | #b9ddd9 | #5cc7ad | #00565a |

The Nether is #4d0f14 and the End is #2f1658.

### News posts

Each post has a bright title block, a deeper text part and a darker bottom edge. They're the same in both modes.

- **With a photo,** all three are sampled from it. Only the hue and strength come from the photo. The lightness is fixed, so white text is always readable.
- **Without a photo,** the post gets one of the four sets below, picked from its id. It never changes, whatever the order or number of posts.

| | Title block | Text part | Bottom edge |
|---|---|---|---|
| Green | #1d7038 | #12401f | #0a2612 |
| Teal | #04707a | #013a40 | #012327 |
| Blue | #3150b5 | #1a2a6c | #0f1a49 |
| Red | #a82a48 | #5c1226 | #390a17 |

### Rules

**Purple is for what you can press.** Also for icons, lines and highlighted words. Only small controls are filled with it, never a section. (A dark purple taken from a photo or a season, like the Join page's #3a1d4d or Season 7's #33235c, is fine.) Purple edges only go on things that can be pressed; cards and pop-ups have a plain edge.

**Purple words on gray, honey words on colour.** Highlighted words are purple on the page and card colours. On any coloured section or photo they're honey #fddb91. Never put purple text on blue.

**Colours come from the photo.** A card or section beside a photo takes its colour from that photo, dark enough for light text in both modes.

**Every colour has a hue.** No pure black, white or gray, and no cream or beige. Shadows and overlays are tinted too.

**Text is at least 4.5:1,** including over photos. Icons, outlines and focus rings are at least 3:1.

## Typography

**Headings:** Tilt Warp. It has one weight, so show emphasis with colour.
**Everything else:** Figtree, 400 to 700.

Both are on Google Fonts. Don't add a third typeface.

| Role | Computer | Phone | Where |
|---|---|---|---|
| Name in the hero | 148px | 90px | Home only |
| Big moment | 72 to 112px | 44 to 64px | Once or twice on Home ("It's Season 8 right now") |
| Newest post's title | 64px | 40px | News |
| Home section heading | 52px | 34px | "What we do", "Meet some of us" |
| Page title | 48px (56px on Join) | 34px | Every other page |
| Section heading | 36px | 26px | |
| Item heading | 28 to 30px | 24px | Trade, Build and grind |
| Card title | 24 to 26px | 22 to 24px | |
| Body on Home | 20px | 17px | |
| Body | 18px | 17px | |
| Links in the navbar | 17px, weight 600 | in the menu | |
| Dates and labels | 16px | 16px | The smallest size |

- Headings have a line height of 1.1 to 1.2, body 1.45 to 1.6, and long legal text 1.65.
- Keep a line of body text to about 60 to 75 characters.
- Build hierarchy with colour and weight before size. Use two or three text sizes in one card.
- Secondary text gets the softer colour, not a thinner weight.
- Use sentence case. Titles already written another way, like "Apply to Join", stay as they are.
- Monospace is only for real code.

## Layout

**Grid:** 12 columns with 32px gaps. Content stops at 1312px and sits in the centre, with 64px edges below that. Tablets have 32px edges, phones 24px, and both use 16px gaps. The phone navbar starts below 900px. Most visits are on a computer, but every page gets a phone layout.

**Spacing:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Nothing in between.

| Where | Computer | Phone |
|---|---|---|
| Between sections | 96px | 64px |
| Heading to its content | 24 to 32px | 16px |
| Inside a card | 32px | 24px |
| Between cards | 32px | 16 to 24px |
| Between two unrelated topics | 128px | 72 to 80px |

**Spacing shows what belongs together.** A heading sits closer to its own content than to the section before it. Group with space before using a line or a box.

**One big moment per page.** On Home it's the portal. Everything else stays steady so it lands. If a page feels busy, remove something.

**Neighbouring sections look different.** Change the layout, the colour or the size of the photos, and put a quiet section between two big photos. Avoid a centred heading over a row of equal boxes, section after section.

**Equal things look equal.** Archived seasons are the same size and layout, and none of them leads.

**Section edges are straight.** The one big slant is the one into the rules on Home.

**Overlap rarely.** A few overlaps are fun, but titles stay inside their own section.

**Near, middle, far.** Use distance to set the mood. Interiors and details feel close and warm. Builds seen from a path are where most content sits. Wide views open a page up, so use them once or twice. A close view just before a wide one makes the wide one hit harder.

## Elevation & Depth

Surfaces are solid. Depth comes from a hard edge along the bottom, not a blur.

- **Cards and pop-ups:** `0 6px 0` in the card edge colour. A card with its own colour uses a darker step of that colour.
- **Second and icon buttons:** a 4px #ab65fe bottom edge.
- **Navbar on a page:** `0 2px 12px #0b081199` in dark mode, `0 2px 12px #8a6a2a40` in light mode.

Soft shadows are for things that really sit in front of something else: the photos on a download card, the open photo panel, a player's name tag. They're layered and tinted, a tight one and a wide one, such as `0 2px 3px #0b081180, 0 8px 20px #0b081166`.

No glows, no frosted glass, no blur behind panels. Behind a pop-up, the page dims with a dark tint.

## Shapes

**12px corners on everything on public pages:** buttons, cards, photos, fields, menus, name tags, players' heads and the focus ring. This includes things inside other things. Corners don't change on hover.

**Admin pages** use 4px on buttons, rows, panels and pop-ups, and 2px on things inside them, on every admin page.

Only thin things differ: rows inside a menu and bars are 6px, and 5px lines have 3px ends. Photos that reach the edge of the screen have no rounding.

**Slashes go on photos and gallery filters, nowhere else.** They're how several photos share one space.

- 4px wide, 3px on a phone. Straight, solid and still, all leaning the same way in one place.
- The angle is 16 degrees on the gallery filters.
- Each slash takes its colour from the photo to its right, or below it when they stack. Never brand purple by default.
- A single slanted edge beside one photo is fine where it's already used: "What's The Rift?", the end of a season's photos, and Terms and Privacy in light mode.

**No slanted buttons, cards, lines or name tags.** They looked too sci-fi.
**No lines that break, jump and carry on.**

**Icons** are Lucide: outline, 2px lines, 24px beside text. Don't draw our own. Discord's symbol comes from its official file and is never recoloured.

## Imagery

The screenshots do most of the work. Use real ones from the server.

- **Show a photo in one of four ways:** several sharing one space with slashes, fading into a colour taken from it, full width, or plain with 12px corners.
- **Few and large** beats many and small, except in the gallery.
- **Put text where the photo is calm,** or on the side that fades out. The fade is solid behind the words.
- **Crop with purpose.** Keep the lantern, the stall or the build in view.
- CSS can brighten or tint a photo. It can't add things, cut things out or repaint the scene.
- Keep new graphics to simple shapes. If a photo can do the job, use the photo.
- Each photo needs one stored colour, for its placeholder and its card.
- Don't use `s5-spawn-side`, because it's washed out. Don't use stock photos or generated scenes.
- **No leaning prints, photo cards with a white or cream border, or piles of photos.**

## Motion

The site should feel lively without making anyone feel sick.

- **Things arrive once, as you reach them.** They rise 40px or slide 56px (26 and 36px on a phone) over 0.75s with `cubic-bezier(.23,1,.32,1)`, 0.13s apart. Choose what moves. Don't put the same fade on everything.
- **Things move from where you acted.** A menu grows out of its button. Closing is quicker than opening.
- **The crumble** is our signature. On hover, a button's fill breaks away in 8px squares from where the cursor came in: 0.4s in, 0.2s out. It's for main and second buttons, and for photos that finish loading. Things used all the time, such as the navbar, just fade in 0.15s.
- **Hovers brighten.** In a set of photos, the one you're on brightens and the others dim. Buttons and cards don't lift.
- **Only Home loops anything:** small things like dust, stars and lantern light, and the "Meet some of us" slideshow, which has its own pause button. Home also needs a Pause animations button.
- **With reduced motion or animations paused, nothing plays by itself** and no text stays hidden.
- **Never animate:** players (they only move up a little on hover), slashes, the footer and long text. A slash only moves when the photos beside it change size.
- **Don't use:** smoke, fire, clouds or anything that needs an object cut out of a screenshot.
- **Admin:** pop-ups open in 0.16s and close in 0.11s. Nothing else moves.

The values for each page are in `docs/motion.md`.

## Voice

**Say what things are.** Headings name the section. Sentences are short and factual, the way a member would explain it to a friend. A joke is welcome when it's ours, like the really big hole, but not in every section.

- The slogan is "Built by players. Forged by community." It goes under the name on Home. Don't write other slogans.
- Join buttons say "Apply to Join".
- Write dates the way people say them: "Posted on Friday".
- Seasons are written "Season 7: Refractured Edition", with dates like "December 2024 to June 2026".
- Errors never blame the visitor. Say "Something went wrong", then what to do.
- Admin pages use standard software wording.
- Never say "we're not picky". Never mention the admin page in public.

**People**

- Use Minecraft usernames. The only Discord names shown are the two admins' official ones, on the Join page.
- Credit builders and photographers in the gallery, and say who made the builds in "Meet some of us". Photos used as decoration have no credit.
- No leaderboards, playtime, streaks or live player counts. Nobody should feel they have to play.
- **Never invent people, credits, dates or numbers.** Mark anything made up as a placeholder.

## Components

### Buttons

A page has one main button at a time. Everything else steps down to a second button or a link.

- **Main:** solid purple, 48px tall, 24px at the sides. 72px tall in the hero (60px on a phone), 44px in the navbar. On hover the inside crumbles to #c296ff and the purple edge stays.
- **"Read the news" and "Load more":** the main button, but on hover the fill crumbles away to leave a 2px outline.
- **Second:** blue with the purple bottom edge.
- **Icon button:** 48px, like the second button. Its icon acts out what it does.
- **Plain icon button** in the navbar: 44px, no fill.
- Everything you can press is at least 44px tall.

### Links

- **On their own:** no underline at rest, often with an arrow. On hover a 5px line draws in from the left over 0.25s.
- **In a sentence:** coloured, with a thin 1px underline.

### Focus

A solid 3px ring with a 3px gap and 12px corners. It's #c296ff on dark and coloured surfaces and #9506f8 on light ones.

### Navbar

THE RIFT on the left, links centred on the page, then the light and dark toggle and "Apply to Join" on the right. It's 80px and see-through over Home's hero, and a solid 64px band everywhere else. The current page has a 5px purple line under it. On the Join page, "Apply to Join" is plain text with that line.

On a phone it's the name, "Apply to Join" and a menu button. The menu fills the screen, spreading out from that button.

### Footer

Navy, and always darker than the page. The name and "Not affiliated with Mojang or Microsoft." are on the left, with three columns of links on the right. A back to the top button sits on its top edge. No Discord link, server address or copyright line.

### Cards

Each job has its own card, not one card with variants.

- **News post:** a photo if there is one (440px tall for the newest, 320px for the rest), a bright title block, then the text. The newest is 880px wide. The photo's height never depends on the text. Everything is plain markdown, with no special fields.
- **Season on Gallery:** the newest season is one large card. The older ones share a picture, split by slashes.
- **Season on Maps:** the Overworld, Nether and End share one picture, on the season's panel. The one you point at widens.
- **Download:** the season's name and dates, a main button, and three photos standing 40px taller than the card. Only the button can be pressed.
- **Missing seasons:** "Seasons 1 to 3 are gone." comes last, in a quiet style.
- Gallery and Downloads cards sit straight on the page. Only Maps has coloured panels behind its seasons.

### Gallery filters

One strip, 44px tall, cut by slashes with 4px gaps. The first filter in each row has a straight left side. A picked filter is purple.

### Fields

52px tall, a pale fill and 18px text, with a bold label above. A 5px purple line sits just below the field. Errors turn the outline and the line to the error colour, with an icon and a message. The dropdown's menu grows down from the field.

### Messages

- **Toast:** slides up from the bottom right. Good news leaves after 5 seconds, and bad news stays until it's closed.
- **Banner:** a full-width band above the navbar for when the site is down or you're offline. It pushes the page down.
- **Something didn't load:** a quiet space the size of what's missing, with "Something went wrong" and "Try again". If the whole page breaks, it fills the page and the button says "Reload".
- **Nothing here yet:** the same space with a calm icon and somewhere else to go.
- **Loading:** one ring whose tail breaks into squares, and only after 0.35s. Photos show their stored colour until they arrive.

## Do's and Don'ts

### Do:

- **Do** start from the screenshots, then take the colours from them.
- **Do** make the main action the most obvious thing on the screen.
- **Do** design every state: rest, hover, focus, error, loading and empty, in both modes and on a phone.
- **Do** use real names, real builds and real dates.
- **Do** reuse these parts before making a new one.

### Don't:

- **Don't** use the brand purple as a section's background, or purple text on blue.
- **Don't** slant anything except the slashes and edges listed under Shapes.
- **Don't** use glows, glass, gradients for decoration, blobs or 3D shapes.
- **Don't** put small tracked capitals above a heading, or join facts with dots ("S5 · x −880").
- **Don't** put thin lines between rows. Use space or colour.
- **Don't** repeat rows of a title with a gray subtitle, or grids of icons.
- **Don't** use glowing status dots or text under 16px.
- **Don't** build a whole section around wordplay.

### Before calling it done

1. What's this screen for, and is that the most obvious thing on it?
2. Is every gap on the scale, and does spacing show what belongs together?
3. Are the corners 12px and the edges, lines and shadows the same as everywhere else?
4. Is purple only on things you can press, icons, lines and highlighted words?
5. Is everything on it true, or marked as a placeholder?
6. Does it work with a keyboard, with reduced motion, in both modes and on a phone?
7. Take the name off. Is it still obviously The Rift, and would it make someone want to log in?

## Not settled

- The hero logo, and where the players stand around the hero.
- Season 4's name, dates and photos are placeholders. Its colours are Claude's picks. Seasons 5 and 6 have temporary names.
- The gallery's real filter names. The ones on the boards are placeholders.
- The checkbox, switch, toast, banner and error parts haven't been redrawn in the final colours and corners. Use the base colours and 12px until they are.
