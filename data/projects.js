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

   3D Model Options (pick one per project, or leave empty):
   - models: [{ label: "Assembled", url: "assets/models/a.glb", poster: "...", note: "..." }, ...]
     (renders a toggle bar to switch between multiple 3D views of the same project)
   - modelUrl: "assets/models/your-part.glb"   (single self-hosted GLB)
   - embedUrl: "https://..."                   (Fusion Share / Sketchfab iframe)
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: "rc-car",
    title: "Mecanum RC Car with Robotic Arm",
    subtitle: "SolidWorks assembly with 4-wheel omnidirectional drive, Arduino electronics, sensors, and an articulated gripper arm.",
    year: "2026",
    coverImage: "assets/images/project-rc-car.svg",
    coverAlt: "Exploded isometric schematic of a Mecanum RC car with a mounted robotic arm",
    summary:
      "Multi-deck rover featuring four Mecanum wheels, 6V gearbox DC motors, ultrasonic and color sensors, and a multi-servo robotic arm. Switch between Assembled and Exploded 3D views.",
    tags: ["SolidWorks", "Robotics", "3D CAD"],
    specs: [
      { label: "Software", value: "SolidWorks / Visualize" },
      { label: "Drive System", value: "4× Mecanum + 6V DC Motors" },
      { label: "Manipulator", value: "Arm + Gripper (MG996R & 9g)" },
      { label: "Electronics", value: "Arduino · HC-SR04 · Color Sensor" }
    ],
    models: [
      {
        label: "Assembled",
        url: "assets/models/RC_Car_V1.glb",
        poster: "assets/images/project-rc-car.svg",
        note: "Assembled view exported from SolidWorks with Draco compression (2.24 MB). Drag to orbit, scroll to zoom."
      },
      {
        label: "Exploded",
        url: "assets/models/compressed_exploded_RC_CAR_V1.draco.glb",
        poster: "assets/images/project-rc-car.svg",
        note: "Exploded view exported from SolidWorks Visualize with Draco compression (2.80 MB). Drag to orbit, scroll to zoom."
      }
    ],
    gallery: [
      {
        src: "assets/images/project-rc-car.svg",
        alt: "Exploded isometric schematic of the RC car assembly",
        caption: "Placeholder illustration — replace with a SolidWorks Visualize render or build photo in assets/images/."
      }
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Full CAD assembly of a Mecanum-drive RC car topped with an articulated robotic arm and gripper. Open the Interactive 3D tab to switch between the Assembled and Exploded views directly in your browser."
        ]
      },
      {
        heading: "Key Sub-Assemblies",
        bullets: [
          "Three-tier chassis (bottom, middle, and upper plates) joined with standoffs/spacers.",
          "Four Mecanum roller wheels driven by 6V gearbox DC motors, mounting brackets, and lock-nut shafts.",
          "Multi-jointed robotic arm with shoulder joint, 3 link segments, MG996R and 9g micro servos, and gripper.",
          "Arduino controller, HC-SR04 ultrasonic sensor with mounting bracket, and color sensor."
        ]
      }
    ],
    links: []
  },
  {
    id: "topology-bracket",
    title: "Lightweight Sensor Bracket",
    subtitle: "Parametric structural bracket optimized for FDM prototyping.",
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
    title: "Modular Electronics Enclosure",
    subtitle: "Two-piece snap-fit housing designed for rapid assembly and serviceability.",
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
    title: "Articulated Camera / Tool Arm",
    subtitle: "Multi-link adjustable assembly with friction joints and internal routing.",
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
