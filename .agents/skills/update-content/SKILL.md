---
name: update-content
description: Add, edit or remove content on the website (publications, media appearances, research projects, bio paragraphs, facts, contact links, email). Contains the HTML templates to copy. Use for any request about the site's text or entries rather than its look.
---

# Update site content

All content is in `site/index.html`. Find the section by its `id` (`bio`, `research`, `publications`, `media`, `cv`, `contact`) and copy the pattern of an existing entry.

## Before editing

- Collect every piece of information the entry needs (see the checklists below). **Never invent** titles, dates, journals, co-authors or links: ask the maintainer.
- If the maintainer pastes a citation (e.g. from Google Scholar or a reference manager), extract the fields from it and show what you understood before editing.
- If given a DOI like `10.1111/bjir.12808`, the link is `https://doi.org/10.1111/bjir.12808`.

## Publication (section `publications`)

Needs: year, full title, journal/book name, link (DOI preferred). Insert in **newest-first** order.

```html
<article>
  <p class="publication-year">YEAR</p>
  <div>
    <h3><a href="https://doi.org/DOI" target="_blank" rel="noopener noreferrer">TITLE</a></h3>
    <p><em>JOURNAL</em> / YEAR</p>
  </div>
</article>
```

Then **update the counter** above the list: `<p class="section-code">index: NN records</p>` (two digits, e.g. `05`).
Co-authors, if any, go before the journal: `<p>With NAME / <em>JOURNAL</em> / YEAR</p>`.

## Media item (section `media`)

Needs: year, title, outlet, type if not an article (book review, radio interview, podcast…), day and month, link, co-authors if any. Newest first.

```html
<article><p class="publication-year">YEAR</p><div><h3><a href="URL" target="_blank" rel="noopener noreferrer">TITLE</a></h3><p>TYPE / <em>OUTLET</em> / DAY MONTH</p></div></article>
```

Omit `TYPE /` for plain articles; use `With NAME / ` at the start for co-authored pieces (see existing entries).

## Research project (section `research`)

Smaller projects go in `<div class="project-list">`:

```html
<article>
  <p class="kicker">Project / START–END</p>
  <h3>PROJECT TITLE</h3>
  <p>One or two sentences: role, funder, directors/partners.</p>
</article>
```

The large card (`<article class="featured-project">`) is the PhD thesis; change it only if asked.

## Bio (section `bio`)

- Each paragraph is a `<p>` inside `<div class="bio-copy">`.
- The facts box (`<dl class="bio-facts">`) holds `<div><dt>LABEL</dt><dd>VALUE</dd></div>` rows.
- When the maintainer's position or institution changes, also update: the hero (`<p class="status">`, `<p class="intro">`, `<aside class="hero-meta">`), the footer, and `<meta name="description">` in `<head>`. List these places and confirm before editing.

## Contact and profile links

- Email: appears in the hero button, the contact panel and the footer (all `mailto:` links). Change all together.
- Google Scholar: hero box and contact section. LinkedIn: contact section.
- New profile (e.g. ORCID): add a link in `<div class="contact-profiles">` following the existing `contact-link` pattern.

## Removing content

Always confirm before deleting an entry. Update the publication counter afterwards.

## After editing

1. Re-read the edited block: tags closed, quotes balanced, special characters correct (curly apostrophes `’` and dashes `–` are fine as they are).
2. Preview (skill `preview-site`) and point to the exact spot on the page.
3. Offer to publish once the maintainer is happy (skill `publish-changes`).
