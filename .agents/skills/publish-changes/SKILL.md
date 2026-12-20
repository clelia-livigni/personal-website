---
name: publish-changes
description: Put the local changes online on the public website (commit and push to main, which triggers automatic deployment to GitHub Pages). Use only when the maintainer explicitly asks to publish, go live, put online, save online or similar. Always asks for confirmation before any git command.
---

# Publish changes

Pushing to `main` makes the changes public within a few minutes (GitHub Actions workflow `.github/workflows/deploy.yml`).
**Every git command that changes something requires the maintainer's explicit "yes" first.** Do not chain steps silently.

## Steps

1. **See what would be published** (read-only, no need to ask):

   ```bash
   git fetch
   git status
   git diff --stat
   ```

   Read the second line of `git status`:
   - *up to date* / *ahead of 'origin/main'* → fine. "Ahead" means some changes were already saved on this computer but never sent online (e.g. an earlier push failed): they will be published too, so include them in the summary (`git log --oneline origin/main..HEAD`).
   - *behind 'origin/main'* or *have diverged* → someone changed the site online (e.g. the repository administrator). Explain this in plain words and, after a yes, bring those changes in with:

     ```bash
     git pull --no-rebase
     ```

     Always use `--no-rebase` (without it, recent git versions stop with "Need to specify how to reconcile divergent branches"). If it reports `CONFLICT`, stop and follow skill `setup-and-troubleshoot`. Preview again afterwards.
   - Nothing changed and nothing ahead → say there is nothing to publish; stop.
   - Files changed outside `site/` that were not part of the request → mention them and ask whether to include them.

2. **Summarise in plain words** what will go online, as a short list of visible changes on the page ("a new publication from 2026 in *Publications*", "the bio's second paragraph is shorter"). Not file names, not code.

3. **Ask for confirmation**, as one clear question, e.g.:
   > Shall I publish these changes to the public website now?

   Wait for an explicit yes. Anything else (silence, "maybe", a new request) is a no.
   In Claude Code, also warn that **up to three permission windows** will appear (save, describe, send) and that each one needs approving: they are the safety check just agreed to.

4. **Commit and push** (only after the yes):

   ```bash
   git add -A site
   git commit -m "<plain English description of the visible change>"
   git push
   ```

   Add other paths to `git add` only if including them was agreed in step 1.
   If the push is rejected because the online copy changed in the meantime, go back to step 1 (pull with `--no-rebase`, after asking). If it asks for a password or key, or fails for any other reason, stop and use skill `setup-and-troubleshoot`. Never use `--force`.

5. **Follow the deployment.** Only changes inside `site/` trigger one. If the GitHub CLI is available and logged in (`gh auth status`), find the run for **this** commit (it can take a few seconds to appear; retry 2–3 times, ~10 seconds apart):

   ```bash
   gh run list --workflow deploy.yml --commit "$(git rev-parse HEAD)" --limit 1
   gh run watch <run-id> --exit-status
   ```

   - No run appears after a minute and the commit did not touch `site/` → nothing needed publishing to the website; say so.
   - `gh` not available → say it takes about two minutes.

6. **Confirm** and open the public site:

   ```bash
   open https://clelia-livigni.github.io/personal-website/
   ```

   Suggest reloading with `Cmd + Shift + R` if the old version still shows (browsers keep old copies for a little while).

## If the deployment fails

`gh run view <run-id> --log-failed` shows why. The most common cause is the "Check links" step: `index.html` points to a file that is not in `site/` (e.g. a renamed PDF), to a section `#id` that does not exist, or uses a path starting with `/`. Fix it, preview, then publish again (asking again for confirmation). The public site keeps showing the previous version until a deployment succeeds, so nothing is broken for visitors.
