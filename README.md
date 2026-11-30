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

1. Put the project's files in `assets/projects/<id>/`.
2. Add an entry to `PROJECTS` in `projects.js` pointing at them.

Gallery items can be images, silent video loops (`.mp4`), 3D models (`.glb` + optional
`.usdz` for iPhone AR) or YouTube/Vimeo embeds — see the comment at the top of `projects.js`.

Size guide (GitHub caps files at 100 MB; keep the repo well under 1 GB):

| Type | Target |
| --- | --- |
| Images | JPG/WebP, ~2400px long edge |
| Video loops | H.264 MP4, 1080p, no audio, under ~15 MB — longer reels go on YouTube/Vimeo |
| Models | `.glb` under ~20 MB (compress with Draco/meshopt if bigger) |

Raw source files live outside the repo in `Documents\portfolio-inbox\`.

## Previewing locally

```
python -m http.server 8080
```

Then open http://localhost:8080. (Opening `index.html` directly works for the layout,
but browsers block some features on `file://`, so the server is more reliable.)
