---
name: update-cv
description: Replace the CV PDF linked from the website with a new one. Use when the maintainer has a new or updated CV, or asks to change the CV file.
---

# Update the CV

The CV is `site/files/Clelia-Li-Vigni-CV.pdf`, linked from the *CV* section of `site/index.html`.
Keeping the **same file name** means no HTML change is needed, and the old link keeps working for anyone who saved it.

## Steps

1. Ask where the new PDF is. The easiest way: **drag the PDF file from Finder into the chat / terminal window**: this pastes its full path. Dragging escapes spaces with backslashes (`My\ CV.pdf`): remove those backslashes before putting the path in quotes, or `cp` will not find the file. Typical locations are `~/Downloads` or `~/Desktop`.
2. Check the file is a PDF and looks right: `file "<path>"` should say *PDF document*. If it is a Word file (`.docx`), ask for it to be exported as PDF first (in Word: *File → Save As → PDF*).
3. Remind the maintainer that the CV will be **public**: make sure it has no private data that should not be online (home address, phone number, ID numbers).
4. Copy it over the old one:

   ```bash
   cp "<path to new CV>.pdf" site/files/Clelia-Li-Vigni-CV.pdf
   ```

5. Open it to check: `open site/files/Clelia-Li-Vigni-CV.pdf`, then preview the site (skill `preview-site`) and click *Open CV*.
6. Once the maintainer is happy, offer to publish (skill `publish-changes`), which asks for confirmation.

If a different file name is explicitly requested, rename it without spaces and update the `href` in the CV section of `site/index.html` accordingly.
