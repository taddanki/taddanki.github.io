# Adding 3D Models (Autodesk Fusion & SolidWorks)

This portfolio template supports **two ways** to display interactive 3D models inside any project modal:

1. **Self-hosted `.glb` file (Recommended)** — Uses Google's `<model-viewer>` web component. Fast, private, works forever on GitHub Pages, includes orbit/zoom/pan, auto-rotate, reset view, fullscreen, and mobile AR.
2. **Embedded external viewer (`embedUrl`)** — Embed an interactive link/iframe from **Autodesk Fusion Web Viewer** or **Sketchfab** if you don't want to convert files.

---

## Why `.glb`?

**GLB** is the binary version of **glTF 2.0**—often called the "JPEG of 3D." It packs geometry, appearances/colors, and textures into **one single file** that browsers render natively with hardware acceleration.

| Format | Web-Ready? | Notes |
| --- | --- | --- |
| **`.glb`** | Yes (Best) | Single self-contained file; supports PBR metals/plastics and Draco compression |
| `.gltf` | Yes | Split into JSON + `.bin` + texture files (easier to break paths on GitHub Pages) |
| `.step` / `.iges` | No | Native CAD B-Rep files; browsers cannot render them directly without heavy WASM converters |
| `.stl` | Poor for web | Huge files, no colors/materials, loses smooth appearance |
| `.f3d` / `.sldprt` | No | Proprietary CAD formats |

---

## Exporting from Autodesk Fusion

Autodesk Fusion **does not** include a built-in `.glb` / `.gltf` exporter in *File → Export*. You have three good options:

### Option A: Free Workflow via Blender (No Paid Plugins)
1. In Fusion, go to **File → Export** (or right-click the top-level component in the Browser tree → **Export**).
2. Choose **USDZ**, **FBX**, or **OBJ**.
   - **Tip:** **FBX** and **USDZ** preserve colors/appearances much better than OBJ.
3. Open **[Blender](https://www.blender.org/)** (free) and delete the default cube.
4. Go to **File → Import** and select your exported file (`.fbx`, `.usd`/`.usdz`, or `.obj`).
5. *(Optional)* Rotate or scale if needed (see [Orientation & Scale](#orientation--scale) below) and check materials.
6. Go to **File → Export → glTF 2.0 (.glb/.gltf)**.
7. In the right-hand export sidebar:
   - **Format:** `glTF Binary (.glb)`
   - **Transform:** check `+Y Up` (default)
   - **Data → Compression:** *(optional)* enable **Draco compression** to shrink large assemblies by 50–80%.
8. Save directly to `assets/models/<project>/your-project.glb`.

### Option B: Direct Export via a Fusion Add-in
Third-party add-ins on the **Autodesk App Store** add one-click `.glb` export straight inside Fusion (e.g., *ProtoTech GLTF Exporter* or *SimLab glTF Exporter*). Most are paid or trial-limited, so Option A is best for occasional portfolio updates.

### Option C: Zero-Conversion Fusion Share Link
1. In Fusion, open your design's data panel or **File → Share → Share Link**.
2. Create a **public viewer link** (e.g. `https://a360.co/...`) and optionally disable downloads if you want to keep your geometry private.
3. Add it to your project's `links` array (or test whether your share URL allows iframe embedding in `embedUrl`).

---

## Exporting from SolidWorks

### Option A: Native Extended Reality Exporter (Recommended, SolidWorks 2019+)
SolidWorks includes a built-in **Extended Reality (XR)** exporter that outputs `.glb` directly with appearances, textures, and even exploded views/animations.

1. Enable the add-in: go to **Tools → Add-ins** and check **SOLIDWORKS Extended Reality**.
   - If you don't see it listed, install the *SOLIDWORKS Extended Reality (XR)* package from the SOLIDWORKS Customer Portal (*Downloads and Updates*).
2. Open your part or assembly.
3. Go to **File → Save As**.
4. Set **Save as type** to **Extended Reality Binary (`*.glb`)**.
5. Click **Options...** to tune:
   - Tessellation / mesh quality (start with medium so the file stays lightweight)
   - Display states, exploded views, or motion studies (optional)
   - **Draco compression** (strongly recommended for assemblies)
6. Save directly to `assets/models/<project>/your-project.glb`.

### Option B: SOLIDWORKS Visualize
If you have **SOLIDWORKS Visualize**:
- Go to **File → Export → Export Project → Extended Reality** and choose **`.glb`**. This often produces cleaner PBR materials than standard CAD export.

### Option C: Free Fallback (If XR Add-in Isn't Available)
1. Go to **File → Save As** and export as **3MF** or **OBJ** (or STEP converted via [FreeCAD](https://www.freecad.org/) / Blender).
2. Open in **Blender** and go to **File → Export → glTF 2.0 (`.glb`)**.

---

## Adding the Model to Your Site

1. Drop your `.glb` file into `assets/models/<project>/` (for example, `assets/models/gearbox/gearbox.glb`).
2. Open `data/projects.js` and edit your project entry:

```js
{
  id: "planetary-gearbox",
  title: "3D-Printed Planetary Gearbox",
  // ...
  modelUrl: "assets/models/gearbox/gearbox.glb",
  modelPoster: "assets/images/gearbox/render.png", // shown while loading
  modelNote: "Drag to orbit, scroll to zoom. Exported from SolidWorks as GLB.",
  // Leave embedUrl empty when using modelUrl:
  embedUrl: ""
}
```

If you use an iframe embed instead (like **Sketchfab**):

```js
  modelUrl: "",
  embedUrl: "https://sketchfab.com/models/YOUR_MODEL_ID/embed",
  modelNote: "Hosted on Sketchfab."
```

That's it! The card automatically displays a **3D badge**, and the project modal automatically reveals the **Interactive 3D** tab.

---

## Optimization Checklist for Fast Web Loading

1. **Target file size:** Aim for **under 5–10 MB** per `.glb`.
   - GitHub enforces a **100 MB hard limit per file** and recommends keeping repositories compact.
   - **Avoid Git LFS for `.glb` files served by GitHub Pages**—GitHub Pages does not automatically serve LFS binary objects directly, so `<model-viewer>` will receive a tiny text pointer file instead of your 3D model!
2. **Simplify assemblies before exporting:**
   - Hide or suppress tiny **internal hardware** (screws, washers, threads, springs, internal PCBs) that aren't visible from the outside—threads alone can easily triple polygon count.
   - Lower tessellation/deviation slightly so curved fillets stay smooth without creating millions of triangles.
3. **Use Draco compression:**
   - `<model-viewer>` decodes Draco-compressed `.glb` files automatically with no extra setup.
   - If you already exported a `.glb` and want to shrink it further, you can compress it with the free CLI tool:
     ```bash
     npx @gltf-transform/cli optimize input.glb output.glb --compress draco
     ```
4. **Always set a `modelPoster` image:**
   - Visitors immediately see a crisp render while the `.glb` downloads in the background.
5. **Orientation & Scale:**
   - glTF uses **meters** and **`+Y` Up**. Most CAD tools use **millimeters** and **`+Z` Up**.
   - `<model-viewer>` auto-frames any size model nicely, so scale rarely breaks the camera—just check that your part sits upright instead of on its side. If it's tilted 90°, rotate it once in Blender before exporting.
6. **Protect IP / proprietary files:**
   - Remember that any `.glb` committed to a public GitHub Pages repo can be downloaded by visitors. If you're showcasing NDA or employer work, use decimated "shell-only" exports (outer housing only, no internal dimensions) or a view-only Fusion/Sketchfab link.

---

## Testing Locally

When you double-click `index.html` directly (`file://...`), the portfolio text and images will load normally, **but browsers block local `.glb` files over `file://` for security.**

To preview `.glb` 3D models on your computer before pushing to GitHub:

- **VS Code:** Install the **Live Server** extension and click **Go Live**.
- **Python (if installed):** Run this in your repo folder and open `http://localhost:8000`:
  ```bash
  python -m http.server 8000
  ```
- **Node.js (if installed):**
  ```bash
  npx serve .
  ```

Once pushed to GitHub (`main` branch), GitHub Pages serves everything over HTTPS and `<model-viewer>` loads your `.glb` files automatically.
