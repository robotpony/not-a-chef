# Review

Everything waiting on Bruce, in one place. Tick a box to approve it, or write "no" (or a change) after the item. Claude picks up the answers from here and clears what's done. `docs/PLAN.md` is the work list; this file is only the questions.

Local links need the dev server (`/preview`). Each open section's heading carries `#todo` for Bruce's todo tool; a section is removed once it's answered.

## Design review leftovers #todo

From the 2026-12-23 design review (`mockups/design-review.html`). None of these blocks a publish.

- [x] 1. Should the style guide say the homepage search is a button that opens the search window? It says a real input. Recommended: yes, change the guide. Answer: Yes, change the guide. (Bruce, 2026-12-25)
- [x] 2. Merge the near-duplicate tags, Bread into Breads and Stock into Stocks? Each odd one out has a single page. Recommended: yes. Answer: Yes, with an alias from each old tag page, so its address keeps working. (Bruce, 2026-12-25)
- [x] 3. Shorten Goulash's variation names? They run to five lines in the phone's Recipe details box. Recommended: yes, such as "Mushroom and sherry", "Oven-roasted pork" and "First principles". Answer: Yes, as recommended. (Bruce, 2026-12-25)
- [x] 4. Keep these defaults? Groups in the phone menu no longer close each other, so the one you press stays put; cuisine and tag pages mark Recipes in the nav. Recommended: keep both. Answer: Yes, keep both. (Bruce, 2026-12-25)

## Fugu decisions #todo

From fugu-agent, 2026-11-11. Nothing here blocks Fugu's work.

- [x] Optional: list Fugu on themes.gohugo.io after 1.0.

## Hands-on checks for Fugu 1.0 #todo

What the automated checks can't see. Run `/preview`, then on a phone and in a desktop browser:

- [x] Scale a few recipes you cook (slider at 1.5× and 2×): the amounts and the Serves/Makes line read the way you'd say them. Try Grandma Ferguson's buns, Meatballs, Quick hummus.
- [x] Switch units (metric/imperial) on a baking recipe and cook from it once.
- [x] Tick ingredients off on the phone while cooking; tap a glossary word inside an ingredient.
- [x] Keyboard only (Tab, Enter, Esc): search, the gear menu, the photo viewer, the "#" heading links.
- [x] VoiceOver (⌘F5) on one recipe: headings step down in order, scaling is read out.
- [x] In Obsidian: click a `[[Title]]` link in a recipe, with Space Command's "Resolve wiki links by page title" on.
- [x] `/image-add` with one real phone photo: it lands upright, and `exiftool` shows no GPS.

## Workflow ideas #todo

- [x] **Food log TODOs show up in Space Command.** Open items in the food log carry `#todo` (five tagged 2026-12-12). `/food-log-summary` lists any open `#todo` lines in the month it summarizes, and older months' plain "TODO" notes get tagged or cleared when one is touched.
- [x] **A glossary pass at publish time.** `/publish` prints the count from `make glossary-check` without blocking, so suggestions get handled in small batches instead of piling up in new food log months (8 today).
- [x] **Every draft says what's next.** `make drafts` or `/lint` flags a draft with an empty `working_on`, so its banner has something to say. Subtle tea and Mulled wine are empty today.
- [x] **One blueprint a month.** 27 of the 33 test kitchen pages are method and blueprint pages. Choose one blueprint a month to cook through and promote; muesli is the easiest place to start.

## Deferred by Bruce

Not questions for now, kept so they aren't lost: the drafts (`make drafts`). The cornmeal-breaded chicken patty research is now a test kitchen recipe, [[Cornmeal fried chicken]].
