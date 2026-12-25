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
          "PLTW Capstone prototype targeting the $20k–$100k cost barrier of commercial myoelectric hands. Engineered as a working 5-finger prosthetic hand within a $500 budget (Sep 2025 – Jun 2026)."
        ]
      },
      {
        heading: "Highlights",
        bullets: [
          "Mechanical CAD & drawings (Protheon Hand 4-23) in Autodesk Fusion: bevel-geared motor joints, ball-joint palm interface, internal wire routing, and M2×0.4 hardware.",
          "Fabricated all 3D-printed parts on a Bambu Lab X1 Carbon using DfAM for tight moving-joint tolerances.",
          "Collaborated on Arduino + MyoWare EMG firmware translating muscle signal thresholds into multi-finger grip actuation.",
          "Managed purchase orders, Gantt scheduling, and outreach brochure with e-NABLE and the Monroe Education Foundation."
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
    subtitle: "NJIT FED 101-H05: fully 3D-printed Mecanum RC car with triple dovetail rails, robotic arm, and ESP32 app control.",
    year: "Sep 2026 – Present",
    coverImage: "assets/images/rc-car/Full%20Asssembly%20(2).png",
    coverAlt: "SolidWorks Visualize render of the assembled Customizable RC Car with triple dovetail rails, Mecanum wheels, and robotic arm",
    summary:
      "Modular 3D-printed STEM rover with triple dovetail add-on rails, Mecanum wheels, robotic arm, ultrasonic/color sensors, and an ESP32 Bluetooth Android controller app.",
    tags: ["SolidWorks", "ESP32", "3D Printing"],
    specs: [
      { label: "Timeline", value: "Sep 2026 – Present" },
      { label: "Course", value: "NJIT FED 101-H05" },
      { label: "Size & Weight", value: "236 × 122 × 127 mm · 1.6 kg" },
      { label: "Prototype Cost", value: "~$166.89" },
      { label: "Battery & Run Time", value: "3S 5200 mAh LiPo · 40 min" },
      { label: "Control", value: "Maker ESP32 · Android · PS4" }
    ],
    drawingUrl: "assets/docs/rc-car/Full%20Asssembly.pdf",
    drawingNote: "SolidWorks D-size assembly drawing with 14-item BOM (desktop inline preview; use the button below on mobile or to download).",
    models: [
      {
        label: "Assembled (V1)",
        url: "assets/models/rc-car/RC_Car_V1.glb",
        poster: "assets/images/rc-car/Full%20Asssembly%20(2).png",
        note: "Earlier V1 revision exported from SolidWorks with Draco compression (2.24 MB). Drag to orbit, scroll to zoom."
      },
      {
        label: "Exploded (V1)",
        url: "assets/models/rc-car/compressed_exploded_RC_CAR_V1.draco.glb",
        poster: "assets/images/rc-car/Untitled%20Project%203.png",
        note: "Earlier V1 exploded view exported from SolidWorks Visualize with Draco compression (2.80 MB). Drag to orbit, scroll to zoom."
      }
    ],
    gallery: [
      {
        src: "assets/images/rc-car/Full%20Asssembly%20(2).png",
        alt: "SolidWorks Visualize render of the assembled Mecanum RC car with robotic arm",
        caption: "Assembled CAD render showing the triple dovetail top deck, robotic arm, Mecanum wheels, and HC-SR04 ultrasonic sensor."
      },
      {
        src: "assets/images/rc-car/Untitled%20Project%203.png",
        alt: "Exploded CAD render of the three-tier RC car assembly",
        caption: "Exploded CAD render showing the three chassis tiers, motor brackets, 6V DC motors, lock-nut shafts, spacers, Mecanum wheels, and arm."
      },
      {
        src: "assets/images/rc-car/Screenshot%202026-12-24%20212539.png",
        alt: "Assembled 3D-printed RC car prototype with robotic arm and LiPo battery",
        caption: "Fully assembled PLA prototype with fuzzy-skin Mecanum rollers, 3S 5200 mAh LiPo battery, and mounted robotic arm."
      },
      {
        src: "assets/images/rc-car/Screenshot%202026-12-24%20212505.png",
        alt: "Bench test of Maker ESP32 board and power delivery wiring on chassis",
        caption: "Bench testing the Maker ESP32 board, power delivery board, and motor wiring prior to installing wheels and the arm."
      },
      {
        src: "assets/images/rc-car/Screenshot%202026-12-24%20212609.png",
        alt: "Android Bluetooth controller app interface for MAKER-ESP32 Mecanum",
        caption: "Custom Android controller app (MAKER-ESP32 Mecanum): ultrasonic 3 in auto-stop, TCS34725 color sensor, arm servo limits, throttle, and PS4 controller mapping."
      }
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Modular, fully 3D-printed STEM RC car built for NJIT’s Fundamentals of Engineering Design (FED 101-H05). Triple dovetail rails on the top chassis let students slide and swap custom attachments—from simple phone mounts to an articulated robotic arm—using the same base kit."
        ]
      },
      {
        heading: "Design, Fabrication & Controls",
        bullets: [
          "Designed the rigid motor bracket (replacing separate lower spacers), upper dovetail chassis layer, modified arm base, and motor shaft collars in SolidWorks.",
          "3D printed in PLA (10% infill) at the NJIT Makerspace; added fuzzy skin on the Mecanum rollers to improve traction.",
          "Wired and built the Maker ESP32 firmware and Android Bluetooth app (with Google Antigravity) supporting drive/pivot, PS4 DualShock 4 input, 6V PWM safety limit, 3 in ultrasonic auto-stop, TCS34725 color readings, and arm servo limits."
        ]
      },
      {
        heading: "Testing Results & Next Steps",
        bullets: [
          "Met targets for weight (1.6 kg vs 2 kg), footprint (236 × 122 × 127 mm), run time (40 min vs 30 min), 360° pivot, ultrasonic range (12 ft), color accuracy (80%), and modular dovetails.",
          "Current limitations: PLA rollers lacked traction for full strafing and 6V motors limited payload to ~2 oz. Next iteration targets higher-torque motors, a lighter battery, wire-management channels, and TPU-exterior rollers."
        ]
      }
    ],
    links: [
      { label: "Assembly Drawing (PDF)", href: "assets/docs/rc-car/Full%20Asssembly.pdf", primary: true },
      { label: "Final Project Report (PDF)", href: "assets/docs/rc-car/Fundamentals%20of%20Engineering%20Final%20Project%20Report%20(Tadashi%20LLC.)-1.pdf" }
    ]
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
      subtitle: "Custom assistive attachment for forearm crutches.",
      year: "Nov 2026 – Present",
      coverImage: "assets/images/placeholders/project-arm.svg",
      coverAlt: "Placeholder schematic for the forearm crutch ratchet strap connector",
      summary:
        "Ratchet strap connection designed for forearm crutches. More technical details and photos coming soon.",
      tags: ["Tikkun Olam Makers", "CAD Design", "Accessibility"],
      specs: [
        { label: "Organization", value: "Tikkun Olam Makers (NJIT)" },
        { label: "Timeline", value: "Nov 2026 – Present" },
        { label: "Status", value: "Details coming soon" }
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
            "Placeholder description for the forearm crutch ratchet strap connector. Problem statement, design iterations, materials, and test results will be added here."
          ]
        }
      ],
      links: []
    }
  ]
};
