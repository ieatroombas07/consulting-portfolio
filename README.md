# Consulting portfolio

A chronological collection of student case presentations with short summaries, team credits and reflections. Each reflection links to one slide that illustrates the skill.

## View the site

Open `index.html` in a browser. No installation or build step is needed. Select a presentation, use the on-screen arrows, swipe or press the left and right arrow keys. Home and End jump to the first and last slides. Escape closes the viewer. When hosted, the link icon copies a direct URL to the current slide.

## Publish with GitHub Pages

Keep `index.html`, `portfolio.js`, `app.js`, `style.css`, `README.md`, `assets/` and `slides/` at the root of the repository. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. Use **Visit site** to get the live URL.

## Add a presentation

The optional offline editor in the original kit can generate a new copy of this folder from a PDF or numbered images. To maintain the site by hand, follow these steps.

1. Create a new directory such as `slides/retail-pricing/`. Give it a unique lowercase name with hyphens. Use that same name for the case ID. Keep IDs stable after publication so links keep working.
2. Export the presentation as sequentially numbered images, starting with `1.webp`. Use `"format": "jpg"` or `"format": "png"` for other formats. Keep the same format within each case.
3. In `portfolio.js`, duplicate one object inside the `cases` array. Keep a comma between objects. Change the title, ID, team credit, date, summary, skill and reflection. Leave the optional role blank or specify the author's contribution.
4. Enter a date in `YYYY-MM-DD` format. The site sorts cases automatically. Add one caption string per image in the `slides` array, in order. Set `highlight` to the slide number that illustrates the reflection, counting from 1.
5. Use `"cover": "first"` to show slide 1 or `"cover": "custom"` for a separate `cover.webp` in the same folder, with the same extension as the slides. The starter artwork uses `city`, `peaks` and `record`. Set `selection` to true for excerpts.
6. Open the updated page locally, check the deck, then commit the changed files. Publish only cleared material. Removing a case from the list does not erase its files or earlier Git versions.

## File guide

| File | Purpose |
| --- | --- |
| `portfolio.js` | Profile, optional contact links, cases, dates and captions |
| `index.html` | Page structure and metadata |
| `style.css` | Typography, layouts and responsive styles |
| `app.js` | Sorting, presentation navigation and direct links |
| `assets/` | Cover artwork, logo and DM Sans font files with their OFL license |
| `slides/` | Presentation images organized by case ID |

The viewer uses browser features and local assets. No analytics, remote fonts or external services are required. The starter covers are AI-generated illustrations. The original slides credit their presenters.
