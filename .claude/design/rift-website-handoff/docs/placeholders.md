# Placeholders, and what has to be true before launch

Don't invent replacements. Keep these easy to find and change, and ask Jason for the real thing.

## Made up or standing in

| What | Where | Status |
|---|---|---|
| The hero logo | Home | "THE RIFT" in text until the render is ready |
| The players, heads and skins | Home | Drawn stand-ins. 20 players, named PlayerOne to PlayerTwenty |
| Who built what in "Meet some of us" | Home | PlayerOne to PlayerFour, and the builds |
| **Everything about Season 4** | Home, Gallery, Maps, Downloads | "Homestead Edition", "Until early 2020", Minecraft 1.14.4, its photos and its colours. Season 4 itself is real |
| **Season 4 and 5 maps and screenshots** | Home, Gallery, Maps, Downloads | The worlds are ready, the uploads are still to come. All six map renders have to be up before launch. Every picture of them on the boards is a stand-in, apart from `season-5-spawn`, which is real but will be replaced |
| "Survivor Edition" and "Long Haul Edition" | Everywhere Seasons 5 and 6 show | Temporary names |
| Nearly all season photos | Gallery, Maps, Downloads | Which season a photo is from mostly isn't checked. There's no real Season 8 photo |
| The news posts | News, Home | Examples. Use the real ones from the API |
| Photo captions, `[builder]`, `[photographer]` | A season's photos | Examples |
| The filter names | A season's photos | Placeholders. Use them for now, Jason will change them |
| `discord.gg/your-link` | Join | Needs a real invite that never expires |
| What the Discord application asks | Join, the first question | A guess from an older form |
| The admin's posts and numbers | Admin | Examples |

These are real: TheKiller88_5 and Hyq3r and their diamonds in the End, the big hole, the three valley photos in the portal, the season dates for 5 to 8, the admins' Discord names, and the datapacks.

## Images

- The files in `boards/images/` are compressed copies for the boards. Ask Jason for the originals before shipping any of them.
- `portal-stone`, `portal-pillar-*` and `portal-brazier-*` are cut from a screenshot and lit to match `valley-afternoon`. The three valley photos have extra sky added on top, because the portal needs a taller picture. A new valley photo needs the same work.
- `season-5-spawn` still shows on Maps and Downloads. Jason wants it replaced, because it's washed out.
- `player-*` files are the stand-in players. `old-*` files are only for `boards/older-parts/`.
- `discord-symbol-white` is Discord's official file. Don't recolour, stretch or edit it, and keep the word "Discord" beside it.

## The Privacy and Terms pages promise things

Check each one before launch:

- The website keeps no copy of contact questions: nothing in a database, and no names, addresses or messages in logs.
- Questions only go to the support inbox and one admin's email.
- The email services are still Cloudflare, Google and Resend, and the spam check is Cloudflare Turnstile.
- The Discord application asks if people are 18 or older.
- Only the two admins can see applications.
- No analytics beyond Cloudflare's, and no tracking cookies. The admin's Analytics page uses Cloudflare Web Analytics through our API, which fits what the page says. If that ever changes, or the API starts saving anything about single visitors, the Privacy page has to change first.
- Photos load from Imgur and ImgBB.
- **Fonts are hosted on the site.** Loading them from Google Fonts would send visitors' addresses to Google, which the page doesn't mention.
- The "Last updated" dates are right.

Jason wants to check the text of both pages himself. It isn't legal advice.

## Not decided yet

- Where the real players stand around the hero.
- The routes for Terms and Privacy.
- Where a new download card gets its season colour in the admin.
