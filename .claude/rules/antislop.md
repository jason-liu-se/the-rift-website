---
paths:
    - "src/**/*.html"
    - "src/**/*.scss"
---

# antislop

Skills that filter generic AI output from UI, copy, and code comments. Skip them
(and the mode question) for a task that touches none of those.

## Which skill to read

Read these files directly, even if a global skill has the same name. Always read
the core, plus the ones the task needs:

| Task                                | File                                            |
| ----------------------------------- | ----------------------------------------------- |
| Core (always)                       | `.claude/skills/antislop/SKILL.md`              |
| UI and visuals                      | `.claude/skills/antislop-ui/SKILL.md`           |
| Copy and text                       | `.claude/skills/antislop-copywriting/SKILL.md`  |
| People and accessibility            | `.claude/skills/antislop-human/SKILL.md`        |
| Mobile and responsive layout        | `.claude/skills/antislop-layoutmobile/SKILL.md` |
| Code comments                       | `.claude/skills/antislop-code/SKILL.md`         |
| Pixel clone or measured design spec | `.claude/skills/antislop-pixel/SKILL.md`        |

## Mode

Before starting, settle the mode (`during` or `after`) and announce it as the
core's "Two Usage Modes" section describes: the user's explicit choice this
session, then their saved preference, then ask and wait for the answer. A
request to review or audit, or another skill's mode, isn't a choice of mode.

## Updating

Run `npx antislop-ai --update`, then delete the `antislop:start` to
`antislop:end` block it adds to `CLAUDE.md`; this file replaces it. If the block
lists a new skill, add it to the table above.
