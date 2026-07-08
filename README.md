# Personal Portfolio Site

A simple personal portfolio website built with only HTML and CSS, ready for GitHub Pages.

## Files

- `index.html`: Main one-page site with Home, About, Projects, and Contact sections
- `styles.css`: All styling, layout, colors, and responsive behavior
- `assets/`: Put project screenshots, headshots, or other images here

## How To Edit

Open [index.html](/Users/mylangardner/Documents/Coding/portfolio-site/index.html) and replace the placeholder content:

- Change `Your Name` in the navigation, page title, and footer
- Update the intro paragraph in the Home section
- Replace the About section text with your real bio
- Edit each project card with your real descriptions, skills, and links
- Replace the Contact section placeholders with your email, GitHub, and LinkedIn

The HTML includes comments like `<!-- Replace this text with your actual bio -->` to show exactly where to edit.

## Adding Images

Put image files inside the `assets/` folder, then update each project card in `index.html`.

Example:

```html
<div class="project-image" aria-hidden="true">
  <span>Add project image</span>
</div>
```

You can replace that block with:

```html
<div class="project-image">
  <img src="assets/project-screenshot.jpg" alt="Screenshot of the project" />
</div>
```

## Local Preview

Because this is a static site, you can preview it by opening `index.html` in a browser.

If you want to use a local server instead, one simple option is:

```bash
python3 -m http.server
```

Then visit `http://localhost:8000`.

## Deploying To GitHub Pages

1. Push this repository to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings`.
4. Click `Pages` in the sidebar.
5. Under `Build and deployment`, choose:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main` (or your default branch)
   - `Folder`: `/ (root)`
6. Save the settings.
7. Wait a minute or two for the site to publish.

Your site will usually appear at:

```text
https://yourusername.github.io/repository-name/
```

## Notes

- No JavaScript is required for the current version.
- Smooth scrolling is handled in CSS.
- The layout is responsive for phones, tablets, and desktops.
- Colors were chosen to keep contrast readable while still feeling soft and playful.
