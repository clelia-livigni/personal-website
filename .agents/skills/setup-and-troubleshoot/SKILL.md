---
name: setup-and-troubleshoot
description: Check and fix the maintainer's computer setup for working on and publishing the site (git, GitHub access, project folder), and diagnose git or publishing errors. Use on first use on a new Mac, or when a git command, push or deployment fails.
---

# Setup and troubleshooting (macOS)

Go one check at a time. Explain each step before doing it, and why it is needed. Anything that installs software, changes git configuration or touches a GitHub account requires the maintainer's yes first.

**Interactive commands.** Some commands ask questions in the terminal (logins, "are you sure?"). You cannot answer those from your own shell. Have **the maintainer** run them: in Claude Code, type `!` followed by the command in the chat box (e.g. `! gh auth login`); in other tools, open the *Terminal* app, go to the project folder and run it there. Say exactly which options to choose.

## Checks, in order

1. **Git is installed**: `git --version`.
   If macOS shows a pop-up asking to install the "command line developer tools", click *Install* and wait (it can take 10–20 minutes); then retry.

2. **Git knows who the maintainer is** (used to sign changes): `git config user.name` and `git config user.email`.
   If empty, ask for the name and the email of the GitHub account, then (after a yes):
   `git config --global user.name "NAME"` and `git config --global user.email "EMAIL"`.

3. **She can talk to GitHub.** The remote (`git remote -v`) is `git@github.com:clelia-livigni/personal-website.git`, an SSH address. Test:

   ```bash
   ssh -o StrictHostKeyChecking=accept-new -T git@github.com
   ```

   (`accept-new` lets the first connection to GitHub go through without a yes/no question; it records GitHub in `~/.ssh/known_hosts`.)

   - "Hi <username>! You've successfully authenticated" → fine (the command exits with an error code even on success; that is normal).
   - "Permission denied (publickey)" → this Mac has no SSH key registered on GitHub. Fix it with the GitHub CLI:
     1. `gh --version`. If missing: if Homebrew exists (`brew --version`), after a yes run `brew install gh`. If neither exists, **stop and suggest asking the repository administrator for help** rather than installing developer tools step by step.
     2. The maintainer runs, themselves (see *Interactive commands*): `gh auth login`, choosing **GitHub.com → SSH → Yes, generate a new SSH key → passphrase: leave empty, press Enter → title: accept the default → Login with a web browser**, then copies the one-time code shown into the browser page that opens.
     3. Re-run the `ssh` test above.

4. **The right folder and branch**: `git status` should show `On branch main`. If not, explain and ask before switching.

## Common errors

| Message contains                                   | Meaning in plain words                                         | What to do |
|----------------------------------------------------|----------------------------------------------------------------|------------|
| `rejected` … `fetch first` / `non-fast-forward`    | The online version has changes this computer does not have.    | Ask, then `git pull --no-rebase`, preview, publish again. |
| `Need to specify how to reconcile divergent branches` | Same as above; git wants to know how to combine them.       | Ask, then `git pull --no-rebase`. |
| `CONFLICT`                                         | The same lines were changed both here and online.              | Do not guess. Show both versions in plain words, ask which to keep, edit the file, then (after a yes) `git add` + `git commit`. If unsure, `git merge --abort` and ask the repository administrator. |
| `Host key verification failed`                     | The computer has never connected to GitHub and could not ask.  | Run the `ssh -o StrictHostKeyChecking=accept-new …` test in check 3, then retry. |
| `Permission denied (publickey)`                    | GitHub does not recognise this computer.                       | Check 3 above. |
| `Enter passphrase for key`                         | The SSH key has a password and the command is waiting for it.  | The maintainer runs the command in the Terminal app, or asks the repository administrator to set up the macOS keychain for the key. |
| `Author identity unknown`                          | Git does not know who is making the change.                                    | Check 2 above. |
| `not a git repository`                             | The terminal is in the wrong folder.                           | Find the project folder (`ls ~/` and look for `personal-website`), `cd` into it. |
| Deployment failed on GitHub (red cross in Actions) | The site could not be published; the old version stays online. | See "If the deployment fails" in skill `publish-changes`. |

## When to stop

If something needs repository settings on GitHub (Pages configuration, permissions, access for a new account), do not try to change them: explain that it needs the repository administrator, and write a two-line message the maintainer can forward that explains the problem.
