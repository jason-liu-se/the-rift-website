# First message for Claude Code

Put this folder in the website repo as `design/` (and keep it out of the production build), open Claude Code in the repo, and paste this:

---

We're rebuilding this site to match a finished design. Everything you need is in `design/`.

1. Read `design/README.md` and `design/DESIGN.md` in full, then `design/docs/`.
2. Look through this repo: its routes, components, styles, data loading, tests and how images are handled.
3. Look at the screenshots in `design/screenshots/public/`, and open a few boards in a browser to see the hovers and motion.
4. Then write me a plan and stop. It should say:
   - what you'd keep, change and remove
   - the order you'd build in, as small steps I can review
   - anything in the design that clashes with how the site works now
   - questions you need me to answer

Don't write code until I've said yes to the plan.

While building, compare each page with its boards at 1440px and 390px, in dark and light mode, before you call it done. The boards are a reference, so don't copy their code. How the code is written is up to you and my own instructions; the design folder only decides how things look and behave. Colours taken from photos have to pass `design/docs/colour-checks.md`, and I sign them off. Never invent names, credits, dates or numbers. Build Seasons 4 and 5 as finished seasons, even though their map renders and screenshots aren't uploaded yet. Also, the admin's Analytics page has no board: keep what it does and restyle it like the other admin pages.

---

Two other jobs have their own briefs in the Claude project, and are better done in separate sessions:

- `claude/contact-worker-implementation-prompt.md`, for the contact form's Worker
- `claude/admin-api-implementation-prompt.md`, for the admin API
