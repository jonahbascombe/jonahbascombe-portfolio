/*
  ============================================================
  YOUR PROJECTS
  ============================================================
  This is the only file you need to edit to add or change work.

  For each project:
    id          – short unique name, used in the URL (project.html?id=...)
    title       – project name
    year        – year finished
    category    – used by the filter buttons on the home page
    role        – what you did (e.g. "Modeling, Texturing, Lighting")
    tools       – software used
    cover       – image shown in the grid on the home page
    summary     – one or two paragraphs (array of strings) for the project page
    images      – gallery images; add `wide: true` to make one span full width

  Put your images in assets/projects/<id>/ and point the paths at them.
  Order in this list = order on the site.
*/

const PROJECTS = [
  {
    id: "neon-alley",
    title: "Neon Alley",
    year: 2026,
    category: "Environment",
    role: "Modeling, Texturing, Lighting",
    tools: "Blender, Substance Painter",
    cover: "assets/placeholder/p1.svg",
    summary: [
      "A rain-soaked back alley lit by signage and a single flickering streetlight. The goal was to tell a story through wear and light alone.",
      "Placeholder text — replace with a short write-up about your process, references, and what you learned.",
    ],
    images: [
      { src: "assets/placeholder/p1.svg", alt: "Neon Alley — main render", wide: true },
      { src: "assets/placeholder/p2.svg", alt: "Neon Alley — detail" },
      { src: "assets/placeholder/p3.svg", alt: "Neon Alley — clay render" },
    ],
  },
  {
    id: "field-recorder",
    title: "Field Recorder",
    year: 2026,
    category: "Product",
    role: "Hard-surface Modeling, Lookdev",
    tools: "Blender, Substance Painter",
    cover: "assets/placeholder/p2.svg",
    summary: [
      "A hard-surface study of a portable audio recorder, built for clean topology and close-up product shots.",
    ],
    images: [
      { src: "assets/placeholder/p2.svg", alt: "Field Recorder — hero shot", wide: true },
      { src: "assets/placeholder/p4.svg", alt: "Field Recorder — wireframe" },
      { src: "assets/placeholder/p5.svg", alt: "Field Recorder — exploded view" },
    ],
  },
  {
    id: "moss-guardian",
    title: "Moss Guardian",
    year: 2025,
    category: "Character",
    role: "Sculpting, Retopology, Texturing",
    tools: "ZBrush, Blender, Substance Painter",
    cover: "assets/placeholder/p3.svg",
    summary: [
      "A stylized forest creature, sculpted from a 2D concept and taken through to a game-ready mesh.",
    ],
    images: [
      { src: "assets/placeholder/p3.svg", alt: "Moss Guardian — beauty render", wide: true },
      { src: "assets/placeholder/p6.svg", alt: "Moss Guardian — sculpt" },
      { src: "assets/placeholder/p1.svg", alt: "Moss Guardian — topology" },
    ],
  },
  {
    id: "desert-outpost",
    title: "Desert Outpost",
    year: 2025,
    category: "Environment",
    role: "Environment Art, Lighting",
    tools: "Blender, Unreal Engine",
    cover: "assets/placeholder/p4.svg",
    summary: [
      "A modular outpost kit assembled into a late-afternoon scene in Unreal Engine.",
    ],
    images: [
      { src: "assets/placeholder/p4.svg", alt: "Desert Outpost — wide shot", wide: true },
      { src: "assets/placeholder/p5.svg", alt: "Desert Outpost — modular kit" },
      { src: "assets/placeholder/p2.svg", alt: "Desert Outpost — detail" },
    ],
  },
  {
    id: "loop-study",
    title: "Loop Study",
    year: 2025,
    category: "Motion",
    role: "Animation, Simulation, Rendering",
    tools: "Blender (Geometry Nodes)",
    cover: "assets/placeholder/p5.svg",
    summary: [
      "A series of seamless procedural loops exploring geometry nodes and simulation.",
    ],
    images: [
      { src: "assets/placeholder/p5.svg", alt: "Loop Study — frame 1", wide: true },
      { src: "assets/placeholder/p6.svg", alt: "Loop Study — frame 2" },
      { src: "assets/placeholder/p3.svg", alt: "Loop Study — frame 3" },
    ],
  },
  {
    id: "ceramics",
    title: "Ceramics",
    year: 2024,
    category: "Product",
    role: "Modeling, Shading, Lighting",
    tools: "Blender, Cycles",
    cover: "assets/placeholder/p6.svg",
    summary: [
      "A still-life series focused on material accuracy — glazes, subsurface scattering and soft studio light.",
    ],
    images: [
      { src: "assets/placeholder/p6.svg", alt: "Ceramics — still life", wide: true },
      { src: "assets/placeholder/p1.svg", alt: "Ceramics — detail" },
      { src: "assets/placeholder/p4.svg", alt: "Ceramics — material test" },
    ],
  },
];
