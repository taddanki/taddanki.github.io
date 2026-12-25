# tarunaddanki.github.io

Personal engineering & CAD portfolio website built as a **zero-build static template** for GitHub Pages. It supports project galleries, technical specs, light/dark themes, category filtering, and interactive 3D models exported from **Autodesk Fusion** and **SolidWorks**.

> **Adding 3D Models:** See [GUIDE_3D_MODELS.md](GUIDE_3D_MODELS.md) for step-by-step instructions on exporting `.glb` files from Autodesk Fusion and SolidWorks, optimizing file sizes, and attaching them to projects.

## Folder Structure

```text
taddanki.github.io/
├── .nojekyll               # Tells GitHub Pages to serve static files directly
├── index.html              # Page layout and project detail modal
├── styles.css              # Light & dark drafting-studio styles
├── app.js                  # Gallery, modal, and <model-viewer> logic
├── data/
│   └── projects.js         # Edit this file to customize your bio, links & projects
├── assets/
│   ├── docs/
│   │   └── <project>/      # Project PDFs, brochures, and drawings
│   ├── images/
│   │   ├── <project>/      # PNG / JPG / WebP renders & photos per project
│   │   └── placeholders/   # Template SVG placeholders
│   └── models/
│       └── <project>/      # Exported .glb 3D models per project
└── GUIDE_3D_MODELS.md      # Full Fusion & SolidWorks -> Web 3D guide
```

## Quick Customization

1. **Edit your profile & projects** in `data/projects.js`:
   - Update `window.PORTFOLIO_CONFIG` (name, headline, bio, skills, email, social links).
   - Update `window.PORTFOLIO_PROJECTS` with your own project titles, descriptions, specs, and image paths.
2. **Add images & docs:** Save renders/photos in `assets/images/<project>/` and PDFs in `assets/docs/<project>/` (recommended image ratio: 16:10 or 16:9, WebP or compressed JPG/PNG). Delete placeholder `.svg` files in `assets/images/placeholders/` once replaced.
3. **Add 3D models:** Export `.glb` files into `assets/models/<project>/` and set `modelUrl` (single view) or `models` (multiple views such as Assembled / Exploded) on any project, or set `embedUrl` for a Fusion/Sketchfab iframe.
4. **Update page metadata (optional):** Update the `<meta name="description">` in `index.html`.
5. **Deploy:** Commit and push to the `main` branch on GitHub. Because `.nojekyll` is included, GitHub Pages serves the site directly (the old `_config.yml` is ignored).

## Local Preview

- Double-clicking `index.html` works for text, layout, and images.
- To test **local `.glb` 3D models** before pushing, serve the folder over HTTP (for example, VS Code **Live Server**, `python -m http.server 8000`, or `npx serve .`) and visit `http://localhost:8000`.
