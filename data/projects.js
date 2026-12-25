/* ==========================================================================
   Portfolio Data — Edit this single file to customize your site!
   Using a JS file (instead of fetch("projects.json")) keeps the page working
   even when opened directly from disk (file://) without a local server.
   Note: Interactive local .glb 3D models DO require a local HTTP server or
   GitHub Pages due to browser security rules.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  name: "Tarun Addanki",
  eyebrow: "Mechanical Engineering · CAD · Additive Manufacturing",
  headline: "Designing functional mechanisms, CAD assemblies, and 3D-printed prototypes.",
  lead:
    "Mechanical Engineering undergraduate and Albert Dorman Honors Scholar at NJIT with hands-on experience in CAD modeling (SolidWorks, Autodesk Fusion, Onshape) and design for additive manufacturing (DfAM).",
  availability: "Seeking ME Internship",

  heroSpecs: [
    { label: "Education", value: "NJIT · B.S. Mechanical Eng. (2030)" },
    { label: "Primary CAD", value: "SolidWorks · Fusion · Onshape" },
    { label: "Fabrication", value: "DfAM · FDM Printing · Laser Cutting" },
    { label: "Location", value: "Monroe Township, NJ" }
  ],

  aboutTitle: "Turning concepts into manufacturable geometry.",
  aboutParagraphs: [
    "I am a Mechanical Engineering undergraduate and Albert Dorman Honors Scholar at the New Jersey Institute of Technology (GPA: 4.0; minors in Manufacturing Engineering Technology and Advanced Building Systems; expected May 2030).",
    "My work focuses on practical CAD design, prototyping, and design for additive manufacturing—from Project Protheon (a $500 myoelectric prosthetic hand PLTW Capstone) to the Customizable RC Car for Education and custom accessibility devices as Project Lead for Tikkun Olam Makers at NJIT.",
    "Previously, I served as Engineering Content Apprentice for 3D Design and Printing and President of the 3D Design Club (30+ students) at Monroe Township High School, mentoring students in CAD fundamentals, slicing, and FDM 3D printing."
  ],

  capabilities: [
    {
      group: "CAD & Modeling",
      items: ["SolidWorks", "Autodesk Fusion", "Onshape", "AutoCAD", "Autodesk Revit"]
    },
    {
      group: "Manufacturing & Fabrication",
      items: ["DfAM", "Bambu Studio (X1 Carbon)", "Cura", "FabLight", "CO2 Laser Cutting"]
    },
    {
      group: "Programming & Analysis",
      items: ["MATLAB", "Python", "Arduino", "Excel", "Vernier", "Google Antigravity"]
    },
    {
      group: "Tools & Software",
      items: ["Technical Documentation & Drafting", "MS Office", "Google Workspace", "Overleaf"]
    }
  ],

  contactCopy:
    "Seeking a mechanical engineering internship to contribute practical design, fabrication, and analytical problem-solving skills. Feel free to reach out anytime.",
  contactLinks: [
    { label: "Email Me", href: "mailto:tarun.addanki@yahoo.com", primary: true },
    { label: "GitHub", href: "https://github.com/taddanki", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tarunaddanki", external: true }
    // Uncomment once you add a PDF resume to assets/docs/:
    // { label: "Resume (PDF)", href: "assets/docs/resume.pdf", external: true }
  ],

  footerText: "© 2026 Tarun Addanki · Hosted on GitHub Pages"
};

/* ==========================================================================
   Projects List
   To add a new project: copy one object below, update its fields, drop your
   images into assets/images/<project>/, docs into assets/docs/<project>/,
   and (optionally) .glb files into assets/models/<project>/.

   3D Model Options (pick one per project, or leave empty):
   - models: [{ label: "Assembled", url: "assets/models/<project>/a.glb", poster: "...", note: "..." }, ...]
     (renders a toggle bar to switch between multiple 3D views of the same project)
   - modelUrl: "assets/models/<project>/your-part.glb"   (single self-hosted GLB)
   - embedUrl: "https://..."                             (Fusion Share / Sketchfab iframe)
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: "protheon",
    title: "Project Protheon — Myoelectric Prosthetic Hand",
    subtitle: "PLTW Capstone: affordable 5-finger myoelectric prosthetic hand built with EMG sensing, Arduino control, and DfAM 3D printing within a $500 budget.",
    year: "Sep 2025 – Jun 2026",
    coverImage: "assets/images/protheon/IMG_0566.JPEG",
    coverAlt: "CAD render of the Protheon prosthetic hand showing articulated fingers, thumb, and palm housing",
    summary:
      "Affordable 5-finger myoelectric prosthetic hand (“Prosthetics + Innovation”) engineered within a $500 budget using Fusion CAD, Bambu Lab X1 Carbon DfAM fabrication, Arduino, and MyoWare EMG sensors.",
    tags: ["Autodesk Fusion", "DfAM", "MyoWare / Arduino"],
    specs: [
      { label: "Timeline", value: "Sep 2025 – Jun 2026" },
      { label: "Context", value: "PLTW Capstone (Team)" },
      { label: "Budget", value: "Under $500" },
      { label: "CAD & Mfg", value: "Fusion · Bambu Lab X1 Carbon" },
      { label: "Electronics", value: "Arduino · MyoWare EMG" },
      { label: "Organizations", value: "e-NABLE · Monroe Ed. Foundation" }
    ],
    modelUrl: "",
    embedUrl: "",
    gallery: [
      {
        src: "assets/images/protheon/IMG_0566.JPEG",
        alt: "CAD render of the Protheon prosthetic hand assembly",
        caption: "Full hand CAD render showing the palm housing, thumb, and four articulated finger assemblies."
      },
      {
        src: "assets/images/protheon/IMG_0565.JPEG",
        alt: "Engineering drawing of the Protheon finger assembly dated 6/14/2026",
        caption: "Engineering drawing (Protheon Hand 4-23, Section A-A 1:1) detailing the distal/proximal links, bevel gear, ball joint, motor fitment, and wire routing."
      },
      {
        src: "assets/images/protheon/IMG_0564.JPEG",
        alt: "3D-printed bevel-geared prosthetic finger joint held in hand",
        caption: "Physical 3D-printed finger joint prototype (Bambu Lab X1 Carbon) testing bevel-gear knuckle articulation and M2 fastener fit."
      }
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Project Protheon (PLTW Capstone — “Prosthetics + Innovation: Because mobility should never be a luxury”) is an affordable, working 5-finger myoelectric prosthetic hand prototype developed from September 2025 to June 2026 within a $500 budget.",
          "Commercial myoelectric hands typically cost $20,000–$100,000, leaving many underinsured patients without access—including roughly 19,400 people under 65 in New Jersey alone seeking affordable prosthetic devices."
        ]
      },
      {
        heading: "Mechanical Design & Fabrication",
        bullets: [
          "Led mechanical design and CAD in Autodesk Fusion, producing parametric multi-finger components (bevel-geared motor joints, distal/proximal links, and ball-joint palm interface) and technical drawings.",
          "Detailed the Protheon Hand 4-23 drawing with internal cavities for motor fitment, wire routing channels, and M2×0.4 6H fasteners.",
          "Led all 3D-printed fabrication on a Bambu Lab X1 Carbon, applying Design for Additive Manufacturing (DfAM) to hold tight tolerances for moving joints and standardized hardware."
        ]
      },
      {
        heading: "Controls & Project Management",
        bullets: [
          "Collaborated on embedded control firmware using Arduino and MyoWare EMG sensors to translate muscle signal thresholds into responsive multi-finger grip actuation.",
          "Managed project purchase orders, Gantt chart scheduling, and outreach materials (including partnership brochure) with e-NABLE and the Monroe Education Foundation."
        ]
      }
    ],
    links: [
      { label: "View 3D in Autodesk Fusion", href: "https://a360.co/4fV4mFy", primary: true },
      { label: "View Brochure (PDF)", href: "assets/docs/protheon/Prosthetics%20Brochure.pdf" }
    ]
  },
  {
    id: "rc-car",
    title: "Customizable RC Car for Education",
    subtitle: "NJIT project: fully 3D-printed Mecanum RC car with a triple dovetail rail system, robotic arm, and ESP32 control.",
    year: "Sep 2026 – Present",
    coverImage: "assets/images/rc-car/project-rc-car.svg",
    coverAlt: "Exploded isometric schematic of the earlier V1 Mecanum RC car with a mounted robotic arm",
    summary:
      "Designing a customizable, fully 3D-printed RC car to encourage kids to tinker and build engineering skills—featuring Mecanum wheels, a robotic arm, triple dovetail rail add-ons, and ESP32 control.",
    tags: ["SolidWorks", "ESP32", "3D Printing"],
    specs: [
      { label: "Timeline", value: "Sep 2026 – Present" },
      { label: "Affiliation", value: "NJIT" },
      { label: "CAD & Mfg", value: "SolidWorks · Fully 3D Printed" },
      { label: "Current Control", value: "ESP32 · Google Antigravity" }
    ],
    models: [
      {
        label: "Assembled (V1)",
        url: "assets/models/rc-car/RC_Car_V1.glb",
        poster: "assets/images/rc-car/project-rc-car.svg",
        note: "Earlier V1 revision exported from SolidWorks with Draco compression (2.24 MB, Arduino/HC-SR04/color sensor layout). Drag to orbit, scroll to zoom."
      },
      {
        label: "Exploded (V1)",
        url: "assets/models/rc-car/compressed_exploded_RC_CAR_V1.draco.glb",
        poster: "assets/images/rc-car/project-rc-car.svg",
        note: "Earlier V1 exploded view exported from SolidWorks Visualize with Draco compression (2.80 MB). Drag to orbit, scroll to zoom."
      }
    ],
    gallery: [
      {
        src: "assets/images/rc-car/project-rc-car.svg",
        alt: "Exploded isometric schematic of the V1 RC car assembly",
        caption: "Placeholder illustration of the earlier V1 revision — replace with a render or build photo in assets/images/rc-car/."
      }
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Designing a customizable remote-controlled car at NJIT to encourage kids to tinker and gain hands-on engineering skills."
        ]
      },
      {
        heading: "Design & Controls",
        bullets: [
          "Fully 3D-printed design modeled in SolidWorks incorporating Mecanum wheels and an articulated robotic arm.",
          "Customizable add-on system built around a triple dovetail rail design, including the robotic arm attachment.",
          "Working with ESP32 and Google Antigravity to develop sensor, motor, and accessory control."
        ]
      },
      {
        heading: "3D Model Note (V1 Revision)",
        paragraphs: [
          "The interactive Assembled and Exploded 3D models attached here show an earlier V1 revision featuring a three-tier chassis, 4× 6V gearbox DC motors, MG996R and 9g servos, Arduino, HC-SR04 ultrasonic sensor, and color sensor."
        ]
      }
    ],
    links: []
  }
];

/* ==========================================================================
   Accessibility Devices (Tikkun Olam Makers — NJIT)
   Displayed in its own section separate from Projects.
   Each item uses the same card & modal format (supports gallery + 3D GLB).
   ========================================================================== */

window.PORTFOLIO_ACCESSIBILITY = {
  kicker: "02 / TIKKUN OLAM MAKERS · NJIT",
  title: "Accessibility Devices",
  intro:
    "As Project Lead for Tikkun Olam Makers at NJIT (Nov 2026 – Present), I lead CAD design for custom accessibility devices for the NJIT and Newark community and support events with local hospitals and organizations.",
  items: [
    {
      id: "crutch-ratchet-connector",
      title: "Forearm Crutch Ratchet Strap Connector",
      subtitle: "Custom assistive hardware designed for Tikkun Olam Makers at NJIT.",
      year: "Nov 2026 – Present",
      coverImage: "assets/images/placeholders/project-arm.svg",
      coverAlt: "Placeholder schematic for the forearm crutch ratchet strap connector",
      summary:
        "Ratchet strap connection developed for forearm crutches as part of custom accessibility device design for the NJIT and Newark community.",
      tags: ["Tikkun Olam Makers", "CAD Design", "Accessibility"],
      specs: [
        { label: "Organization", value: "Tikkun Olam Makers (NJIT)" },
        { label: "Role", value: "Project Lead" },
        { label: "Timeline", value: "Nov 2026 – Present" },
        { label: "Community", value: "NJIT & Newark, NJ" }
      ],
      modelUrl: "",
      embedUrl: "",
      gallery: [
        {
          src: "assets/images/placeholders/project-arm.svg",
          alt: "Placeholder schematic",
          caption: "Placeholder image — drop CAD renders or prototype photos into assets/images/tom/."
        }
      ],
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "Created a ratchet strap connection for forearm crutches while leading CAD design for custom accessibility devices through Tikkun Olam Makers at NJIT."
          ]
        },
        {
          heading: "Community Impact",
          bullets: [
            "Actively leading CAD design for custom accessibility devices for the NJIT and Newark community.",
            "Setting up and working events to support local hospitals and other organizations."
          ]
        }
      ],
      links: []
    }
  ]
};
