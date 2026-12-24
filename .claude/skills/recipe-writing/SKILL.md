---
name: recipe-writing
description: "Rules for drafting and editing recipe files in the Obsidian vault. Instructional voice (not storytelling), Canadian English, metric units with imperial conversions. Load when writing, editing, or reviewing recipes, or when invoked via /recipe-writing."
---

# Recipe Writing Rules

Rules for drafting and editing recipe files in the Obsidian vault. Shares language foundations with the `blog-writing` skill but optimized for instruction and brevity.

## Core Principle

A recipe is instruction, not storytelling. Write for the cook at the stove, not the reader at a desk. Every sentence should help someone cook better or understand a technique.

Backstory, anecdotes, and "this dish is like..." belong in the food log or an essay — not the recipe file.

## Structure

1. **Frontmatter** — required fields per vault schema
2. **Mechanic** (optional) — one paragraph on the ratio, technique, or principle that drives the dish
3. **Ingredients then Method** — grouped by component when the recipe has multiple parts (dal + tadka, dough + filling, etc.)
4. **To serve** — one line; what it goes with
5. **Variations** (optional) — only for meaningfully different branches in method or outcome
6. **Notes** (optional) — edge cases, substitutions, storage when non-obvious

Skip any section that has nothing useful to say.

## The Mechanic Section

Use it when:
- A ratio drives the outcome (lentils:water, butter:flour)
- A technique is non-obvious and changes the result (folding vs. mixing, dry-brining)
- A key substitution has real consequences

Skip it when the recipe is just "combine and cook."

Two parts, with a blank line between them. The page always shows the first and folds the rest behind "Why it works":

1. **The short line**: one sentence, about 25 words at most, that states the principle and makes sense by itself. Bold the key ratio if it has one.
2. **The rest**: one paragraph on the reason, the consequence and any exceptions, then the `formula` block if there is one.

A Mechanic that's one short sentence needs no second part.

## Ingredients

- Format: `quantity, ingredient, prep note` — all on one line
- Be specific: "2 tbsp ghee" not "a knob of butter"
- Prep notes in plain English: "sliced thin," "rinsed until water runs clear"
- Group by component with a subheading when the recipe has 2+ distinct parts

## Method

- Imperative, present tense: "Add the lentils" not "You should add the lentils"
- One action per sentence
- Sensory cues first, time second: "until golden, about 3 minutes" not "cook 3 minutes"
- No passive voice: "Add the garlic" not "the garlic should be added"
- Include what to look for: colour, smell, texture, sound
- Open each step with a bold lead phrase naming it, so the cook can find their place mid-cook: "**Brown the beef.** Heat the oil until it shimmers…". Apply it to new and edited recipes; older ones get it when they're next touched

## Variations

Include only when the variation is different in method or outcome, not just a swapped ingredient.

- Name the difference upfront: "thicker result," "adds smokiness"
- One `### Name` heading and one short paragraph per variation
- Open with what's different: over 35 words, the page folds a variation to its first sentence
- Link the source if adapted from elsewhere

## Notes

- One remark per bullet, each opening with a bold lead phrase of one to four words naming its subject: "- **Storage.** Keeps 3 days in the fridge". The page colours it, so a cook can scan for the note they need
- A pointer to another page opens with "**See also.**"
- Under a `###` heading, the heading is the subject, and its bullets need no lead phrase
- Long notes are welcome; they follow the method at full size

## Formatting

- **Bold** only for ratios and key techniques in the Mechanic section, and for the lead phrase of each method step and note; nowhere else
- Em-dashes: avoid. Use commas, semicolons, or separate sentences instead
- Lists for ingredients; prose for method
- No sub-headers within a single component's method unless the component has 4+ distinct phases

## Language

### Spelling (Canadian English hybrid)
- British: colour, favour, behaviour, flavour, grey
- American: -ize endings (realize, organize), center, liter

### Units
Metric with optional imperial in parentheses: "250 ml (1 cup)," "180°C (350°F)"

### Quantities
- Spices measured in tsp/tbsp, not "a pinch" unless the amount is truly unmeasurable
- "A pinch" is acceptable for finishing salt, pepper, hing, and similar
- Temperature, weight, and volume are always specific

## Anti-Patterns

- No backstory or emotional framing in the recipe file ("A bowl of this is like a warm hug")
- No meta-commentary: don't introduce sections or summarize what you just did
- No hedge stacking: "you might want to consider possibly trying..."
- No vague verbs: "cook until done" → specify what done looks like
- No redundant signposting: "Taste and adjust" is enough; don't write "Taste and adjust seasoning to your preference"
- No corporate food writing: "elevate," "beautiful," "stunning," "perfectly balanced"
