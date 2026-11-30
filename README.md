# chully-co.github.io

Personal portfolio for Mitchell Johnson, hosted at **https://chully-co.github.io**.

A static GitHub Pages site with no build step or dependencies. It includes project case studies, full resume experience, a print/save-as-PDF stylesheet, light and dark themes, and an interactive platform-stack diagram.

## Files

- `index.html` — content, metadata, and inline SVG icons
- `styles.css` — design system, responsive layouts, motion, and print styles
- `script.js` — theme toggle and the platform-stack filter
- `assets/social-card.png` — social sharing image
- `assets/favicon.svg` — browser icon
- `.nojekyll` — disables Jekyll processing

## Preview locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Update content

Edit the semantic sections in `index.html`:

- Hero and contact details
- Selected work case studies
- Full experience timeline
- Capabilities and background

Colors and typography live in the token block (`/* tokens:start */` to `/* tokens:end */`) at the top of `styles.css`.

## Add a future project link

Add a `.route`-style line or a `.btn btn-secondary` link inside a project's `.project-intro`. To add another project, copy an `article.project` and replace its copy, figures, and drawing.

## Interaction and accessibility

The hero diagram filters platforms by responsibility and shows details when a platform is selected (mouse or keyboard). The only motion is a short fade on load, and it respects `prefers-reduced-motion`. All content stays readable without JavaScript.

## Publish

Commit and push to `main`; GitHub Pages republishes automatically.
