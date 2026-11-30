# jonahbascombe-portfolio

My 3D art portfolio — live at [jonahbascombe.com](https://jonahbascombe.com) via GitHub Pages.
Plain HTML/CSS/JS, no build step: push to `main` and it's live.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page — hero, work grid, about, contact |
| `project.html` | Single project page, filled in from `projects.js` (`project.html?id=...`) |
| `projects.js` | **Your projects.** Add / edit / reorder work here |
| `style.css` | All styling (colours and fonts are at the top) |
| `script.js` | Grid, filters, project pages, lightbox, mobile menu |
| `assets/` | Images and video. Put each project's renders in `assets/projects/<id>/` |

## Adding a project

1. Export renders (JPG or WebP, ~2000px wide is plenty) into `assets/projects/<id>/`.
2. Add an entry to `PROJECTS` in `projects.js` pointing at them.

## Previewing locally

```
python -m http.server 8080
```

Then open http://localhost:8080. (Opening `index.html` directly works for the layout,
but browsers block some features on `file://`, so the server is more reliable.)
