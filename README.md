# chully-co.github.io

Personal site for Mitchell Johnson, Business Systems Analyst, Developer and ServiceNow Platform Owner, hosted at **https://chully-co.github.io**.

A static GitHub Pages site with no build step or dependencies: one page with ServiceNow case studies first, shorter studies of other projects, experience, skills, and a print/save-as-PDF stylesheet. Light and dark themes.

## Files

- `index.html` — content, metadata, inline SVG icons, and the figures (plain HTML and CSS)
- `styles.css` — design tokens (between `/* tokens:start */` and `/* tokens:end */`), layout, figures, responsive and print styles
- `script.js` — theme toggle
- `assets/favicon.svg`, `assets/social-card.png`
- `.nojekyll` — disables Jekyll processing

## Preview locally

```bash
python3 -m http.server 8000
```

## Update content

Each project is an `article.study` inside a section. A study has a kicker (status), a title, prose, a `dl.role` (My role and similar facts), and an optional `figure.fig`. Copy an existing study to add one.

Fig. 3 is drawn to scale: bar widths are set with `--w` as a share of the 200-item axis.

## Publish

Commit and push to `main`; GitHub Pages republishes automatically.
