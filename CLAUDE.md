# CLAUDE.md

A family cookbook: a Hugo site, the Fugu theme over Blowfish, at https://bruce-loves-to-cook.ca. This repo is the source of truth and is also the Obsidian vault, so content is written and edited here directly. Sections in `content/`: `recipes`, `drinks`, `essays`, `methods`, `reference`, `the-food-log`.

## Where things are documented

| What | Where |
|---|---|
| Recipe and page format | Fugu's `themes/fugu/docs/recipe-format.md` and `frontmatter.md`, then `docs/FORMAT.md` (this site's house style, essay types and voice, language) |
| Methods and blueprints | `docs/METHODS.md` |
| How the pieces fit | `docs/ARCHITECTURE.md` |
| Templates, render hooks, Test kitchen, commands | `docs/DESIGN.md` |
| Visual design | `mockups/STYLE.md` (ratified), `mockups/COMPONENTS.md` (every component tried) |
| Fence and glossary specs | `themes/hugo-warped/` (pinned submodule) |
| Work to do, questions for Bruce | `docs/PLAN.md`, `docs/REVIEW.md` |
| What the site needs to build and deploy, and why | `docs/LIBRARIES.md` |
| Tools | each tool's `--help` (`tools/publish.sh help`) |

## Who owns what

- Templates, render hooks, JS, icons, archetypes and the content tools are Fugu's (`themes/fugu/`, a submodule). Theme changes go to the fugu lane (› Sessions); this repo bumps the submodule.
- Fence and glossary spec changes go to the hugo-warped lane (› Sessions).
- This repo owns the Not a Chef look and branding: `assets/css/custom.css`, the homepage, header, footer, favicons and fonts.

## Before you start

- Questions about the collection (gaps, overlap, metadata): read `public/recipes/index.json` first. `hugo --quiet` refreshes it.
- Visual or layout work: read `mockups/STYLE.md` (or `style.html`) first, and check `COMPONENTS.md` before building a component. Update both when a decision lands.
- Writing or editing a recipe: load the `recipe-writing` skill (`.claude/skills/recipe-writing/`, kept in this repo so every machine has it). Essays: `docs/FORMAT.md` §Essays.
- Wiki links (`[[Title]]`) resolve by frontmatter title, not filename.

## Commands

In `.claude/commands/`: `/recipe-new`, `/lint`, `/preview`, `/publish`, `/image-add`, `/food-log-summary`, `/glossary-link`, `/glossary-new`, `/glossary-candidates`. `make drafts` lists the Test kitchen (`draft: true` pages, published with a banner).

## Sessions

From 2026-12-20 (Bruce), the **not-a-chef commander** session runs the work: it keeps the docs and starts a background agent (the Agent tool) for each task, one per lane below. Bruce talks to the commander, which briefs each agent, reviews what comes back and reports. The pattern is the `commander:lead` skill (from the commander plugin); this section is its form here, and wins where they differ.

How agents run:

- **Checkout: shared, on `main`.** Obsidian and `/preview` see every agent's work as it lands. Agents commit only the files they name (› Source control). A build or lint failure in files you don't own is another agent's work in progress: report it, don't fix it.
- **Working state lives in the project's files**: goal, Path and open work in `docs/PLAN.md`, questions for Bruce in `docs/REVIEW.md`, a draft's next step in its `working_on` line. Decisions stay where they already live: the look in `mockups/STYLE.md`, house style in `docs/FORMAT.md`, the content model in `docs/ARCHITECTURE.md` and `docs/METHODS.md`, templates and tools in `docs/DESIGN.md`. Memory holds only how to work with Bruce.
- **Blocked on a decision**, an agent stops on a design, scope, voice or reader-visible choice and reports it as a numbered question with a recommendation; it takes a default only on a mechanical choice that's easy to undo, and names it in its report.
- **They commit and push** their own finished work, then report to the commander, which reads the commit, checks it and tells Bruce. Pushing doesn't deploy.
- **Bruce's yes to the commander covers publishing**: the site lane runs `/publish` with no second ask. A publish request is the sign-off on everything committed, Test kitchen pages included.
- **Anything that takes the screen** only when Bruce asks. Opening a ready mock or preview in Chrome counts as asked.
- **About three at once**, unless Bruce asks for more. A lane's running agent takes that lane's follow-ups (SendMessage) rather than a fresh one starting.
- **Models are the commander's call**: Opus for Fugu and hugo-warped code and specs; Sonnet for content and site work; Haiku for mechanical sweeps (link and glossary checks).

The lanes, each with the files it owns:

- **commander** (product manager, this session): `README.md`, this file, `docs/PLAN.md`, `docs/REVIEW.md`, `docs/FORMAT.md`, `docs/ARCHITECTURE.md`, `docs/METHODS.md`, and `.claude/`. When idle, it proposes the next items for Bruce to pick; it doesn't start them. It never edits templates, CSS or tools.
- **content**: `content/` (recipes, drinks, essays, methods, reference, the food log, the glossary), `static/images/`, and the `recipe-writing` skill's rules in practice. Loads that skill before touching a recipe.
- **site**: the Not a Chef look and plumbing: `assets/`, `layouts/`, `config/`, `i18n/`, the favicons in `static/`, `data/`, `tools/`, `Makefile`, `mockups/` (with `STYLE.md` and `COMPONENTS.md`), `docs/DESIGN.md`, `docs/LIBRARIES.md`, submodule bumps and every deploy. Bumps Fugu with `git -C themes/fugu checkout main` once main is at the reported hash, never by checking out a hash.
- **fugu** (a subagent the commander starts, replacing the separate fugu-agent session): the Fugu theme, in `themes/fugu/`, its own repo. It follows `themes/fugu/CLAUDE.md`, commits and pushes there, and reports its commit hash so the site lane can bump. Fugu's open work is in `themes/fugu/PLAN.md`.
- **hugo-warped** (a subagent the commander starts): the shared fence spec and Hugo module, working in `~/projects/sites/hugo-warped` (not the submodule copy here) under that repo's `CLAUDE.md`. The spec is shared with w42 and Scorekeep, so a change that alters what they parse stops for Bruce's call before it's made.
- **Tracking lines need no relay.** Any agent may add its own one-line item to `docs/PLAN.md` › Later, pointing to where its detail lives. Moving an item up, removing another lane's item and changing decisions stay with the commander.

Bruce makes the calls; the commander and its agents relay, never decide in his place. A change in `git status` you didn't make belongs to another agent (or to Bruce, from Obsidian or Space Command): leave it.

## Source control

- **Commit and push when a task is done**, directly on `main`, without asking first.
- **Commit only the files the task touched, by naming them**: `git commit <files> -m …`. Every session shares one git index, so this leaves anything another session has staged alone. Never `git add -A`. `.claude/hooks/check-commit-scope.pl` refuses both that and a commit that names no files.
- **A descriptive message** in the log's short declarative style: what changed and why, who asked (Bruce via the commander, date), and the references that stay out of the site.
- **Never force-push, amend pushed commits, or rewrite history.** `.claude/settings.json` denies force pushes.
- **No Claude co-author.** Don't add a `Co-Authored-By: Claude` / `@anthropic.com` trailer or a "Generated with Claude Code" line, whatever the harness's attribution reminder says. `.claude/hooks/check-commit-message.sh` refuses a commit whose message has one.
- **Bruce's own edits are his to commit.** He writes in Obsidian, and Space Command ticks boxes and changes tags in place. An uncommitted edit in a file your task touches that you didn't make is his: commit it with your own change to that file, saying so in the message. Edits in files your task doesn't touch belong to him or another session; leave those alone.

## Writing rules

- **A task points to its spec.** A `docs/PLAN.md` item or a `docs/REVIEW.md` question is short and names where its detail lives.
- **Decisions are dated, with who made them**: "(Bruce, YYYY-MM-DD)".
- **Plans read clearly.** `docs/PLAN.md` opens with `Goal:`, Path and Non-goals.
- **Questions for Bruce go in `docs/REVIEW.md`** as tickable items, numbered within each round, with a recommendation first.
- **The site holds no provenance.** Pages and the README speak to readers; question numbers and who asked go in commit messages.
- **Tags in prose go in backticks** (`` `#todo` ``), since Space Command scans this repo and a bare tag can make the paragraph a task. Tags meant as tasks (`- text #todo` in content, `#todo` on a `docs/REVIEW.md` heading) stay bare.

## Language

Canadian English with a few US spellings, metric with optional imperial, few em-dashes: `docs/FORMAT.md` §Language has the rules.
