/* ==========================================================================
   Portfolio Data — Edit this single file to customize your site!
   Using a JS file (instead of fetch("projects.json")) keeps the page working
   even when opened directly from disk (file://) without a local server.
   Note: Interactive local .glb 3D models DO require a local HTTP server or
   GitHub Pages due to browser security rules.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  name: "Tarun Addanki",
  eyebrow: "Mechanical Design · CAD · Prototyping",
  headline: "Designing functional parts, assemblies, and physical prototypes.",
  lead:
    "A curated engineering portfolio featuring CAD assemblies, renders, fabrication notes, and interactive 3D models built in Autodesk Fusion and SolidWorks.",
  availability: "Open to Opportunities",

  heroSpecs: [
    { label: "Focus", value: "Mechanical & Product Design" },
    { label: "Primary CAD", value: "Autodesk Fusion · SolidWorks" },
    { label: "Fabrication", value: "3D Printing · CNC · Sheet Metal" },
    { label: "Location", value: "Your City, State" }
  ],

  aboutTitle: "Turning concepts into manufacturable geometry.",
  aboutParagraphs: [
    "Replace this paragraph with a short introduction about your background, what kinds of problems you enjoy solving, and your approach to CAD modeling, simulation, and hands-on prototyping.",
    "Whether it is a tightly packaged enclosure, a multi-body SolidWorks assembly, or a quick 3D-printed fixture, this template lets you pair renders and build photos with interactive browser-based 3D models."
  ],

  capabilities: [
    {
      group: "CAD & Simulation",
      items: ["Autodesk Fusion", "SolidWorks", "Parametric Modeling", "Assemblies & Drawings", "FEA / Static Analysis"]
    },
    {
      group: "Manufacturing & Prototyping",
      items: ["FDM / SLA 3D Printing", "DFM / DFA", "Tolerancing (GD&T)", "Laser Cutting", "Basic Machining"]
    },
    {
      group: "Visualization & Documentation",
      items: ["Photoreal Renders", "Exploded Views", "GLB / glTF Web 3D", "BOM & Build Guides"]
    }
  ],

  contactCopy:
    "Interested in collaborating, hiring, or talking shop about CAD and fabrication? Feel free to reach out.",
  contactLinks: [
    { label: "Email Me", href: "mailto:you@example.com", primary: true },
    { label: "GitHub", href: "https://github.com/taddanki", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/", external: true }
    // Uncomment once you add assets/resume.pdf:
    // { label: "Resume (PDF)", href: "assets/resume.pdf", external: true }
  ],

  footerText: "© 2026 Tarun Addanki · Hosted on GitHub Pages"
};

/* ==========================================================================
   Projects List
   To add a new project: copy one object below, update its fields, drop your
   images into assets/images/, and (optionally) drop a .glb file into
   assets/models/ and set `modelUrl`.

   3D Model Options (pick one per project, or leave both empty):
   - modelUrl: "assets/models/your-part.glb"   (recommended self-hosted GLB)
   - embedUrl: "https://..."                   (Fusion Share / Sketchfab iframe)
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: "mounting-flange",
    code: "PRJ-01",
    title: "Machined Mounting Flange (3D Demo)",
    subtitle: "Sample project demonstrating the built-in interactive .glb 3D viewer.",
    category: "CAD & Mechanical",
    year: "2026",
    coverImage: "assets/images/project-gearbox.svg",
    coverAlt: "Isometric wireframe placeholder of a machined mounting flange assembly",
    summary:
      "Replace this sample with your own part. Includes a real local .glb file so you can preview orbit, zoom, auto-rotate, and fullscreen controls right away.",
    tags: ["SolidWorks", "GLB Demo", "CNC"],
    specs: [
      { label: "Software", value: "SolidWorks 2025" },
      { label: "Role", value: "Mechanical Design" },
      { label: "Material", value: "6061-T6 Aluminum" },
      { label: "Process", value: "3-Axis CNC Milling" }
    ],
    // Real self-contained sample model included in assets/models/
    modelUrl: "assets/models/sample-flange.glb",
    modelPoster: "assets/images/project-gearbox.svg",
    modelNote:
      "Showing the included procedural sample (assets/models/sample-flange.glb). Swap modelUrl for your own exported SolidWorks or Autodesk Fusion .glb file. Note: local .glb files require GitHub Pages or a local server (e.g. python -m http.server).",
    // Optional iframe alternative (e.g. Fusion Web Viewer share link or Sketchfab embed):
    // embedUrl: "",
    gallery: [
      {
        src: "assets/images/project-gearbox.svg",
        alt: "Isometric wireframe illustration of the mounting flange",
        caption: "Placeholder render — drop your PNG/JPG/WebP renders into assets/images/."
      },
      {
        src: "assets/images/project-bracket.svg",
        alt: "Orthographic drawing views placeholder",
        caption: "Add as many gallery images as you like: CAD views, FEA plots, and physical build photos."
      }
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "This sample card demonstrates how a project with an interactive 3D model looks on your portfolio. Click the Interactive 3D tab to inspect the included mounting flange model in the browser."
        ]
      },
      {
        heading: "How to Replace It",
        bullets: [
          "Export your part or assembly from SolidWorks or Autodesk Fusion as a .glb file (see GUIDE_3D_MODELS.md).",
          "Save it under assets/models/ and update modelUrl in data/projects.js.",
          "Replace coverImage and gallery entries with your screenshots or renders."
        ]
      }
    ],
    links: [
      // { label: "Fusion Web View", href: "https://a360.co/...", primary: true },
      // { label: "Download STEP", href: "assets/models/flange.step" }
    ]
  },
  {
    id: "topology-bracket",
    code: "PRJ-02",
    title: "Lightweight Sensor Bracket",
    subtitle: "Parametric structural bracket optimized for FDM prototyping.",
    category: "CAD & Mechanical",
    year: "2026",
    coverImage: "assets/images/project-bracket.svg",
    coverAlt: "Orthographic drafting placeholder of a structural bracket",
    summary:
      "Example project card showing how image-only entries appear alongside 3D-enabled projects while keeping the layout cohesive.",
    tags: ["Autodesk Fusion", "FEA", "3D Printing"],
    specs: [
      { label: "Software", value: "Autodesk Fusion" },
      { label: "Role", value: "CAD & Simulation" },
      { label: "Material", value: "PETG / Aluminum" },
      { label: "Weight Target", value: "< 120 g" }
    ],
    modelUrl: "",
    embedUrl: "",
    gallery: [
      {
        src: "assets/images/project-bracket.svg",
        alt: "Orthographic drafting sheet placeholder",
        caption: "Example multi-view technical drawing placeholder."
      }
    ],
    sections: [
      {
        heading: "Challenge",
        paragraphs: [
          "Describe the engineering constraints here—target load, packaging envelope, mounting pattern, or manufacturing limitations."
        ]
      },
      {
        heading: "Approach & Outcome",
        paragraphs: [
          "Summarize the design iterations, simulation checks, and final test results. Include key metrics (mass reduction, factor of safety, cycle time, cost) when you have them."
        ]
      }
    ],
    links: []
  },
  {
    id: "instrument-enclosure",
    code: "PRJ-03",
    title: "Modular Electronics Enclosure",
    subtitle: "Two-piece snap-fit housing designed for rapid assembly and serviceability.",
    category: "Prototypes",
    year: "2025",
    coverImage: "assets/images/project-enclosure.svg",
    coverAlt: "CAD wireframe placeholder of a modular electronics enclosure",
    summary:
      "Template card for physical prototypes and product housings—great for pairing bench photos with exploded assembly renders.",
    tags: ["Autodesk Fusion", "DFM", "SLA"],
    specs: [
      { label: "Software", value: "Autodesk Fusion" },
      { label: "Role", value: "Enclosure Design" },
      { label: "Fasteners", value: "M3 Heat-Set Inserts" },
      { label: "Status", value: "Prototype Built" }
    ],
    modelUrl: "",
    embedUrl: "",
    gallery: [
      {
        src: "assets/images/project-enclosure.svg",
        alt: "Exploded housing placeholder",
        caption: "Swap in an exploded render showing internal PCB standoffs and cable routing."
      }
    ],
    sections: [
      {
        heading: "Design Details",
        bullets: [
          "Draft angles and uniform wall thickness modeled for future injection molding.",
          "Integrated thermal vents and recessed faceplate for flush hardware.",
          "Tested clearances with caliper measurements across three printed revisions."
        ]
      }
    ],
    links: []
  },
  {
    id: "articulated-arm",
    code: "PRJ-04",
    title: "Articulated Camera / Tool Arm",
    subtitle: "Multi-link adjustable assembly with friction joints and internal routing.",
    category: "Assemblies",
    year: "2025",
    coverImage: "assets/images/project-arm.svg",
    coverAlt: "Schematic wireframe placeholder of an articulated mechanical arm",
    summary:
      "Template card for multi-part SolidWorks or Fusion assemblies with motion studies, exploded views, and BOM documentation.",
    tags: ["SolidWorks", "Assemblies", "Motion Study"],
    specs: [
      { label: "Software", value: "SolidWorks" },
      { label: "Parts", value: "18 Unique Components" },
      { label: "Reach", value: "420 mm" },
      { label: "Payload", value: "1.5 kg" }
    ],
    modelUrl: "",
    embedUrl: "",
    gallery: [
      {
        src: "assets/images/project-arm.svg",
        alt: "Articulated arm kinematic placeholder",
        caption: "Include kinematic diagrams, motion study stills, or real-world mounting photos."
      }
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Use this section to walk reviewers through your assembly structure, mates/joints, tolerance stack-up, and lessons learned during prototyping."
        ]
      }
    ],
    links: []
  }
];
