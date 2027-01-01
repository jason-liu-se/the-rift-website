# Motion

All of this runs on the boards, so open them and watch. The general rules are in `DESIGN.md`.

## Limits

- With reduced motion on, or animations paused on Home, nothing loops or plays by itself and nothing stays hidden. The portal's pictures swap in place of fading.
- **Home needs a Pause animations button** (WCAG 2.2.2): in the navbar left of the theme toggle, in the footer, and in the phone menu. Hide it with reduced motion on. Remember the choice.
- Only what's on screen runs.
- If a script fails, all text must still show. Start hidden only once the script is running.
- Tabbing to something that hasn't arrived yet shows it straight away.
- Don't animate players, slashes, the footer or long text. No smoke, fire or clouds.

## Shared values

| What | Value |
|---|---|
| Arriving | 0.75s, `cubic-bezier(.23,1,.32,1)`, 40px up or 56px sideways (26 and 36px on a phone) |
| Between items | 0.13s; photos in a grid 0.07s; filters 0.05s |
| The crumble | 8px squares from where the cursor came in, 0.4s in and 0.2s out, ease-out |
| Link line | 5px, draws in from the left in 0.25s |
| Navbar hovers | 0.15s fade |
| Admin dialogs and menus | 8px and a fade, 0.16s in, 0.11s out |

## Every page but Home

Everything plays once, as you reach it. Nothing loops, so there's no pause button.

| Page | What moves |
|---|---|
| All | The title and the line under it rise |
| News | The newest post rises, its photo fades in and its title types out. Older posts rise one by one |
| Gallery | The season cards rise, then each season's name rises into place |
| A season's photos | The title slides in, the filters pop in, the photos rise one after another |
| End of a season | The map card rises and its text slides in. The older season comes from the left, the newer from the right |
| Maps | The name slides in from the left, its links from the right, the picture rises, then the three dimensions' names |
| Downloads | The cards rise one by one, and each one's photos slide on from the right |
| Join | The photo fades in and the text rises. The steps come in order: the number slides up in its square, then the words slide in. All of them wait for step 1. Questions rise one by one |
| Terms, Privacy | Only the top: the three short lines slide in from the left |
| 404 | The number rolls to 404 |
| The site broke | The icon, text and button rise. CSS only, so it works when scripts don't |

## Home: the portal

Scroll positions in px, from the top of the page. They're for a 1440 by 900 and a 390 by 844 window.

| What | Computer | Phone |
|---|---|---|
| The arrow crumbles | 90 to 290 | 69 to 222 |
| The title is gone by | 174 | 132 |
| The view turns purple | 100 to 430 | 75 to 325 |
| It crumbles away, top to bottom, to the empty valley | 530 to 1090 | 400 to 820 |
| The first builds fade in | 1390 to 1627 | 1045 to 1225 |
| The valley as it is now fades in | 1807 to 1987 | 1345 to 1525 |
| The progress bar is full | 1977 | 1515 |

- **Pictures:** `valley-afternoon` (the opening and the end), `valley-morning` (empty), `valley-noon` (first builds), and `portal-stone` in front, with the pillars and braziers as nearer layers. Load `valley-afternoon` first.
- **Purple** is a tint on the real screenshot: #a30cf0 with the `color` blend, then #c48ae6 with `multiply`. Its strength is the progress to the power of 1.4.
- **The crumble** is a canvas that draws the tinted screenshot and clears 8px squares from it. The empty valley is already behind it.
- **The arrow** lies flat in the portal and bobs inwards: up 12px and from 103% to 90%, 1.5s each way.
- **Dust:** pale squares of 2 to 6px, 40 on a computer and 24 on a phone, only over the dark stone. Gone by the time the progress bar is full.
- There are no stage names and no "Scroll" text on screen. A sentence only screen readers get says what the pictures show.

### Keeping it smooth

It was laggy at first. This is what fixed it on the boards. How you get there is up to you, but it has to scroll smoothly and never flash:

- Don't set a scroll value as a CSS variable on the whole page. Set it only on the elements that use it, only when it changes, with `@property` and `inherits: false`.
- Make the purple picture once, then fade it with opacity. While crumbling, clear only the squares that changed since the last step, and put them back when scrolling up.
- Follow the mouse at most once per frame, and not at all once the portal is gone.
- Keep Skip, the clickable opening, the title and the arrow on their own layers all the time (`will-change`), or they flash when scrolling starts.

## Home: the rest

| Where | What moves |
|---|---|
| The players | Only the hover: a little lighter, up a little, name shown |
| What's The Rift? | The heading and text arrive, the photo fades in, and the four honey words turn honey one by one |
| Datapacks | The panel rises and its items pop in. Each icon acts out what it does, once and on hover |
| What we do | Each title and its text slide out from their photo: down on a computer (72px), sideways on a phone. The heading, photos and slashes are still |
| Season 8 | The news panel comes in from the right. Lanterns breathe, purple specks float by the portal |
| Explore past seasons | The numbers slide up into place and the rows come in from the right |
| Maps, Gallery, Downloads | The row rises. Stars twinkle over Downloads |
| Meet some of us | It fades in, then the slideshow runs. Slices open and close over 0.8s, `cubic-bezier(.4,0,.2,1)`. A lantern in the kitchen breathes |
| The hole | "really", "big" and "hole" are dug downwards one after another, then "..." dot by dot, then the rest letter by letter |
| The diamonds | The number rolls into place and the text arrives. The End's lights breathe and specks float up |
| Good to know, Basic rules | The white text slides in from the left, top one first. The large honey words and numbers stay still. The rules icon slides up into place |
| The shop | "(not)" arrives a moment after the rest |
| Join The Rift | The text and button rise. Nothing loops |

Breathing lights take 3.4 to 5.6 seconds. Store their positions as percentages of the photo, so a new photo only needs new positions.

Not tested on a real phone yet. The busiest spot is Season 8, with about 20 small animations.
