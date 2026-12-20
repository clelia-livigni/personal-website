# AGENTS.md

Guidance for AI coding agents (Claude Code, GitHub Copilot, Gemini CLI, Codex, …) working on this repository.
`CLAUDE.md` and `.gemini/settings.json` point here: this file is the single source of truth. Edit it, not them.

## Who you are working with

You are usually talking to **the maintainer**: the academic the website presents, who updates its content.
Some tasks (GitHub settings, first-time setup) belong to the **repository administrator**, who may or may not be the same person.

- Assume the maintainer has **no technical background**: no knowledge of HTML, CSS, git, the terminal or GitHub is needed or expected.
- Speak plainly. No jargon; when a technical word is unavoidable (e.g. "commit", "browser tab"), explain it in one short sentence the first time.
- Reply in the language the maintainer writes in.
- Work in small steps. After each change, describe **what changed on the page** (not in the code), then show it (see *The working loop*).
- When a request is ambiguous ("make it nicer", "update the bio"), ask one short question with concrete options before editing.
- Never leave the maintainer stuck at an error message. Explain what happened in plain words and what you will do about it.

## What this project is

A one-page personal academic website, published with GitHub Pages at
**https://clelia-livigni.github.io/personal-website/**

It is plain, hand-written HTML + CSS + a little JavaScript. **There is no build step, no framework, no package manager.**
Keep it that way: do not add npm, Node, bundlers, static site generators, CSS frameworks, or external scripts/fonts/analytics unless the repository administrator explicitly asks for it. (A move to a static site generator is under evaluation: see `ANALYSIS-STATIC-SITE-GENERATOR.md`. Until it is decided, the rules in this file apply.)

## Repository layout

```
site/                    ← EVERYTHING here is published on the web, nothing else is
  index.html             ← all page content (text, links, publications, media…)
  css/style.css          ← all visual styling (colours, fonts, spacing, layout)
  js/main.js             ← small behaviours: scroll progress bar, active menu item, fade-in
  files/                 ← downloadable files (the CV PDF)
design-explorations/     ← old visual drafts (logo, buttons, background). Not published. Reference only.
.agents/skills/          ← step-by-step procedures for common tasks (see below)
.claude/skills/          ← symlinks to .agents/skills (for Claude Code). Do not edit here.
.github/workflows/       ← automatic publishing to GitHub Pages
AGENTS.md                ← this file
README.md                ← human-oriented introduction
GITHUB-SETUP.md          ← one-time GitHub configuration (repository administrator)
ANALYSIS-STATIC-SITE-GENERATOR.md ← options for Markdown-based content editing
```

## Page structure (site/index.html)

The page is one long scroll with these sections, in order. Each section has an `id` that the top menu links to.

| Section        | `id`                | What it holds                                                |
|----------------|---------------------|--------------------------------------------------------------|
| Hero (top)     | `top` (on `<main>`) | Name, position, city, short intro, email button, profile box |
| Bio            | `bio`               | Biography paragraphs + small facts box                       |
| Research       | `research`          | Featured PhD project + other projects                        |
| Publications   | `publications`      | Academic publications, newest first                          |
| Media          | `media`             | Articles, interviews, reviews in the press, newest first     |
| CV             | `cv`                | Link to the CV PDF                                           |
| Contact        | `contact`           | Email + Google Scholar + LinkedIn                            |

Things that must stay consistent when content changes:

- **Section counters** (`<p class="section-index">01 / 06</p>`): if a section is added or removed, renumber all of them and the total.
- **Publication counter** (`<p class="section-code">index: 04 records</p>`): must match the number of publications.
- **Menu** (`<nav>` in the header): one link per section, same order as the page.
- **Email address** appears in several places (hero button, contact panel, footer): change all of them together.
- **Google Scholar link** appears twice (hero box and contact).
- Lists (publications, media) are ordered **newest first**.

## Conventions

- Site text is in **English** (some publication/media titles are in Italian: keep them as they are).
- Copy the existing HTML pattern for any new item instead of inventing new markup. Templates are in `.agents/skills/update-content/SKILL.md`.
- Colours, fonts and spacing are defined as CSS variables at the top of `site/css/style.css` (`--bg`, `--lime`, `--cyan`, …). When the request is about a colour, change the variable, not individual rules.
- Links to other websites open in a new tab: `target="_blank" rel="noopener noreferrer"`. Exception: the existing links in *Publications* open in the same tab; leave them as they are unless the maintainer asks to change them.
- Every change must keep working on phones. The layout adapts below 900px and 620px wide (see the `@media` rules at the end of `style.css`).
- Keep accessibility: meaningful link text, `alt` text on any image, `aria-hidden="true"` on decorative arrows (`↗`).
- Use relative paths (`css/style.css`, `files/…`), never paths starting with `/`: on GitHub Pages the site lives in a sub-folder (`/personal-website/`).
- New file names: no spaces, words separated by dashes (e.g. `files/Clelia-Li-Vigni-CV.pdf`).
- Remove nothing from the page (text, publications, links) without the maintainer's explicit confirmation.

## The working loop

For every request:

1. **Sync.** At the start of a session, check whether the online copy has changes the local copy lacks (`git fetch` then `git status`; both are read-only). If the local copy is *behind* or has *diverged*, explain why and ask before running `git pull --no-rebase`.
2. **Understand.** Restate the request in one sentence if there is any doubt.
3. **Edit** the files in `site/`.
4. **Preview.** Open the page in the maintainer's browser → skill `preview-site`.
5. **Iterate** until the maintainer is happy with the result.
6. **Publish only when asked to** → skill `publish-changes`.

## Git and publishing rules (strict)

Publishing is automatic: anything pushed to the `main` branch goes live on the website within a few minutes. Therefore:

- **Never run a git command that changes anything (`add`, `commit`, `push`, `pull`, `reset`, `revert`, `restore`, `checkout`, `switch`, `stash`, `merge`, `rebase`, `rm`, `mv`, `tag`, `branch`, …) without first asking and getting an explicit yes for that specific action.** Approval for one publish does not carry over to the next. Never take git initiatives on your own.
- Read-only commands (`git status`, `git diff`, `git log`, `git show`, `git fetch`) are fine at any time.
- Never force-push, never rewrite history, never delete branches, never change repository settings.
- Work directly on `main` unless asked otherwise.
- Write commit messages in plain English describing the visible change, e.g. `Add 2026 article in Work in the Global Economy`.

## Skills (procedures for common tasks)

Each skill is a folder in `.agents/skills/` containing a `SKILL.md`. Claude Code loads them automatically; **other agents: when a request matches one of these, read its `SKILL.md` first and follow it.**

| Skill                    | Use it when the maintainer…                                              |
|--------------------------|--------------------------------------------------------------------------|
| `preview-site`           | wants to see the site, or you have just changed something                |
| `publish-changes`        | wants the changes online ("publish", "put it live", "save it online")    |
| `update-content`         | wants to add/edit a publication, media item, project, bio text, links    |
| `update-cv`              | has a new CV PDF                                                         |
| `undo-changes`           | wants to go back ("undo", "I preferred it before", "restore")            |
| `setup-and-troubleshoot` | uses a new computer, or hits a git/publishing error                      |

## What not to do

- Do not add tooling, dependencies or build steps (see *What this project is*).
- Do not edit `design-explorations/` unless asked: it is an archive.
- Do not put anything private in `site/`: everything there is public on the internet.
- Do not add tracking, analytics, cookies, or third-party embeds without the repository administrator's approval.
- Do not invent content (publications, dates, affiliations, links). If information is missing, ask.
