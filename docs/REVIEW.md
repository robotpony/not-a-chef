# Review

Everything waiting on Bruce, in one place. Tick a box to approve it, or write "no" (or a change) after the item. Claude picks up the answers from here and clears what's done. `docs/PLAN.md` is the work list; this file is only the questions.

Local links need the dev server (`/preview`). Each open section's heading carries `#todo` for Bruce's todo tool; a section is removed once it's answered.

## Fugu decisions #todo

From fugu-agent, 2026-11-11. Nothing here blocks Fugu's work.

- [ ] Optional: list Fugu on themes.gohugo.io after 1.0.

## Hands-on checks for Fugu 1.0 #todo

What the automated checks can't see. Run `/preview`, then on a phone and in a desktop browser:

- [x] Scale a few recipes you cook (slider at 1.5× and 2×): the amounts and the Serves/Makes line read the way you'd say them. Try Grandma Ferguson's buns, Meatballs, Quick hummus.
- [x] Switch units (metric/imperial) on a baking recipe and cook from it once.
- [x] Tick ingredients off on the phone while cooking; tap a glossary word inside an ingredient.
- [x] Keyboard only (Tab, Enter, Esc): search, the gear menu, the photo viewer, the "#" heading links.
- [x] VoiceOver (⌘F5) on one recipe: headings step down in order, scaling is read out.
- [x] In Obsidian: click a `[[Title]]` link in a recipe, with Space Command's "Resolve wiki links by page title" on.
- [ ] `/image-add` with one real phone photo: it lands upright, and `exiftool` shows no GPS.

## Workflow ideas #todo

- [ ] **Food log TODOs show up in Space Command.** Open items in the food log carry `#todo` (five tagged 2026-12-12). `/food-log-summary` lists any open `#todo` lines in the month it summarizes, and older months' plain "TODO" notes get tagged or cleared when one is touched.
- [ ] **A glossary pass at publish time.** `/publish` prints the count from `make glossary-check` without blocking, so suggestions get handled in small batches instead of piling up in new food log months (8 today).
- [ ] **Every draft says what's next.** `make drafts` or `/lint` flags a draft with an empty `working_on`, so its banner has something to say. Subtle tea and Mulled wine are empty today.
- [ ] **One blueprint a month.** 27 of the 33 test kitchen pages are method and blueprint pages. Choose one blueprint a month to cook through and promote; muesli is the easiest place to start.

## Roast poultry and the dry brine method #todo

From the 2026-12-14 update to [[Roast poultry]] and the new [[Dry brine, then season]] method.

- [ ] **Turkey timing.** The table now says dark meat alone at 165°C for 30–45 min, then both at 205°C for 45 min, from "Turkey v2" (2025-October). The log also says "dark meat 165°C × ~1 hour". If that hour is the dark meat's whole time at 165°C (two ovens, or the oven stays at 165°C), the table needs changing.
- [ ] **Breast pull temperature.** v2 pulled the breasts at 63°C; the recipe still says 65°C. At 63°C the safety page asks for a 13-minute hold, which a 10-minute rest may not give.
- [ ] **Safety hold.** The recipe says chicken needs 5 minutes at 65°C; [[Food safety: time and temperature]] says 6. Which is right?
- [ ] **Herb coat amounts.** About 1 tbsp oil and 2 tbsp chopped herbs per kg, on 2–4 hours before cooking, are my estimates.

## Deferred by Bruce

Not questions for now, kept so they aren't lost: the drafts (`make drafts`). The cornmeal-breaded chicken patty research is now a test kitchen recipe, [[Cornmeal fried chicken]].
