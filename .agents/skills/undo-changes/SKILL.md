---
name: undo-changes
description: Go back to an earlier version of the website, either discarding changes not yet published or reverting a change that is already online. Use when the maintainer says undo, go back, restore, I preferred it before, something broke, or similar.
---

# Undo changes

Nothing is ever truly lost once published: every published version is kept in the project history. Say this first, as reassurance.

## 1. Find out what to undo (read-only)

```bash
git fetch
git status
git diff --stat
git log --oneline -10
```

There are three kinds of changes; translate what you see into plain words and ask which one is meant:

- **Unsaved edits**: listed by `git status` as *modified* / *untracked* files.
- **Saved but not published**: `git status` says *ahead of 'origin/main' by N commits*; they are the commits in `git log --oneline origin/main..HEAD`.
- **Published**: commits that are also in `origin/main`.

## 2a. Undo unsaved edits

- **Just the last small edit you made in this session**: prefer simply editing the file back by hand (no git needed).
- **All unsaved edits to a file** (this permanently discards them: say so clearly and ask for a yes):

  ```bash
  git restore site/index.html
  ```

- **All unsaved edits in the site** (same warning, same explicit yes): `git restore site`
- `git restore` does not remove **new** files that were added (e.g. a new image). List them, and delete them one by one with `rm "<file>"` only after a yes. Do not use `git clean`.

Then preview (skill `preview-site`).

## 2b. Undo saved-but-not-published or published changes

Use `git revert`, which creates a new version that cancels an old one (safe, keeps history). Never use `git reset` or force-push.

1. Identify the commit in `git log --oneline -10` and describe it in plain words.
2. Ask for a yes, then:

   ```bash
   git revert --no-edit <commit-id>
   ```

   If git says the commit *is a merge* (created when online changes were brought in with `git pull`), ask the repository administrator rather than guessing; `git revert -m 1` is the usual answer but must be checked.
3. Preview, then publish with skill `publish-changes`, which asks again before pushing.

If the revert reports a conflict, run `git revert --abort`, explain that the change cannot be undone automatically, and instead edit the content back by hand.
