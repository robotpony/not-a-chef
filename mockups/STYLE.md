# Bruce loves to cook: style standards

A style guide for "Bruce loves to cook", our family cookbook.

## Messaging

Name and tagline, standardized 2026-09-22 (replaces "Your dad is not a chef",
2026-09-18):

- **Name**: "Bruce loves to cook"
- **Tagline**: "our family cookbook" (replaces "an Alderson family cookbook", 2026-09-22)
- **Combined line** (site description, About page description, anywhere the two read as one sentence): "Bruce loves to cook, our family cookbook."
- **Footer blurb**: starts with the tagline, not the combined line, since the brand name sits directly above it: "Our family cookbook. Recipes, essays, and reference notes from a home kitchen."
- **Copyright line**: "Copyright © Bruce Alderson" (no year), matching `LICENSE`.
- **Origin line**: "Built in Canada 🇨🇦", beside the copyright line in the footer, as on every site of Bruce's.
- **Nav logo and footer brand name**: the full name, "Bruce loves to cook." (sentence case, trailing period). There is no short form; layouts adapt to the full name. Wherever the name is set as a wordmark (nav logo, mobile drawer, footer brand, homepage h1), "loves" is `--accent-strong` via `.brand-loves`; plain-text uses (titles, meta) stay uncoloured.
- **"Alderson"**: keep to a minimum. The copyright line is its only regular use.

Canonical copy lives in `content/about.md`; that page is the source of truth.
Everywhere else (site title, homepage hero, footer blurb, README) restates the
name and tagline above rather than inventing new phrasing.

### Voice

First person, the same voice as the essays. Modest about credentials ("I am
not a chef") and open about loving to cook. Reader-facing copy says what a
thing is for, never how the site is built: no references to indexes, tags,
templates, or docs/PLAN.md in anything a visitor reads. The one exception is
About, whose Notes say what the site is built with, on purpose (Bruce,
2026-12-23).

### Core message

Not a chef, but decades of restaurant work, food TV, and cookbooks turned into
a real love of cooking. These are the foods we eat, from 1950s kitchens to
today, with the ratios, timings, and fixes that make them work.

Three threads carry it, in this order:

1. **Love**: the name and the About page.
2. **Method**: the homepage lede, reference pages, and planning essays.
3. **Heritage**: the food memories band on the homepage and the essays.

The homepage hero lede is the method promise: "Recipes we actually cook, with
the ratios, timings, and fixes that make them work." No count: the search box
and "View all" already show it (Bruce, 2026-12-23).

## Color tokens

CSS custom properties, defined on `:root`. Every token has a dark-mode pair
(`@media (prefers-color-scheme: dark)` + a `[data-theme="dark"]` override for
a manual toggle).

**Softened 2026-11-01** (`mockups/soft-colour.html`, after notes on three
cookbook sites in `docs/PLAN.md`): the same five hues, pulled toward the
neutrals; ink a step lighter; page and cards a step lighter (in dark, a
step less dark). Chips that were filled (cuisine, principle, method, test
kitchen) are now coloured text with no fill, the accent left stat numbers,
and the test kitchen strip is two rules instead of a box. `--highlight` and
`--ink-faint` were then tuned for contrast: the cuisine yellow is 5.0:1 on
`--surface` (AA for its small caps), faint ink 3.8:1 light and 3.7:1 dark.
The diagram fills (§5–7) didn't change. Blowfish's ramp
(`assets/css/schemes/not-a-chef.css`) was regenerated from these values.

### Neutrals

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F8F8F3` | `#22231C` | page background |
| `--surface` | `#FDFDFA` | `#282920` | cards, panels, inputs |
| `--surface-2` | `#F0F0E8` | `#1D1E17` | hover fills, nested surfaces |
| `--leaf` | `#F0F0E8` | `#36372C` | the Notes sheet: `--surface-2` in light, lighter than the page in dark (2026-12-23) |
| `--ink` | `#2B2C25` | `#E2E4D8` | primary text |
| `--ink-muted` | `#6A6B61` | `#A2A493` | anything you read that isn't the main text: meta, ledes, counts, labels, captions, placeholders |
| `--ink-faint` | `#828377` | `#7F8073` | marks, not words: bullets, icons, leader lines, separators, a checkbox's edge |
| `--border` | `#E0E0D3` | `#33352A` | default dividers/borders |
| `--border-strong` | `#CDCEBD` | `#45473A` | interactive element borders (inputs, pills, buttons) |

Ink is the text's colour in both themes, prose, bold, quotes and list numbers
included; bold stands out by its weight (Bruce, 2026-12-23). `--ink-faint` is
too low in contrast to read (3.8:1), so words never take it (Bruce,
2026-12-23).

### 1 · Primary — orange→red (`--accent` / `--accent-strong`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--accent` | `#A8865A` | `#BF9D72` | interactive borders/hovers, the line under the current nav item, checked ingredient |
| `--accent-strong` | `#8A4F37` | `#D6A992` | text emphasis — ratios, links, quantities, formula numbers, "view all" |
| `--accent-soft` | `#F3ECE2` | `#2E2620` | fill for hovered/selected rows |
| `--focus` | `#A8865A` | `#BF9D72` | focus ring (same as `--accent`) |

Means "interactive, or teaches you something." Leads the hierarchy — this is
the one color allowed real prominence.

The method chip (2026-10-10, `mockups/methods-icon.html`) is `--accent-strong`
text (filled with `--accent-soft` until 2026-11-01): methods are the part of
the site that teaches, and every other hue is spoken for.

### 2 · Secondary — yellow (`--highlight`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--highlight` | `#7D6D3A` | `#C9BC8A` | cuisine chip text (no fill since 2026-11-01) |
| `--highlight-soft` | `#F2EFE1` | `#2B2820` | Tailwind's secondary ramp only; no component fill since 2026-11-01 |

Cuisine only. Never used for anything else, so it never competes with the
accent for attention. The chip links to its cuisine's term page
(`/cuisine/<name>/`), but hover stays yellow: an underline in `--highlight`,
never the accent.

### 3 · Utility, reserved — blue (`--flag`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--flag` | `#56708E` | `#93A9C0` | draft/unreviewed banners and badges; Win the fridge chip text |
| `--flag-soft` | `#E7EBEF` | `#20252C` | the test kitchen pot's lid |

Means "unreviewed," not "error." Blue reads as cool/pending against the
accent's warm/active — deliberately not red. Two roles since 2026-10-14:
the draft state, and the Win the fridge principle (§4: green went to
plant-based alone). Since 2026-11-01 both are blue text with no fill or
border, told apart by icon (the pot; the cycle arrows) and label; don't
reach for blue anywhere else. One exception, chosen by Bruce on 2026-11-04:
`--flag-soft` fills the percentage table's "Scale" row, which isn't a draft
or principle mark but needed to stand out from the warm table.

### 4 · Principle, reserved — green (`--principle`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--principle` | `#4A7D62` | `#8DBBA2` | plant-based and principle accents (chip hover underline is the text colour) |
| `--principle-strong` | `#3D6852` | `#9FC7B1` | chip text, "principle" kind label, callout label |
| `--principle-soft` | `#E4EEE8` | `#1F2C25` | unused since the chips lost their fill (2026-11-01) |

`warped-green` (`#68d6a1`, hue 151°) was previously reserved and untokenized,
with an open question about a vegetarian/vegan role. Claimed 2026-09-27
(`mockups/win-the-fridge.html`) for **principle** instead — the win-the-fridge
tag only, not a general mechanism. If a veg/vegan marker is wanted later it
has to compete for space inside this same 5-hue family; there's no 6th hue.
On 2026-10-14 (`mockups/site-phase.html`) a second principle joined it,
**plant-based** (plant-forward food, beside the plain vegan and vegetarian
tags), and green became plant-based's alone: green should mean something.
Win the fridge moved to the flag blue (§ Draft state shares it; the Testing
chip keeps its border, WTF has none), with the cycle arrows; plant-based
has the leaf.

### 5 · Sear, layer kit only (`--sear`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--sear` | `#8E5E3D` | `#5C3A26` | a seared top face in the exploded build diagrams (patties) |
| `--sear-fleck` | `#D9B48C` | `#24170F` | speckle and pits on a seared face |
| `--sear-char` | `#23241E` | `#121310` | grill marks, which stay dark in dark mode where `--ink` turns light |

Added 2026-10-11 (`mockups/patty-sear.html`): the kit's two fills gave a patty's top `--surface`, near-white in light mode, so it read raw. `--sear` is `--accent-strong`'s rust pulled toward brown and darkened, so it stays in the orange→red hue; it's a third fill for the diagram kit only, not a UI colour. Option D won: the sear fill with four times the speckle, the light-mode brown lightened to `#8E5E3D` so the ink outline and grill marks show against it.

### 6 · Food colours, layer kit only (`--kit-*`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--kit-green` | `#A3DABD` | `#25432F` | lettuce and pickle bodies (the leaf's underside, pickle edges) |
| `--kit-green-top` | `#CDEEDC` | `#1C2F23` | lettuce and pickle top faces |
| `--kit-green-ink` | `#CDEEDC` | `#5FA982` | shredded lettuce strands, a solid fill inside a 0.6 ink line; in light mode the same as `--kit-green-top`, so the shreds are no darker than the rest of the green |
| `--kit-red` | `#E9A994` | `#4A2A21` | tomato flesh and edge, the ketchup line inside its swirl |
| `--kit-red-top` | `#F4CDC1` | `#33201A` | tomato seed segments (watery, so paler) |
| `--kit-yellow` | `#E3CC6C` | `#45391A` | the mustard line inside its swirl, American cheese's edge |
| `--kit-yellow-top` | `#F1E5B4` | `#2F2918` | American cheese's top face |

Added 2026-10-14 (`mockups/spreads-and-colour.html`, "Fuller"): lettuce, pickles, tomato, ketchup, mustard, and American cheese (`cheese-american`, the slice drawing in yellow; mozzarella and cheddar stay `cheese`) take a soft colour; everything else in the kit (bun, onion, other cheese, mayo, patty, bacon) keeps `--accent-soft`/`--surface` and the sear. Like `--sear`, these are fills for the diagrams only, not UI colours, and they stay inside the five hues: green 151°, red 14°, yellow 54°. A truer lettuce green (about 95°) was mocked and turned down, since it breaks the rule below for a small gain. Each pair is a deeper value for bodies and sauce lines and a paler one for top faces, as the kit's two fills are; in dark mode both drop to dark tints, so nothing glows and the patty stays brown. The softer UI-level tints were too close to the bun's fill at card size. On 2026-10-14 the light-mode `--kit-green-ink` went from `#4E9873` to `#CDEEDC`: the deeper strands read as the darkest thing on the burger after the patty, darker than the pickles beside them.

### 7 · Drink colours, glass thumbnails only (`--kit-*`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--kit-liqueur` | `#E9D9BC` | `#4A3E2C` | cream liqueurs (Baileys) |
| `--kit-cream` | `#FBFBF6` | `#8A8672` | a cream float or foam; stays pale in dark mode so it reads as cream |
| `--kit-latte` | `#C49A72` | `#4B3524` | milky tea and coffee (chai) |
| `--kit-tea` | `#D7A45C` | `#4E3618` | iced and hot tea |
| `--kit-wine` | `#B4535A` | `#5A2428` | red wine, sangria |
| `--kit-ice` | `#E6EEF1` | `#2A3236` | ice cubes, drawn at 75% over the drink |

Coffee and cola use `--sear`, sparkling wine `--kit-yellow-top`, and fruit `--kit-red`/`--kit-yellow`.

Added 2026-10-27 (`mockups/drink-diagrams.html`, option C): each drink's card on `/drinks/` carries a small unlabelled glass, its shape the kind of drink (mug, wine glass, highball, rocks, bottle, pitcher) and its fill the drink, set from frontmatter (`docs/FORMAT.md`, "Drinks"). The same pick took option A, the `formula` fence, for ratios on drink pages; option B, a labelled section through the glass, was dropped. Like §5 and §6, these are diagram fills, not UI colours. Wine sits a little past the red hue toward rose; ice is a near-neutral cool grey, not `--flag`, which stays reserved.

### Where the palette comes from

All five hues share one saturation/lightness
formula (57%/62%) at different rotations — red 14°, orange 34°, yellow 54°,
green 151°, blue 210° — taken directly from warpedvisions.org's shipped CSS
(`warped.css`'s flourish-bar hues). This site reorders the hierarchy to lead
with orange→red instead of the blog's blue-led order; it does not invent new
hues. **Never introduce a hue outside this five-color family** (no teal, sage,
mustard, plum, ember, etc. — those were an earlier, discarded palette).

## Type system

Three faces. No face does more than one job.

| Role | Face | Weights | Notes |
|---|---|---|---|
| Headings & UI | **Libre Franklin** | 400–700 | nav, labels, stat labels, section headers, buttons |
| Body & lists | **Lora** | 400–600 (+ italics) | prose — recipe method text, essay copy, tables, and every line that describes: ledes, deks, card intros, captions (Bruce, 2026-12-23). Shared with warpedvisions.org. |
| Numbers you scan | **IBM Plex Mono** | 400–600 | ingredient amounts, the meta rail, ratios, oven temperatures, counts beside a label, and number columns in tables — `font-variant-numeric: tabular-nums`, always |

The mono face is load-bearing, not decorative: numbers align visually while
scanning an ingredient list mid-cook. Don't substitute another monospace
family (no Fira Code, Menlo, JetBrains Mono, etc.) — `IBM Plex Mono` is the
one already loaded and used everywhere else.

It's for numbers you scan, not every number (Bruce, 2026-12-23). A time or a
count inside a sentence ("cook 4–5 minutes") stays in Lora with its sentence.
In a table, a column whose cells are all amounts is mono; a column that mixes
amounts with words is Lora. The 404's terminal is the one place mono carries
prose.

Google Fonts import line (put this at the top of any new mockup's `<style>`):

```css
@import url('https://fonts.googleapis.com/css2?family=Libre+Franklin:ital,wght@0,400;0,500;0,600;0,700;1,500&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
```

### Line-height

Always set line-height as a **unitless multiplier** (`line-height: 1.5`), never a
fixed length (`28px`, `1.75rem`). A unitless value is inherited as a number
and recalculated against each descendant's own font-size; a fixed length is
inherited as-is regardless of size, so any small text that doesn't set its
own line-height ends up disproportionately loose (13px text at a 28px line
height reads nothing like 16px text at that same 28px — one is book-normal,
the other looks like double-spacing). This is exactly the bug that hit the
real site's footer: `body{ line-height:1.6 }` here in the mockups was never
carried into the Hugo build, so anything that fell back to Tailwind's fixed
`leading-7` (28px) — the footer's brand paragraph, its Browse/Index links —
read at a completely different rhythm than the rest of the page.

- **Base**: `1.5`, on `body`/`html` (16px root — 24px lines) — this is where
  everything not otherwise specified inherits from, **and** the value
  `.prose` (recipe/essay body copy, and by inheritance its list items)
  overrides Tailwind Typography's own `1.75` default down to, so body text,
  list items, and card text all read at the same rhythm. Tuned down from
  `1.6` on 2026-09-18 — see "Prose vertical rhythm" below.
- **Headings**: tighter, `1.05`–`1.3` depending on size — large display type
  needs less line-height, not the body ratio. In prose, `h2` is `1.2`, `h3` `1.25`
  and `h4` `1.3`; a heading that sets none gets `1.25`.
- **Small UI captions** (card notes, stat labels, footer copy): `1.5`–`1.6`.
- **List items**: should read like consecutive lines of the surrounding
  prose, not get extra rhythm of their own — don't let a list item's own
  margin plus its wrapped-paragraph's margin (a markdown "loose list" wraps
  each item's text in a `<p>`) stack on top of each other. If a component
  ever looks like it has "too much space" between short repeated lines
  (list items, nav links, footer columns), check for exactly this
  double-accounting before reaching for a layout fix.
- **Never eyeball one element in isolation** — check that its line-height
  ratio (line-height ÷ font-size) matches the role it's playing (body copy
  vs. heading vs. caption), not just that it "looks fine" at its own size.

### Type scale (Bruce, 2026-12-23)

Nine steps, for the whole site. They're variables in Fugu
(`--fugu-text-*`, at the top of `fugu.css`), and every size in Fugu's and this
site's CSS is one of them. A new element takes a step, not a size between two.

| Step | Variable | Used for |
|---|---|---|
| 2.9rem | `display` | the homepage's name |
| 2.1rem | `title` | page titles |
| 1.5rem | `section` | sections (h2): Ingredients, Method, Notes; a ratio's numbers |
| 1.25rem | `subsection` | sub-sections (h3), a homepage band's title |
| 1.05rem | `heading` | a heading inside a section (h4), a `###` in Notes, a variation's name, card titles, glossary terms, the title of a phone's box |
| 1rem | `body` | everything read as prose, ingredients too; the sidebar's text on a phone |
| .875rem | `small` | card intros, tables, deks, popovers, the nav, a note under an ingredient |
| .82rem | `side` | sidebar text, small controls, a table's number columns |
| .72rem | `label` | caps labels, counts, chips |

Headings are Franklin 700, apart from h3, which is 600. Body text and descriptions are 1.5; headings
are 1.1 to 1.3, tighter as they get larger.

**Off the scale**, and why:

- `em` sizes that follow the text they're in: inline code (.875em; .85em in a
  flow diagram) and the wiki link's arrow (.85em).
- The words inside a stack diagram, 13 and 12 units of the drawing's own, so
  they line up with its leader lines at any width.
- The homepage's name and the 404's heading slide between `title` and
  `display` with the window's width.

Paper uses the same steps.

### Prose vertical rhythm — decisions, 2026-09-18

A recipe page (`gyro-dogs`, then `pressure-cooker-japanese-curry`) was
measured directly in the browser (computed styles + actual rendered gaps,
not just reading the CSS) across two passes: an initial audit, then a
follow-up with a screenshot pinpointing two specific problems and a
concrete instruction (line-height to `1.5`, heading top-margin cut by at
least 50%). Both passes' findings, and what actually got changed:

**Fixed — horizontal misalignment.** The annotated screenshot showed the
recipe title sitting left of the nav wordmark, not under it. Measured
cause: `.site-nav-inner` (and every other section — `.hero`,
`.home-section`, `.site-footer-inner`) carries its own 20px side padding
on top of `<main>`'s 1100px column; the single-page template
(`#single_header` + its content) never got the matching padding, so its
content sat flush against `<main>`'s bare edge — 20px left of where every
other section's content actually starts. This had already been flagged as
"a known, minor gap" in a comment (now removed) when `<main>`'s own
centering was fixed; it turned out not to be minor. Fixed by giving
`#single_header` and its sibling content `section` the same 20px padding
(`assets/css/custom.css`, the `#single_header, #single_header + section`
rule). Verified: nav wordmark and article `h1` both now measure `left: 90`.

**Fixed — the first heading on every page carried an unwanted top
margin.** Tailwind Typography's `.prose` ships a rule zeroing margin on
`.prose`'s own first/last child, so the block right after an opening
heading doesn't carry redundant space. It never fired here: `.prose` is on
the outer flex `<section>`, three wrapper divs above the actual heading,
so the rule's selector never matched — the opening `## Mechanic` heading
rendered with its full `margin-top: 48px` intact. Fixed by re-targeting
the same rule at `.article-content`, which actually is the heading's
direct parent (`.article-content > :first-child` / `:last-child`).
Verified: the first heading's `margin-top` now computes to `0px`; the gap
from the tags row to it is governed by the header's own spacing, not the
heading's.

**Fixed — heading top:bottom margin ratio set to `1.5:1`.** Confirmed by
measurement that the original gap was real, not a misreading: `h2`'s
`margin-top: 2em` is relative to its *own* 24px font-size (48px rendered,
3em of the 16px base); `h3`'s `1.6em` of its own 20px renders as 32px.
Tailwind's default is tuned for long-form prose where headings are rare;
this format's multi-component recipes (`## ComponentName` per component,
see `docs/FORMAT.md`) put an `h2` or `h3` every few lines, so a gap that reads
as normal in an essay repeats constantly here. First pass cut top-margins
a flat 50% (`h2` and `h3` both landed at a 1:1 top:bottom ratio); a live
check of the rendered result called for slightly more space above than
below, specifically **1.5× the heading's own (untouched) bottom margin**,
not a flat cut — `h2`: `2em → 1.5em` (bottom stays `1em`, so 36px:24px),
`h3`: `1.6em → 0.9em` (bottom stays `0.6em`, so 18px:12px), `h4`:
`0.75em`, unchanged — it already landed on `1.5:1` in the first pass by
coincidence. `assets/css/custom.css`'s `.prose h2/h3/h4` rules. Verified
in-browser: `marginTop / marginBottom` computes to exactly `1.5` for both
`h2` and `h3`.

**Fixed — body, list, and card line-height tuned to `1.5`.**
`body { line-height }` (the base every card and non-prose element
inherits) moved from `1.6` to `1.5`. `.prose` (recipe/essay body copy —
`<li>` has no line-height of its own, so this tightens list items too,
without a separate rule) moved from Tailwind Typography's default `1.75`
to `1.5`. Headings keep their own per-level values, on purpose — a
different rhythm than body text (see "Line-height" above; `h3`/`h4` still
carry Tailwind's own `1.6`/`1.5` there, unrelated to this; fixed
2026-09-27, below). Verified: both `<p>` and `<li>` compute `line-height: 24px`
(`1.5 × 16px`) in the built page.

**Confirmed not a bug — paragraph-to-paragraph and list-item *margins*
were never stacking.** Measured `P → P` gap: 20px (`1.25em` of the 16px
base), exactly `max(20, 20)`, not `20 + 20`. Measured `li → li` gap: 4px,
exactly `max(4, 4)` — the existing `.prose li { margin: 0.25em }` override
was already working as intended. The perceived list-item looseness was
line-height (previous section), not margin.

Measured, `pressure-cooker-japanese-curry` / `gyro-dogs`, desktop viewport,
before → after (after = final `1.5:1` pass, not the intermediate flat-50%
cut):

| Transition | Before | After |
|---|---|---|
| tags row → first `h2` (`.article-content`'s real first child, `margin-top: 0` regardless of the ratio above) | 48px | 24px |
| `p → h2` (non-first), `margin-top`:`margin-bottom` ratio | 48px:24px (2:1) | 36px:24px (1.5:1) |
| `h3` `margin-top`:`margin-bottom` ratio | 32px:12px (2.67:1) | 18px:12px (1.5:1) |
| `li` line-height | 28px | 24px |
| `p` line-height | 28px | 24px |
| nav wordmark vs. article `h1`, left edge | 90px vs. 70px | 90px vs. 90px |

Not touched in that pass: `h3`/`h4` line-height (then still Tailwind's
own `1.6`/`1.5`, not the site's `1.5` body value — same number for `h4` by
coincidence, not by design); whether list-heavy recipe/essay/reference
*listing* pages (not single pages) have the same 20px gutter gap
`#single_header` just got fixed for.

**Fixed — heading bottom-margins cut 25%, widening the top:bottom ratio to
`2:1`.** The `1.5:1` pass above only ever addressed the gap *above* a
heading; the principle behind it — a heading should read as bound to the
content it introduces, not floating between two sections — argues for
shrinking the gap *below* it too, not just growing the gap above. Cut each
level's own (previously untouched) Tailwind bottom-margin by 25%: `h2`
`1em → 0.75em`, `h3` `0.6em → 0.45em`, `h4` `0.5em → 0.375em`. Top margins
are unchanged, so the top:bottom ratio moves from `1.5:1` to `2:1` at every
level (`h2`: 36px:18px, `h3`: 18px:9px, `h4`: 12px:6px). Applies to all
single-page prose (`.prose h2/h3/h4` in `assets/css/custom.css`) — recipes,
essays, and reference alike, since none of them have a section-scoping hook
yet to diverge from each other.

**Fixed — horizontal rules, 2026-09-25.** Tailwind Typography gives `hr`
`3em` above and below, and the next heading's own top margin stacked on
that. Now `1em` each side, the element after the rule has its top margin
zeroed, and the rule is at 60% opacity (`.prose hr` in
`assets/css/custom.css`).

**Fixed — heading bottom-margins cut again, 2026-09-27.** Seen at real
scale on an essay page (`win-the-fridge`), the 2:1 top:bottom ratio from
2026-09-18 still read as too much air under a heading before its body
text. This pass only touches the *bottom* side again (nothing was reported
above a heading): another third off each level's 2026-09-18 bottom margin
— `h2` `0.75em → 0.5em`, `h3` `0.45em → 0.3em`, `h4` `0.375em → 0.25em` —
moving top:bottom from 2:1 to 3:1. Paired with an explicit line-height cut
(`h2` `1.2`, `h3` `1.25`, `h4` `1.3`, within the "Headings: tighter,
1.05–1.3" target from the Line-height section above, and the piece of that
target this file had flagged as "not yet true for every heading level"):
Tailwind Typography's own heading line-height (`h2` `1.333`, `h3`/`h4`
`~1.5`–`1.6`) left whitespace under the glyphs before the margin even
started, so the two together read as a bigger gap than the margin value
alone suggested. `.prose h2/h3/h4` in `assets/css/custom.css`. Verified:
`win-the-fridge`'s first `h2` now measures `marginBottom: 12px` (was 18px)
with the same 0px gap-below-equals-margin relationship confirmed
throughout this document's earlier passes.

**Fixed — tags row spacing, 2026-09-27.** The recipe/essay/reference
header's taxonomies row (cuisine chip, principle chip, tags —
`article-meta/basic.html`) put a `mt-[0.5rem] me-2` on every child to
space both columns and wrapped rows. Two problems: that top margin landed
on the row's first line too (there's almost always only one), adding dead
space between the title and the tags that had nothing to do with
row-wrapping (measured gap: 12.6px, of which only ~4.6px was the title's
own spacing); and per-child margins are more fragile than a single `gap`
for guaranteeing every space in the row reads as the same size. Replaced
with one `gap: 8px` on the row itself (`.tags-row` in
`assets/css/custom.css`, matching the recipe card's own `.rcard-top { gap:
4px }` pattern) — same 8px spacing between chips/tags as before, but never
before the first or after the last. Verified: title-to-tags gap now 4.6px;
every chip-to-chip and chip-to-tag gap measures exactly 8px.

**Fixed — sidebar Mechanic/To serve heading-to-body gap, 2026-09-27.** The
recipe sidebar's compact Mechanic section (`.recipe-sidebar-section
.mechanic`, see Components below) measured a 16.4px gap under its "MECHANIC"
label versus 6px under "To serve"'s, even though both headings share the
same `.recipe-sidebar-section h2` rule (`margin-bottom: 6px`). Cause:
Markdown wraps Mechanic's body as `<div class="mechanic"><p>...</p></div>`,
so the `.recipe-sidebar-section > p` margin-reset next to it never matched
(it targets a direct-child `p`, not `> div > p`) — the inner paragraph fell
back to Tailwind Typography's own margin. "To serve" has no such wrapper
div, so it was already correct. Zeroed the inner paragraph's margin
directly (`.recipe-sidebar-section .mechanic p` in `assets/css/custom.css`).
Verified: both sections now measure a 6px heading-to-body gap.

## Components

Defined and demonstrated at real scale in `style.html` §3 (and originally in
`archived/style-guide.html` §4, exercised in `archived/recipe-spec-sheet.html`).
Reuse these — don't invent new visual devices for things this list already
covers. This is the **curated, ratified** subset — see `COMPONENTS.md` (and
its full mock, `components.html`) for the complete inventory, including
everything discarded or superseded getting to this list.

- **Ingredient check** — custom flat checkbox (no native chrome, no emoji), 19px target
- **Ingredient sub-head** (`.subhead`) — groups a long ingredient list into named sections (e.g. "Based on 1 kg ground meat")
- **Ingredient sub-note** (`.ing.sub`) — a non-checkable tip nested under an ingredient, indented, no checkbox
- **Mechanic callout** — `--accent`-left-bordered box, for the ratio/technique explanation. Built 2026-11-07 (`mockups/recipe-mechanic.html` B): the recipe's Mechanic opens the article above Ingredients as `.mechanic-callout` (Fugu `98be8c9` wraps it when `recipeSidebar` leaves out "mechanic"), its formula inside the box. It was a compact italic box in the sidebar, which ran Chai's sidebar 265px past the article. The rest of the sidebar (To serve, Notes, Variations) is set quieter, `--ink-muted` at .82rem, and on phones search moves to the end of the sidebar's box. **Superseded 2026-12-23** by the Mechanic line, below, and Notes left the sidebar
- **Mechanic line** (Bruce, 2026-12-23, `mockups/mechanic-notes.html` M2; `.mechanic-callout` in Fugu) — replaces the callout. Two `--border-strong` hairlines, the sidebar's caps label in `--accent-strong`, the author's first paragraph at body size (1rem/1.5; the label, rules and `--ink` carry the emphasis), and the formula as a small row of icons and amounts. "Why it works" opens the rest of the text below it. The small row is the only diagram on screen, open or closed; the diagram's caption goes with the opened text, in quiet italics (Lora .82rem, `--ink-muted`), and under the row when there's no text to open. Paper gets the full diagram and no small row (Bruce, 2026-12-23). The author marks the line with a blank line after it; a Mechanic of one paragraph has nothing to open
- **Fold** (`.fold`, 2026-12-23) — a quiet control that opens the rest in place: Franklin 600 at .82rem/1.5 in `--accent-strong`, a chevron that turns, 44px tall (12px of it above and below the words). Used by the Mechanic line and the Variations panel, always after text that says what's inside. A link to the notes ("4 notes ↓", under the facts and beside the phone's box) used the same look: tried and dropped, because it distracted and would rarely be used (Bruce, 2026-12-23)
- **A control never moves because you used it** (Bruce, 2026-12-23: "moving links are bad") — opening or closing anything leaves what you pressed exactly where it was on the screen, with its label the same width. What opens, opens below it. Fugu's `folds.js` holds the control's place for every fold: "Why it works", "How to make it", the phone's boxes, "On this page", the drawer's groups and the Food Log's years. A new control that toggles something is held to this, at phone and desktop, part-way down a page and at its end
- **Fold motion** (Bruce, 2026-12-23) — one rule for every fold: its height and a fade over `--fugu-fold-time` (180 ms, ease-out; four fifths of that to close). Only a reader's own click moves; a link or a search that opens a fold opens it at once, and so does everything under reduced motion and in a browser that can't animate it
- **Procedure — prose** — plain paragraphs; **the default** treatment, used for most recipes
- **Numbered procedure step** — mono numeral in a small accent-soft square; the exception, reserved for genuinely order-dependent steps
- **Notes sheet** (`.recipe-notes`; Bruce, 2026-12-23, `mockups/notes-variations.html` NV3) — a recipe's Notes, after the method: `--leaf` with the page's grain, the type of the Method above it (h2, 1rem/1.5 Lora), 12px and a hairline between notes, edge to edge on a phone, an outline on paper. Each note's bold lead phrase is the Method's (Lora 600) in `--accent-strong`; a `###` heading is Franklin 700 at 1.05rem, the h4 step, in the same colour (5.6:1 on the light sheet, 5.7:1 on the dark). Bold later in a note stays ink
- **Notes list** (`.notes-list`) — em-dash bullets (via `::before`), not a native list marker. Since 2026-12-23, only Notes on reading pages and Equipment use it
- **Notes sub-section** (`.notes-sub`) — a labeled sub-block nested one level inside Notes, for a note that needs its own heading
- **Variations panel** (`.recipe-variations`, a `.variation` for each; Bruce, 2026-12-23, `mockups/notes-variations.html` V4) — in the recipe sidebar, and in the reading sidebar on methods and builds (Notes on reading pages stay plain): `--accent-soft` with the page's grain, text at the sidebar's .82rem/1.5, names in `--accent-strong` Franklin 700 at 1.05rem, 4px above their text, 12px and a hairline of `--accent` at 38% between variations. On a phone the box's text, To serve and Equipment included, is body size (1rem). Over 35 words, a variation folds to its first sentence. It's the one tinted thing in the sidebar, because variations are a choice made before cooking
- **Table** (Bruce, 2026-12-23) — Lora at .875rem/1.5, `--border` rules, Franklin 700 heads, 20px from the text around it and 36px to a heading after it. A column of amounts is mono at .82rem. On a phone, an ingredient table's note sits under the ingredient's name in quiet italics, and its Notes column goes; any other table too wide for the screen scrolls, with a 48px fade at an edge only while there's more past it. The fade goes while a link inside has keyboard focus
- **Wikilink** (`.wikilink`) — internal cross-reference: body-colour, body-weight text (`--accent-strong` on hover, 2026-09-25), trailing →. Underline (shared with extlink, 2026-09-25, after warpedvisions.org): solid 2px, `--accent` mixed to 35%, full `--accent` on hover
- **External link** (`.extlink`) — outside reference: ink text, same underline as wikilink, no trailing marker (the ↗ was dropped 2026-11-07: the link text, usually "Wikipedia", already says it's off-site; if they ever need telling apart, vary the underline, not an icon). Wikilinks keep their →
- **Cuisine chip** — `--highlight` text in small caps, no fill (filled `--highlight-soft` until 2026-11-01; underlined on hover), one per recipe (on cards, a cuisine whose `content/cuisine/<name>/_index.md` sets `short` shows that instead, full name in the title: American is "USA", 2026-10-07), always yellow regardless of which cuisine — deliberately never color-coded by cuisine (see Decisions below). Links to `/cuisine/<name>/` (as of 2026-09-24); shown on recipe cards and at the start of the tag row on recipe pages. On cards the title link stretches over the whole card (`.rcard-link::after`) and the chip sits above it, since the card can't be one `<a>` with a link inside
- **Tag** — neutral outline (`--border-strong`), never colored
- **Principle chip** (`.principle-chip`, 2026-09-27, `mockups/win-the-fridge.html`) — same shape as the cuisine chip, `--principle-strong` text with no fill (filled `--principle-soft` until 2026-11-01), sentence case not uppercase. One per principle tag (a tag whose `_index.md` sets `principle: true`): win-the-fridge, and plant-based (decided 2026-10-14, `mockups/site-phase.html`), each with its own icon (cycle arrows; the leaf). Links to the tag's page. Leads the tag row after cuisine, before plain tags (`partials/principle-chip.html`, used by `recipe-card.html` and `article-meta/basic.html`). Abbreviates to "WTF" on the recipe card (`title` attr carries the full name) so it fits the card's existing 2-slot top row without a layout change; spells out "Win the fridge" everywhere else. Plant-based is the leaf alone on cards (option C: no label, full name in `title` and `aria-label`), so it takes no word-width and both principles fit beside the cuisine; on pages it spells out "Plant-based". Principles are told apart by colour (2026-10-14, replacing a short-lived outline): green means plant-based; Win the fridge takes the test kitchen's blue (`--flag` text; the bordered Testing chip lost its border on 2026-11-01, so the icons tell them apart), on its chip and its tag page's "principle" label and essay link. The icon-only card chip gets a zero-width text line and no gap, so it's as tall as its neighbours and the leaf sits centred
- **Method chip** (`.method-chip`, decided and built 2026-10-10, `mockups/methods-icon.html`, Fugu `partials/method/chip.html`) — same shape as the principle chip, `--accent-strong` text with no fill (filled until 2026-11-01), sentence case, label "Method". Icon: the fan-out (one node branching to three, "one method, many dishes"), `assets/icons/methods/fan-out.svg`, drawn like the test kitchen pot (48-unit grid, round strokes, `currentColor`) and shown at 12px in the chip. Marks pages in `content/methods/` (`docs/METHODS.md`): on a method's card, and at the start of its page's tags row; links to the methods list. One of the three concept chips with principle and test kitchen, sharing `partials/concept/` (icon and popover). Rejected: layers (the generic design-tool icon, and reads as burgers), set square, balance, whisk (too general); a neutral outline colour (too close to plain tags)
- **Glossary link** (`.glossary-link`, with a Popover, 2026-09-27, `mockups/win-the-fridge.html`) — a second inline-reference style alongside the wikilink, for terms rather than pages: dotted underline (vs. wikilink's solid one), no trailing arrow, hover/focus reveals a short definition and a link through. Emitted by the same render hook (`render-link.html`) a `[[Term]]` already goes through: a title match against a reference essay (`content/reference/essays/`) gets this treatment instead of the plain wikilink one (reference essays are the "gets its own page" tier of the glossary); no page match falls back to a heading match in `content/reference/glossary.md` (the "doesn't get its own page" tier) before giving up as a `.broken-link`. Popovers fire on every mention, not just the first
- **Definition callout** (`.definition-callout`) — **retired 2026-10-12**: no page used it once the principle and methods pages moved to the reading layout, so Fugu's `concept/callout.html` and the site CSS were removed. Kept here for the record: a `--principle`-left-bordered box, the win-the-fridge tag page's opener; same shape as the Mechanic callout but green and holding the tag's own `_index.md` body content instead of a ratio. Shared by every concept kind (2026-10-10, `mockups/methods-pages.html`): the kind sets the border and label colour (green principle, blue test kitchen, accent method and blueprint) and the label carries the kind's icon. **Not used on pages that open with a definition** (2026-10-11): the methods list and principle tag pages put the definition as their intro in plain text, on the reading layout with a sidebar (`mockups/methods-list-sidebar.html`, `mockups/principle-page-sidebar.html`). The rule: concept pages that open with a definition get the sidebar; plain tag, cuisine, and recipe listings stay full width. A principle page: "Win the fridge *principle*" header, the `_index.md` body as the intro with "Read the full essay →" in `--principle-strong` under it, then its recipes as cards three across (card minimum 200px, as on related recipes); sidebar: search, a counts rail (Recipes, Essays, and "On cards" showing the principle chip), and further reading with the full essay first. The per-page site search box under the heading goes
- **Blueprint chip** (`.blueprint-chip`, decided 2026-10-10, `mockups/methods-pages.html`; built, Fugu `partials/blueprint/chip.html`) — accent outline (`--accent` at 55%, `--accent-strong` text), not filled, so it ranks below the method and cuisine chips and reads as "belongs to". In the page header's tags row only, never on cards, and only on pages in a blueprint's folder: "Burgers" on the blueprint, "Burgers · Burger patties" on a part (its title), "Burgers · Build" on a build page; the part name or "Build" in muted, lighter text. Recipes and stories don't get it, since they carry no blueprint fields (the mock also put it on those)
- **Methods and blueprint pages** (decided 2026-10-10, `mockups/methods-pages.html`; built 2026-10-11, and builds moved off the list 2026-10-12) — the methods list is `/methods/`, the methods section's own page (2026-10-11; it was the `/tags/method/` term page until then). It uses the recipe/reading layout, a body column plus the 20.6rem sidebar, so nothing runs past the body column (2026-10-11, `mockups/methods-list-sidebar.html`: sidebar, lede, rail). The sidebar has search, a counts rail in the date-rows style (methods, blueprints, builds, parts written), "On this page" (each blueprint nested under Blueprints), and further reading (moved out of the body; shown only when something non-method carries the tag); under 1024px it drops below the page, as on recipes. The definition is the page's intro as plain body text (Lora 1rem/1.5, 65ch, the recipe body's size; it was 1.08rem until 2026-10-11, which read larger than recipes), not a callout: next to a sidebar the box was one box too many. Then a block per blueprint, its parts as a compact numbered list in two columns at body width (numbered down, then across; one column on phones), and its builds as names at the foot of the block (see Builds leave the list, below). Until 2026-10-12 the builds sat under the block as tiles in a rail (`mockups/methods-list-builds.html` option A), then as the blueprint page's cards; both are superseded. The blueprint block doesn't react to hover, since it isn't a link; its written part rows do (`--accent-soft` fill, `--accent-strong` text, a `→` sliding in), unwritten ones say "to come". Then standalone techniques and ratios as cards. **Builds leave the list** (decided and built 2026-10-12, `mockups/methods-list-and-blueprint.html`, Fugu `e6dee79`): the list is the map and the blueprint page the shelf, so the build cards appear only on the blueprint page. On the list, each blueprint block ends with its builds as one line of name pills (`.opt-pill`, era in mono, drafts dashed) under a hairline and a faint "Builds" label, in place of the tiles and rail above; and the blueprint page uses the list's compact parts block (two columns, whole-row links, without the block's head) in place of the long rows with descriptions and option pills, which stay on each part's page. The parts box opens with a lead line in `.bp-desc` (Fugu `e8a76b1`, `params.fugu.methods.partsLead`, default "Each part is its own method. A build picks one option from each.", or the body of the blueprint's `parts/_index.md` when it has one), so the rule over the first row sits under text, as on the list; `""` turns it off. The blueprint page's build cards are two across at desktop widths (1024px and up, 2026-10-12), since three made them narrow. **Built blueprint page** (2026-10-11, `/methods/burgers/`): the same reading layout as the methods list, since it too opens with a definition: title alone, the definition as the plain intro with "All methods →" under it, then Lineage (below 1024px only; see Lineage in the sidebar), Parts, Builds; the sidebar has search, Parts and Builds counts, "On this page", and further reading out of the body. Full width ran the parts rows about 1900px wide. **Lineage in the sidebar** (decided 2026-10-11, `mockups/blueprint-lineage-sidebar.html` "Vertical: to scale"): at desktop widths the lineage leaves the body for the sidebar, after the counts, as a vertical timeline: a spine with the oldest at the top, each build's dot placed by its era at 3px a year, decades in mono on the left, the build's name (Franklin .86rem 600) and era (mono, faint) on the right as one link row; a name pushed down by a crowded neighbour (22px apart at least) gets a 1px leader to its dot. Below 1024px the sidebar drops below the page, so the body keeps its lineage there (the horizontal track, a list under 640px), and "On this page" drops Lineage. Its part rows react like the methods list's (2026-10-11), and since 2026-10-12 they are the list's rows. The mock's original plan, kept for the parts it still has to build: a blueprint page (`/blueprint/<slug>/`): "Burgers *blueprint*" header, definition callout, then builds first (cards with profile and compact exploded diagram, then a table comparing picks part by part, its build columns at equal widths), then all parts in order (unwritten ones faint, "Not written yet"; options as pills, since dropped for the compact block; each with a right-hand column of the recipes that set `part` to it, Franklin rows with the time in mono, or "No recipes for this part yet." in faint italic; 2026-10-11, `mockups/blueprint-page-parts.html` option B; dropped with the `part` field when blueprints became folders, and the comparison table is set aside, `docs/METHODS.md`), then recipes grouped by build, then stories. A build's free-text profile is an italic Lora line with a 2px `--accent` left rule, the same on its card, its page, and the comparison table. A method in a blueprint ends with part navigation (back to the blueprint, next part in order) instead of date-ordered previous/next. Alternatives kept on each choice in the mock's §7
- **Reference list** (`.ref-list` / `.ref-row`) — **retired 2026-10-12**, with Fugu's `concept/further.html`: further reading now sits in the reading sidebar as a `.browse-list` with the kind on the right. It was label + link rows for the win-the-fridge tag page's "Reference & further reading" section (anything on the tag that isn't a recipe)
- **Filter pill** — pill-shaped (14px radius), neutral outline, `--accent-soft` fill when active — the tag links under the homepage's search; listing pages have none, distinct from the chip's "fact about the recipe"
- **Popover** (`.pop-host` / `.pop`, 2026-10-07) — one component for every hover/focus popover: glossary terms in prose and principle chips on pages. **Not on cards** (decided 2026-10-11): moving the mouse across a grid of cards popped them up and pulled the eye off the page. This is a book built as a website, so a card's chips are plain links to the page that explains them (principle → its tag page, method → the methods list, test kitchen → its explainer), and the only popups left are ones the reader asks for: the ingredient scaler (a click), and the formula strip's native `title` tooltips on cards (kept 2026-10-11: small, delayed by the browser, and less intrusive than a popover). The look is the shared one from the Scaling callout entry (`--surface`, `--border-strong`, 8px radius, soft shadow, 7px pointer). Inside: `.pop-head` (Franklin caps, `.72rem`), `.pop-text` (Lora `.875rem`, `--ink-muted`), optional `.pop-note` (italic), and `.pop-link` on its own line (Franklin `.72rem`, underlined in the kind's accent, arrow added in CSS). Kind classes set the accent: `.pop-glossary`/`.pop-principle` `--accent-strong` with an `--ink` heading, `.pop-dev` `--flag` for both. Behaviour, the same everywhere: opens on hover or focus at once; closes 0.25s after both leave; an invisible bridge over the 8px gap (only while open, above a card's stretched link) keeps it open on the way to the link; the pointer sits under the trigger's centre (Fugu `assets/js/popover.js` sets `--pop-x`); it opens down (`.pop-up`, prose terms, opens up) and flips (`.pop-flip`) when the window has no room on that side; Escape closes it. On cards (`.pop-card`) it spans the card's top row, which lets it out of its clip (a `clip-path` that waits the same 0.25s). Replaces the separate glossary, principle-chip, and test kitchen popovers, which had no pointer on cards, lost hover in the gap, and closed instantly
- **Palette stripe** (2026-11-02, `mockups/palette-stripe.html` option F, after warpedvisions.org's flourish bars and Space Command's stripe) — decoration only, the one place colour carries no role. The drink glasses' light fills (§7) as one hard-stop gradient: tea as the long field, then wine, tomato, cheese, and lettuce mirrored at each end, lettuce outermost, from its own `--stripe-*` values. A 6px band fixed to the top of the window (`.site-nav::before`, 24px blocks; 5px with 16px blocks at 520px and under; hidden in print); the nav pads its top by the band's height. Dark mode mixes the light fills 20% toward the page (the kit's dark tints vanished against the dark header). No footer band: the footer's own border and fill already set it apart. The nav bar's own padding is 14px above (8px plus 6px for the band) and 8px below (was 14px each side, 2026-11-02). On the homepage the nav hides its logo, mark and name, and the hero h1 leads with the mark (`.hero-mark`, .92em) before "Bruce loves to cook."; the name stays as the nav link's accessible name (`.site-nav.is-home .site-logo-name`, visually hidden)
- **Glossary page** (2026-11-07, from the visual pass) — entries in one 62ch column, definitions at 1rem like body text; on desktop (1024px and up) the A to Z letters move to a sticky rail on the right, six across, beside the entries; on phones they stay a row above the list.
- **Prose column edge** (2026-11-07) — Related and prev/next stop at the text's width (40.4rem, the 65ch of 16px Lora), so a page's main column has one right edge.
- **Draft state** — `--flag` blue, never red; shared since 2026-10-14 with the Win the fridge chip, which has no border. Built 2026-10-07 as the **Test kitchen** (`mockups/in-development.html`; Fugu `partials/development/`; words in `params.toml` `[fugu.development]`): a strip under the title and tags, the last thing in the page header (moved there 2026-10-07: above the title it cut the breadcrumb off from its title), as wide as the body column, 65ch of 16px Lora, not the header's wider 65ch of 18px Franklin, with 20px above and below at every width (below `lg` the Recipe notes toggle drops its own top margin after a strip, 2026-10-07) (`.dev-strip`: two `--flag` hairlines at 45%, above and below, no fill or side border since 2026-11-01; the pot-and-steam mark, bold label, stock sentence, "How the test kitchen works →" link, and the page's `working_on` note in italic Lora under a dotted `--flag` line), and on cards a labelled chip leading the top row (`.dev-chip`, takes a slot; the pot and "Testing", the config's `short`, since "Test kitchen" at 97px pushed `+N` off a 230px card, 2026-10-07) which links to the Test kitchen explainer (it opened the shared Popover until 2026-10-11; see Popover). The old header `.draft-badge` is gone. The strip and the chip link to the Test kitchen essay (`page`), which lists every draft as cards after its text.
- **Recipe card** (`.rcard`), v2 as of 2026-09-23 (`recipe-card-v2.html`): one-line taxonomy row (two slots, cuisine takes one when present and a principle chip takes another when present, a tag repeating the cuisine is skipped, then `+N`; never wraps; every chip in the row, test kitchen, cuisine, principle, tags and `+N`, is one box: `.72rem` Franklin, line-height 1.5, `3px 7px` padding (no side padding on the text chips since 2026-11-01, with an 8px gap), a 1px border (transparent on the text chips), centred in the row, so labels share a baseline (2026-10-07; the `.62rem` this entry used to give was overridden by the chips' own rules and never rendered)), title, intro (the recipe's first paragraph before any `##`, or frontmatter `summary`/`description`; Lora `.875rem`, clamped to 3 lines), and a compact stat line pinned to the card bottom (Prep/Cook/Serves inline; muted Franklin labels, values bold IBM Plex Mono in `--ink` (`--accent-strong` until 2026-11-01); times shortened to `15m`/`2-3h` and parentheticals dropped on the card only, full value in the title attribute). The Mechanic/Variations flags row was removed. Same card on the homepage "Recently added" row, the recipes list page (`themes/fugu/layouts/recipes/list.html`), and single-term pages like `/cuisine/x/` and `/tags/x/` (`themes/fugu/layouts/_default/term.html`). The essays list (`themes/fugu/layouts/essays/list.html`, 2026-09-24) uses the same card: the top row is the essay's format from its folder ("food memories") and the stat line is reading time ("Read 3m"). The reference list (`themes/fugu/layouts/reference/list.html`, 2026-09-24) does the same: the "reference" tag every guide carries is skipped, and the stat line is reading time. The Food Log list (`themes/fugu/layouts/the-food-log/list.html`) does the same, one card per month: title from the filename ("September 2026"), Days/Read in the stat line, and the same intro fallback as every other card (frontmatter `summary`, else the file's first paragraph before its first heading) in the middle — not the month's day headings, which read like a table of contents rather than a summary (changed 2026-09-29, `mockups/food-log-homepage.html`; a month with no written paragraph yet just gets a shorter card, same as a recipe without one). `/food-log-summary` writes that paragraph. As of 2026-09-29 the homepage's "Food memories" and "Technique & reflections" bands also use this card (previously `.comp-card`; see that entry below). On 2026-10-11 those two rows became one Essays band of lists (see Homepage bands); Recently added and the Food Log still use this card. **Even cards** (2026-11-07, `mockups/even-cards.html`): a card's formula row sits just above its stats rule (`margin-top: auto`), so formulas in a row share a line and spare height falls between the intro and the formula; a card with no times still ends on a rule (`.rcard::after`). Build cards set every stack on the rule (`margin: auto auto 0`, was centred), so bottom buns line up across a row
- **Listing page header** (`.ltitle` / `.listing-count`) — title + a count line ("83 recipes · showing 18"), distinct from the hero used for page openers. Single pages set their h1 the same (2.1rem, 700, `--ink`, 2026-11-03), and every prose heading is `--ink`, in light and dark
- **Phone "On this page" box** (2026-11-03, `.toc-inside`, label in `i18n/en.yaml`) — drawn as the recipe page's "Recipe details" box: `--surface-2`, Franklin 700, a chevron that turns when open
- **Card rows** (2026-11-03, `.rcard-top`, `.rcard-stats`) — one line high and wrapped: a chip or stat that doesn't fit drops whole instead of clipping
- **Section caveat** (`.section-caveat`, formerly `.nav-caveat`) — a one-line honesty note for admitting a section is thin; not limited to nav panels, use it above any under-built section
- **Nav item with mega-menu** — caret only on items with a real dropdown (Recipes, Reference); other sections stay plain links until they have enough content to categorize. Six items as of 2026-10-11 (`mockups/methods-top-level.html`), seven since Drinks joined on 2026-10-27: Recipes · Drinks · Methods · Essays · Food Log · Reference · About. The nav says "Food Log" (the page keeps "The Food Log"), and between the 680px drawer breakpoint and 820px the links tighten (6px side padding, 14px gap) so they fit
- **Current section** (Bruce, 2026-12-23) — the nav item, menu row or drawer row for where you are is `--ink` with a straight 2px `--accent` line under it, square at both ends and clear of the corners of the item's box. A page inside a section marks its section; cuisines and tags count as Recipes. `aria-current` is `page` on the page's own link and `true` on its section
- **Homepage bands** (2026-10-11, `mockups/methods-top-level.html` option C): 01 Recently added (cards), 02 Methods, 03 Essays, 04 From the food log (cards). Methods follows recipes, matching the core message's order. The Methods band is the newest blueprint (only one since 2026-10-27, so the band stays about as tall as the essay lists) as the methods page's block (`.bp`) with its parts run inline (`.parts-inline`: mono `--accent` number, Franklin name; unwritten parts faint) and its builds as pills, beside "Techniques and ratios", the methods in no blueprint, as rows. The Essays band is two lists side by side, Food memories and Technique & reflections, four each: a row (`.home-row-link`) is a Franklin title, the reading time in mono `--accent-strong` on the right, and a one-line Lora intro. Both bands stack to one column at 820px. Together they come out at about the old four card rows' height **Bar shelf** (2026-11-07, `mockups/homepage-drinks.html` C): Recently added ends with a one-line shelf under a hairline, "From the bar" (faint Franklin caps) then every drink, newest first, as its card's glass (34×44) over its name (Franklin .74rem), 92px a drink, with "All N drinks →" on the right; it scrolls sideways on phones, fading at the right edge. When the ninth drink stopped fitting (2026-11-13), the label and link moved to a line above the glasses, which take the full width and wrap if they run out. Chosen over a band of drink cards (all eight drinks for 140px against the band's 389) and over mixing drinks into the four recent cards (one would show).
- **Browse list row** (`.mega-col a` / `.browse-list a`) — label + right-aligned mono count, used for all taxonomy browsing (by course, by cuisine, reference guides — see Decisions below)
- **Search box** — real `<input>`, lives inline in the homepage hero, not a header icon button
- **Theme toggle** (`.theme-toggle`) — a labelled button, 3px corners, that switches between light and dark (Blowfish's appearance switcher; the system setting until it's first used); lives in the **site footer**, matching `footer.showAppearanceSwitcher` in Hugo config
- **Site footer** (`.site-footer`) — brand blurb, link columns (Browse / Index), theme toggle, meta line
- **Stat rail** (`.stat-rail`) — the one component for "numbers at a glance." On the site it's adapted as the recipe sidebar's meta rail (`.recipe-meta`: serves, prep, cook, total, date), stacked label/value rows since times are prose-length, and the reading sidebar's Date rows share that style; removed from the homepage hero 2026-09-22, where the "tonight" tag pills now sit beside search
- **Reading sidebar** (`.reading-sidebar`), as of 2026-09-24 (`reading-sidebar.html`): the right column on essay, reference, Food Log, and About pages (`themes/fugu/layouts/partials/reading-sidebar.html`). Search on top on every page, then a Date/Updated rail in the recipe meta rail's style (`partials/sidebar/date-rows.html`, shared with the recipe sidebar; added 2026-09-25). Below that, only modules for the page you're on: a relocated `## Notes` section (above "On this page" since 2026-09-25; the other relocated sections sit below it), "On this page" (desktop only; sections with a subsection-count toggle that opens a hairline rail of subsections, collapsed on pages with more than 12 headings, variant C in the mockup, 2026-09-25; top-level entries a step larger and bolder, .875rem/600, 2026-09-27 — at the original weight they read too close to the subsection links below), recipes the page links to, sibling essays, Food Log days and months, or the About page's numbers and optional `start_here` list. "Cook tonight" tag pills with an "All N recipes →" link used to close every page; removed 2026-09-25 to match the recipe sidebar. It has no section-wide lists (essay formats and the full reference list were cut for length), is pinned as the page scrolls, like the recipe sidebar, and has an 18.6rem content column. The top lines up with the body, not the title, and on mobile it sits below the article, open **Months by year** (2026-11-07, `mockups/food-log-sidebar.html` C, Fugu `dd8a661`/`8e129d6`): the Months list is grouped under year labels (`.rs-year`, Franklin .72rem, muted), newest first; plain months drop their year ("October") while seasons keep it ("Fall 2024"); a month shows its day count only when it has days. Every year but the newest and the page's own folds to one row (`details.rs-year-fold`, "2024 · 4 months +"). On October 2026 the list went from 39 rows to 16.
- **Photos** (`.sidebar-photos`, `.photo-strip`, `.photo-marker`, `.photo-viewer`), as of 2026-09-28 (`sidebar-images.html`): markdown images leave the body and become a Photos module in the recipe and reading sidebars, right under the meta/Date rows. One photo shows full width at 4:3 with its alt text as a caption; 2 or 4 sit in two columns; other counts in three columns of square crops, with the sixth tile showing `+N` past six. Below 1024px the module is replaced by a strip of 64px thumbnails under the title (112×84 for a single photo), since the sidebar is below the article or collapsed there. A "Photo N" marker button stays where each image was written. Any of them opens the viewer: a native `<dialog>` on a dark backdrop in both themes, the whole photo uncropped, the alt text (or markdown title) as caption, "From <heading>" (h2 · h3 for nested headings) with a jump back to the marker, an `N / M` counter, prev/next, arrow keys, swipe, Esc. Built by `themes/fugu/layouts/_default/_markup/render-image.html` (thumbnail at 480px wide, display copy capped at 1600px; `static/images` is mounted into assets for this) and `initPhotos` in `themes/fugu/assets/js/automagic-sidebar.js`. A run of three or more photos with no words between them (About's) is a grid in the page instead, three across and two on a phone, with no "Photo N" buttons; each opens the viewer, and those photos aren't repeated in the sidebar or the strip (Bruce, 2026-12-23). Without JS and in print, images stay inline
- **Scaling callout** (`.ing-config-panel`, 2026-10-07, `mockups/scale-callout.html`): the gear beside a recipe's first Ingredients heading opens a 256px callout with a `^` pointer whose tip sits under the gear's centre. Scale: a Franklin label with the mono `--accent-strong` value beside it (`1.5×`), a restyled range (accent-filled track to an 18px ringed thumb), mono step labels 1–5 (current step in `--accent-strong`), and an italic Lora yield line ("Serves 4–6 · 9 patties") when servings or portions can scale. A rule, then Units as a segmented control: one row, 5px corners (a setting, not a filter), active segment `--accent-soft`. Escape closes it. **On a percentage table** (2026-11-04, `mockups/percent-scaling.html` §3b; `docs/FORMAT.md`) there is no gear: its slider gave way to an amount, and Units had almost nothing left to change. Instead the table gets a row between its headings and body (`.ing-pct-row`; 2026-11-04, live with Bruce, moved from above the headings), set apart by `--flag-soft` and an `--ink-faint` line above and below, each part in its own column so it reads with the table: "Scale: ground pork shoulder" in italics (Bruce, 2026-12-23; it read "I have" until 2026-11-04, then "Scale based on …") over the names, the mono multiplier over the % once the amount changes, a mono `--accent-strong` amount field with its digits on the amounts' left edge, then the Units segments as g, kg, lb or ml, L, cup and an icon-only revert. Under 680px, or with no Notes column, the units and revert join the amount cell. Hidden in print. **Popovers share this look**: `--surface`, `--border-strong`, 8px radius, soft shadow, and a 7px pointer on the side facing what opened it; the glossary popover has it too, except at card width, where it spans the card and drops the pointer
- **Exploded build diagram** (decided 2026-10-10, `mockups/exploded-builds.html`; built in Fugu `e513c2f`, 2026-10-11; settled 2026-10-17): a build (docs/METHODS.md) drawn as an exploded view, top to bottom: each layer drawn as the thing from a three-quarter angle (perspective ellipses at 0.34 height-to-width), pulled apart vertically, with a dotted `--ink-faint` leader line from each layer to its label (Franklin, 600) and role (Lora italic, `--ink-muted`) **on the right**. Drawn in the formula icons' style: one `--ink` line, `--accent-soft` on bodies and sides, `--surface` on top faces (food colours on five layers since 2026-10-14, §6), detail as strokes only (patty slashes, bacon stripes, crinkle-cut pickles, a mustard zigzag, tomato chambers, a crust rim and open crumb on cut bread); theme tokens, so dark mode follows. Labelled, layers sit 10 units apart (with a minimum step so labels never crowd: 31 under a label with a role, 18 without), and each leader's dot sits 10 units past the layer's `data-edge`, its real reach to the right, so it never touches the drawing (Fugu `0ba662b`, 2026-10-12; it was 16 and 4). Compact on build cards (about 150px wide, no labels, tighter gaps). Square layers (lasagne, sandwiches) use slabs; repeated layers get a `× n` bracket on the left. Layers come from their own kit in Fugu (`assets/icons/layers/`, beside `formula/`), stacked by a ```` ```stack ```` block (Fugu's render hook; spec: `themes/hugo-warped/fences/stack.md`). No assembled view. Rejected: flat layer bars (need a colour code, wrong proportions) and a full-colour version (sat apart from the formula icons; theme tokens turned patties pink in dark mode). Round 4 (2026-10-11, in the same mock, built) refines them from Bruce's references, keeping the two fills: texture as strokes and stipple (seed ovals over the bun dome, stippled cut faces and patty sides, a craggy patty edge, veined ruffled lettuce, tomato chambers with seeds, loose onion rings, crinkle-cut pickle chips with ridges and a seed ring, bacon as three rippled strips laid across the patty's ellipse, a cheese slice draped at the corners (its top face plain since 2026-10-14: sliced cheese isn't textured), patties griddled by default, with a speckled sear and no marks; `patty-thin-grilled` and `patty-thick-grilled` add grill marks as narrow, ragged char lines (solid ink) that run out to the edge, bow a little with the domed top, and sit over the same sear, evenly spaced from real size: about 0.6 cm wide with 2.4 cm between them, after Bruce's engraving reference). Ketchup and mustard are layered swirls sized by share (ketchup 2/3 underneath and as wide as the patty, so every bite gets some; mustard 1/3 on top in the bun's fill; the label carries the exact ratio); mayo and burger sauce are spreads with knife marks, so the two kinds never look alike. Shredded lettuce (`lettuce-shredded`, 2026-10-12, redrawn 2026-10-14 from `mockups/shredded-lettuce.html` option G) is its own layer, about 110 thin, square-cut, curling ribbons packed into a low, lumpy pile with no pad or outline, so the strands alone make the shape, with a few loops over the top and strays at the base, for builds that say shredded (the drive-in deluxe, Big Boy); `lettuce` stays the single ruffled leaf (the pub burger), and `lettuce-chunks` (2026-10-12) is torn or chopped iceberg, the same pad and mound with fewer, wider pieces in torn outlines, so a leaf isn't drawn where there isn't one (the Whopper). Ketchup alone (`ketchup`, 2026-10-12) is the ketchup-and-mustard layer's large swirl without the mustard, for builds that skip mustard (the Whopper), since mustard is uncommon on burgers in some regions. Spreads (2026-10-14, `mockups/spreads-and-colour.html`, from a photo of mayo on toast) carry the knife's path: four long S-shaped swoops, each ending in a tapered solid-ink lip where the knife lifted, with a faint echo line under it. A spread usually goes straight onto the bun, so it can be drawn there: `bun-base + mayo` lays it on the base's cut face, and `bun-top + mayo` opens the top bun toward the viewer, its cut face at the same angle as the base's, with the spread out to the crust (its lobes reach the crust in places, crumb showing between) and seeds only on the strip of dome above the face. The same pair exists for burger sauce. This saves a layer per spread and shows where it goes. The plain `bun-top` is drawn the same way, opened with bare stippled crumb (2026-10-14, `mockups/top-bun-open.html`), so every build's top bun has one shape whether or not anything is spread on it. Lettuce, pickles, tomato, ketchup, and mustard take the food colours (§6): tomato flesh the deeper red with paler seed segments, shredded lettuce as solid green strands inside a thinner ink line (a green outline read as hollow tubes in dark mode). Torn iceberg (`lettuce-chunks`) lost its pad on 2026-10-14: a flat disc under torn leaves made no sense. Chicken sandwiches (2026-10-27) added three: `patty-chicken`, a breaded, fried cutlet (an irregular oval, broad at one end and tapering, with a scalloped outline, crumb bumps and pits on a seared top), for a pounded breast or a breaded ground patty; `slaw`, the shredded-lettuce pile with about one strand in six a round carrot shred (an ink-edged line in `--kit-red`); and `marinara`, a spoonful (no knife marks) of tomato sauce in the kit's reds with soft tomato chunks, apart from burger sauce and from ragù, which reads as meat. `patty-chicken-breast` (2026-10-27) is a cornmeal-fried whole breast, pounded out like a schnitzel: wider and flatter than `patty-chicken`, a lobed outline with one end narrower and ragged where it was pounded thinnest, the side thinning toward it, and a darker, grittier crust (ink grit over the sear fleck); `patty-chicken` stays the breaded ground patty. Casseroles (2026-11-07, approved, mock §6b) added twelve on the lasagne layers' square footprint: solid layers are slabs (`mash`, thick with fork ridges and browned peaks; `rice`, a slab strewn with long grains; `tortilla`, thin with a rippled front edge and toasted spots; `curry`, in `--kit-yellow` with soft chunks and oil pools; `gravy`, thin and glossy in `--sear`), and loose layers are the pieces themselves packed across the footprint with no slab under them, after Bruce's review (`stuffing`, toasted cubes; `meat-chunks`, seared lumps with a grain line; `mince`, fine `--sear` crumbles; `veg-mixed`, green peas with carrot and corn dice; `veg-roasted`, charred wedges, some green; `beans`, kidney shapes with a pale eye; `salsa`, tomato pieces in `--kit-red` with onion bits). `mockups/export-layers.mjs` writes the kit's SVGs from the mock
- **Formula diagram** (`.formula`, 2026-10-06, `mockups/formula-diagrams.html`): a recipe's ratio drawn as one row of icons joined by `+`, `:` or `→`, with a Franklin label, a mono `--accent-strong` quantity, and an optional italic list of swaps (one per line) under each icon; an optional `=` result slot in `--ink-muted`. Operators are `--accent` and each one wraps together with the slot it introduces. The row, its bar and caption are centred in their column, and the card strip is centred in its card (2026-10-07). Ratios lead with the number in large mono, with an optional proportion bar. Icons: `assets/icons/formula/*.svg` (19 from 2026-10-06; 15 more approved 2026-10-17 in `mockups/formula-icons-2.html`: lemon, vinegar, soy, honey, jar, pickle, mustard, lentils, oats, fruit, sugar, pepper, herb, strainer, oven; mirin shares vinegar and MSG shares salt, each with its own label; then buttermilk, chicken, and cornmeal on 2026-10-26, and on 2026-10-27 bottle, mug, wine, and ice for drinks and pounder, knife, bun, and breast from `mockups/formula-icons-3.html`), a 48-unit grid with 2-unit round strokes in `currentColor`, one `--accent-soft` fill on the object's body and `--surface` on lids, inlined so dark mode follows the tokens; icons are simple, not hand-wobbly. Labels are one word everywhere. Full size (48px icons, 96px slots) in the body column, compact (34px, 50px slots, five fit) in `.recipe-sidebar-section`. Written as a ```` ```formula ```` block (`docs/FORMAT.md`; spec: `themes/hugo-warped/fences/formula.md`), drawn by `themes/fugu/layouts/_default/_markup/render-codeblock-formula.html` + `partials/formula-slot.html`. On cards, a 24px strip (`.rcard-formula`, `partials/formula-strip.html`, built 2026-10-07) shows icons and operators only, plus a ratio's numbers; the intro clamps to 2 lines on those cards so heights match, and each slot's label, quantity and swaps are in a native title tooltip. Spacing (2026-10-07): spaced as a figure, like a table, not a paragraph: 28px (`1.75rem`) from the text around it, and 48px (`3rem`) to a heading after it, since its light, ragged bottom edge reads closer than a paragraph's would
- **Flow diagram** (`.flow`, 2026-10-26): a short sequence drawn as boxed steps joined by arrows, from a ```` ```flow ```` block (spec: `themes/hugo-warped/fences/flow.md`; hook from Fugu, ported from w42). Set in the formula diagram's type: Franklin `.82rem` 600 labels in `--surface` boxes with a `--border-strong` 1px border and 5px corners, italic Lora `.72rem` notes in `--ink-muted` under each label, `--accent` mono arrows, and a Lora caption in `--ink-muted`. Parallel rows (`row:` lines) share one grid so step n lines up across rows, with a mono `--ink-muted` row label at the left. The figure is a size container: under 560px of its own width (a phone, the recipe sidebar) each row becomes a list down the page, labels in one column with ↓ between them and each note beside its label. Spaced like the formula diagram: `1.75rem` around it, `3rem` to a heading after it. No page uses one yet (Cornmeal fried chicken's was removed with its oven variation); the mock's rows are layout examples. CSS is in `fugu.css`.
- **Format/component gallery card** (`.comp-card`) — style-guide's own documentation device. Briefly reused for real content (the homepage's food memories and "Technique & reflections" bands); both moved onto `.rcard` on 2026-09-29 once its type scale (title/note font sizes, padding) turned out to have drifted from `.rcard`'s — rather than keep reconciling two card components for the same "teaser" job, `.comp-card` went back to being gallery-only. Padding and font sizes were brought in line with `.rcard` anyway (`14px 16px 12px`, `1.02rem` label, `.84rem` note, clamped to 3 lines) so the two still read as one family wherever `.comp-card` does appear

### Decisions (2026-09-17, resolving `COMPONENTS.md`'s open list)

- **Recipe card**: the canonical `.rcard` wins over the alternate tabbed/dated card. The alternate colored its left edge per cuisine, which contradicts the cuisine chip's own rule (always the same yellow, never color-coded by cuisine) — keeping one card design also keeps that rule intact.
- **Cuisine browsing**: `.browse-list` (label + mono count) is the only taxonomy-browse pattern. The competing `.cuisine-chip` (dot + count) reused the per-recipe chip's class name for an unrelated component — retired, and the name `.cuisine-chip` now means only the per-recipe filled chip.
- **Archive stats**: the plain `.stat-rail` wins over the rotated-card-stack ledger. It already does the job in two different contexts (recipe header, homepage hero) without a bespoke visual device — the ledger would have been a one-off.
- **Search & theme toggle placement**: homepage's answer wins — real search input in the hero, labelled theme toggle in the footer. Both the header icon-button pair and the toolbar-only placement are retired.
- **Page-level "this is thin" note**: the inline caveat wins over a full-width banner — smaller, scoped to the section it's actually about, doesn't interrupt every page load. Renamed `.section-caveat` since it's used beyond nav (e.g. above a single-entry Food Log section).
- **Essay/reference teasers**: the card grid (`.rcard`, as of 2026-09-29 — see that entry above) and `.browse-list` (reference guides) both win over their label/description-row alternates — one less layout to maintain, and both were already real, working components before the alternates existed.
- **Wordmark**: plain text, no per-letter color accent.
- **Footer shape**: homepage's `.site-footer` (brand blurb + link columns + theme toggle) wins over the earlier simpler footer — it's the only one built Hugo-config-aware (`footer.showAppearanceSwitcher`).

## Favicon

Settled 2026-09-24 (fourth pass; the pixel-grid pans and fried eggs in
`icons.html` were the first, a cast-iron pan on an `--accent-soft` tile the
second, an enamel pan on a `--surface-2` burner tile the third). Source and
variants: `favicon-heart-pan.html`, variant 08 ("Enamel, no tile, filled").
Cast iron looked good large but turned into a dark blob at 16px; the burner
tile that replaced it worked on both light and dark tabs but cost the mark
margin. Dropping the tile and scaling the pan + heart into the freed space
reads bolder at 16px than either — the cream floor and red rim carry enough
contrast on their own, no tile needed.

A heart in a top-down enamelled skillet, no background. The handle points to
the top-left at 45°. It has to stay diagonal-but-thin and paired with a round
pan floor; a thick diagonal handle heading bottom-right reads as a
magnifying glass (search icon) at 16px.

| Part | Value | Note |
|---|---|---|
| Pan rim | `#D58167` | the palette's red at the shared 57%/62% formula (`hsl(14 57% 62%)`); rim 2 units, thick enough to hold at 16px |
| Pan floor | `#FBFBF6` | `--surface` as it was before 2026-11-01 |
| Heart, handle | `#7C361D` | `--accent-strong` as it was before 2026-11-01; handle 4.5 units |

No background tile: the mark fills the full 32×32 canvas, pan radius 13
centred at (17.5, 17.5), handle cap out to roughly 1.5 units of the
top-left corner. `favicon.svg` is transparent everywhere it's used as a tab
icon or nav mark, so it sits directly on whatever chrome or page background
is behind it — verified against both light and dark browser tab strips.

The values are the palette from before it was softened on 2026-11-01. The
icon keeps them; they aren't tokens any more.

The same `favicon.svg` is the logo mark: 26px, 8px gap, in front of the
wordmark in the nav and the mobile drawer head (`.site-logo-icon`). The
homepage's h1 carries the mark too, and the nav's logo steps aside there. The
footer's name is text only.

`apple-touch-icon.png` and the two `android-chrome-*.png` files are the one
exception: home-screen icon slots expect an opaque square, so those three
are rendered on a `#EAEBDF` (`--surface-2` before 2026-11-01) square background (no `rx` —
iOS/Android mask their own corners) instead of transparent. `favicon.ico`
and the 16/32 PNGs stay transparent, matching `favicon.svg`.

Files, all in `static/`: `favicon.svg` (source of truth, transparent),
`favicon.ico` (16/32/48, transparent), `favicon-16x16.png`,
`favicon-32x32.png` (transparent), `apple-touch-icon.png` (180),
`android-chrome-192x192.png`, `android-chrome-512x512.png` (opaque
`--surface-2` background), `site.webmanifest`. Wired in by
`layouts/partials/favicons.html`, which Blowfish's `head.html` picks up in
place of its defaults. To change the icon, edit `favicon.svg` and re-render
the PNGs and ICO from it. Render with headless Chrome
(`--headless --screenshot`, `--default-background-color=00000000` for the
transparent sizes) at each target pixel size directly rather than
downscaling one large render — ImageMagick's own SVG renderer draws the
stroked handle as a hairline, and downscaling loses the per-size hinting a
direct render gets at 16px.

## Spacing & radius

Not a formal 4/8px scale yet — this is descriptive of what's accumulated
across mockup rounds, not a system to copy blindly (see
`archived/style-guide.html` §6, open question). Roughly:

- **Radius**: 2px (diagram bars, small marks) · 3px (tags, chips, inline code) · 4–5px (checkboxes, buttons, fields) · 6px (cards, the Notes sheet, panels) · 8px (popovers, the mega-menu) · 14px (filter pills) · round (dots, the slider's thumb)
- **Gaps**: 6–10px (chip rows, stat pairs) · 16–22px (card padding, grid gaps) · 24px (around a phone's box) · 26–32px (column gaps, section spacing) · 36px (before a section's heading, after a table too)
- **Page bottom**: 40px from the last thing on any page to the footer, at every width. Set once on `<main>` (`padding-bottom`), not by whichever block comes last; blocks that end a page carry no bottom space of their own (2026-10-07, `mockups/page-bottom-spacing.html`)
- **Breakpoints**: 680px is the main one (nav → drawer, grids → 1 column); 820px tightens the nav and stacks the homepage bands, 1024px brings in the recipe and reading sidebars, and a few components have their own (640px lineage list, 560px flow diagram)

## Where this lives

- `style.html` — full visual mock of this document, at real scale (read this first, always)
- `COMPONENTS.md` / `components.html` — the full component inventory (markdown spec + full visual mock), including everything not yet promoted into this document
- `archived/` — the mockup rounds this was distilled from (`style-guide.html`, `recipe-spec-sheet.html`, `homepage.html`, `landing-page-alt.html`) — reference only, not the working copies
