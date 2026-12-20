---
name: preview-site
description: Open the website in the maintainer's browser to show the current (unpublished) version. Use after every change to the site, or whenever the maintainer asks to see, check, look at or preview the site.
---

# Preview the site

The site needs no server and no installation: the browser can open `site/index.html` directly.
The preview exists **only on this computer** until it is published (skill `publish-changes`).

## Steps

1. Open the page (macOS):

   ```bash
   open site/index.html
   ```

   This uses the default browser. For a specific one: `open -a "Google Chrome" site/index.html` (or `open -a Safari site/index.html`, `open -a Firefox site/index.html`).

2. If the page was already open in a tab, ask the maintainer to **reload it**: `Cmd + R` (or `Cmd + Shift + R` if the change does not show up, which forces the browser to forget the old version).

3. Say **where to look**: name the section ("scroll down to *Publications*, the first item") and what should be visible. Do not describe the code.

4. Offer the phone view when the change affects layout, sizes or long text:
   - Simplest: make the browser window narrow by dragging its edge.
   - Precise: `Cmd + Option + I` opens the developer tools, then `Cmd + Shift + M` in Chrome/Firefox shows a phone-sized view. In Safari use *Develop → Enter Responsive Design Mode*; the *Develop* menu must first be enabled in *Safari → Settings → Advanced → "Show features for web developers"*. Explain that this panel is only a viewing tool and nothing clicked there changes the site.

5. Ask whether it looks right, and iterate.

## Notes

- Once per session, mention that the preview is private and the public site changes only after publishing.
- To show the **public** site instead: `open https://clelia-livigni.github.io/personal-website/`
- If the page appears without colours or layout (plain text on white), the CSS link is broken: check `<link rel="stylesheet" href="css/style.css">` in `site/index.html` and that `site/css/style.css` exists.
