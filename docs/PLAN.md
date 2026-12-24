# Plan

Goal: a family cookbook we cook from and keep adding to. Done when every published page has been cooked and is clear enough to cook from, and the Test kitchen shrinks by about one blueprint a month. (Bruce, 2026-12-20)

## Path

The milestones, in order, with no dates set.

1. Fugu 1.0 on the site: Fugu's open work lands (`themes/fugu/PLAN.md`), and the site bumps to it and renders the same.
2. One blueprint a month cooked through and promoted out of the Test kitchen, starting with muesli (`docs/REVIEW.md` › Workflow ideas, approved).
3. Every draft carries a `working_on` line, so its banner says what's next (`make drafts`).

## Non-goals

- Theme work in this repo: templates, render hooks, JS and content tools are Fugu's, and fence specs are hugo-warped's, each changed in its own repo by its lane (`CLAUDE.md` › Sessions). This repo only bumps the submodules. (Bruce, 2026-12-20)
- Server-side features: no accounts, comments, database or app server; the site stays plain static files. (Bruce, 2026-12-20)
- Recipes we haven't cooked: no filling gaps with untested recipes; untested pages stay in the Test kitchen. (Bruce, 2026-12-20)
- Growing an audience: no SEO, newsletter, analytics or social work. (Bruce, 2026-12-20)

Open work only: things that can start now. Finished items are cut, not ticked; git history has them (`git log -- docs/PLAN.md`). Ideas and work waiting on a trigger go under Later, without checkboxes, and move up when they're ready to start. Theme work lives in `themes/fugu/PLAN.md` and goes to fugu-agent; after each Fugu change, bump the submodule and check the site renders the same. A single draft's work lives in its `working_on` line (`make drafts`). Questions waiting on Bruce live in `docs/REVIEW.md`.

## Site

- [ ] Check the new recipe page on a real phone and in Safari, and print one recipe on paper. Only headless Chrome has been tested (2026-12-23).
- [ ] Homepage: the Methods band leaves a gap under its card (`mockups/design-review.html` › Other notes).

The 2026-12-23 design review (`mockups/design-review.html`) meets 104 of the style guide's 110 rules; what's left of it in the theme is in `themes/fugu/PLAN.md` §11. The 2026-11-08 review's theme items and Fugu's default CSS (§5) have landed (Fugu `9db520a`), and so have scaled yields and ingredient group labels (`c82d16f`). Fugu's open work, toward `v1.0.0`, is in `themes/fugu/PLAN.md`.

## Later

Not started, and not committed to. Each moves up when its trigger happens or Bruce picks it.

Ideas:

- Passive time (chill, rest, rise, marinate) as its own frontmatter field beside prep and cook. Needs `FORMAT.md`, Fugu's meta row, and the index.
- Make-ahead and storage: an optional `## Make ahead` section in `FORMAT.md`, or a convention inside Notes.
- Recipes that list better, for grocery lists and nutrition (`docs/FORMAT.md` › How a recipe gets used): a rough amount on ingredient lines that have none (Focaccia's "a generous amount" of olive oil), and a variation's ingredient changes written as a short list, not prose (2026-12-23).
- A quicker poolish option in the pizza dough notes, once Bruce's short-ferment test has a result (December 2026 food log).
- "Previously" on Food Log months: the same month in earlier years.
- "Surprise me": a random recipe, from the recipe index.
- Saved batches: the site keeps each copied ingredient set as an instance of the recipe, to track how it changes and how each batch turned out. Builds on the copy button below; needs storage, which Fugu defers on purpose (reader-side change tracking, `SPEC.md` §10).
- PDF output of the cookbook, from the Hugo build or a separate tool (from README's old goals, 2026-11-08).

When a page needs it (fences are specced in hugo-warped, `themes/hugo-warped/fences/`):

- Granola bars formula, once a second recipe needs a nut icon.
- Food ratios tables, once that method leaves the test kitchen.
- Stack diagrams for sandwiches and Vegetarian lasagna, once a build page needs one.
- `timeline` and `tabs`: fugu-agent ports w42's hooks.

When Fugu lands it (`themes/fugu/PLAN.md`; bump and check each):

- Copy ingredients (asked 2026-12-06, sent to fugu-agent 2026-12-07): a copy button on every ingredient list that puts the whole set on the clipboard as shown, at the current scale and units. On a percentage table each line keeps its percentage. The use is pasting a cook's actual batch into notes. Proposed text, a Markdown list that reads cleanly in Obsidian:

  ```
  Country loaf · 2026-12-06 · scaled to 750 g AP flour
  - 750 g AP flour (100%)
  - 540 g water (72%)
  - 15 g salt (2%)
  ```

  Regular lists get the same button and format (without percentages, with the scale as "×1.5" or the servings), so the two kinds behave alike. Groups keep their labels as plain lines.
- The validator (a Fugu feature, after 1.0): run it over all recipes and file each discrepancy as a spec or content bug.
