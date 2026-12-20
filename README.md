# Clelia Li Vigni — personal website

Live at **https://clelia-livigni.github.io/personal-website/**

## Changing the website

No code knowledge is needed: the site is changed by **asking an AI assistant in plain language**.

1. Open the project folder with an AI tool:
   - **Claude Code**: open the *Terminal* app, type `cd ` (with a space after it), drag the `personal-website` folder from Finder into the Terminal window, press Enter, then type `claude` and press Enter. Or open the folder in Visual Studio Code and use the Claude panel.
   - **GitHub Copilot**: open the folder in Visual Studio Code and open the Copilot chat (in *Agent* mode).
   - **Gemini CLI**: in the Terminal, inside the folder, type `gemini`.
2. Ask for what you want, for example:
   - *"Show me the website."*
   - *"Add my new article: [paste the citation or the DOI]."*
   - *"Add a radio interview I gave on 3 March 2026 on Radio 3, here is the link: …"*
   - *"Here is my new CV: [drag the PDF file into the window]."*
   - *"Make the bio shorter, keep only the first three paragraphs."*
   - *"Undo the last change."*
3. The assistant opens the page in the browser for checking. **Nothing is public yet**: the preview exists only on this computer.
4. When everything looks right, say *"Publish it."* The assistant summarises what goes online and **asks for confirmation**. After a yes, the public site updates within a few minutes.

First time on a new computer: see [GITHUB-SETUP.md](GITHUB-SETUP.md) (section 7), or ask the assistant *"Check that my computer is set up to publish the site."*

If something goes wrong, describe what you see to the assistant. Every published version is saved, so it is always possible to go back.

## How it works

- Plain HTML/CSS/JS, no build step, no dependencies. The public site is the `site/` folder, nothing else.
- `.github/workflows/deploy.yml` checks the links in `site/index.html`, then publishes `site/` to GitHub Pages on every push to `main` that touches `site/`.
- AI guidance: `AGENTS.md` is the single source of truth. `CLAUDE.md` imports it; `.gemini/settings.json` points Gemini CLI to it; Copilot and Codex read it natively.
- Skills (step-by-step procedures) live in `.agents/skills/`; `.claude/skills/` contains symlinks to them.
- `.claude/settings.json` makes Claude Code prompt before git commands that change something and denies the common force-push / hard-reset forms. This is a safety net for Claude Code only: other tools rely on the rules in `AGENTS.md`, and the GitHub ruleset in [GITHUB-SETUP.md](GITHUB-SETUP.md) protects the history for all of them.
- `design-explorations/` holds earlier visual drafts. They are not published.
- Repository configuration: [GITHUB-SETUP.md](GITHUB-SETUP.md). Possible move to Markdown-based content: [ANALYSIS-STATIC-SITE-GENERATOR.md](ANALYSIS-STATIC-SITE-GENERATOR.md).
