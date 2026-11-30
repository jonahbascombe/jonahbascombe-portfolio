/*
  ============================================================
  YOUR PROJECTS
  ============================================================
  This is the only file you need to edit to add or change work.
  Order in this list = order on the site.

  For each project:
    id        – short unique name, used in the URL (project.html?id=...)
    title     – project name
    year      – year finished
    category  – one of: Modeling, Rendering, Texturing, Simulation, Virtual Production, Tools
                (the filter buttons on the home page are built from these)
    links     – optional buttons, e.g. [{ label: "GitHub", url: "https://github.com/..." }]
    role      – what you did (e.g. "Modeling, Texturing, Lighting")
    tools     – software used
    cover     – still image shown in the grid on the home page
    summary   – one or more paragraphs (array of strings)
    images    – the gallery. Each item is one of:

      { src: "x.jpg", alt: "..." }                                   image (click to enlarge)
      { type: "video", src: "x.mp4", poster: "x.jpg" }               silent autoplay loop
      { type: "model", src: "x.glb", ios: "x.usdz", poster: "x.jpg" } 3D viewer + "View in AR"
      { type: "embed", url: "https://youtu.be/..." }                 YouTube / Vimeo player

    Add `wide: true` to any item to make it span the full width.

  Put each project's files in assets/projects/<id>/ and point the paths at them.
*/

const PROJECTS = [
  {
    id: "demo-model",
    title: "Hard-surface Prop",
    year: 2026,
    category: "Modeling",
    role: "Modeling, UVs",
    tools: "Blender",
    cover: "assets/placeholder/p2.svg",
    summary: [
      "Placeholder — shows a real-time 3D model. Drag to orbit; on iPhone/iPad or Android the “View in AR” button places it in your room.",
    ],
    images: [
      { type: "model", src: "assets/placeholder/demo.glb", alt: "Hard-surface prop — 3D model", wide: true },
      { src: "assets/placeholder/p2.svg", alt: "Hard-surface prop — render" },
      { src: "assets/placeholder/p4.svg", alt: "Hard-surface prop — wireframe" },
    ],
  },
  {
    id: "demo-render",
    title: "Night Scene",
    year: 2026,
    category: "Rendering",
    role: "Lighting, Rendering",
    tools: "Blender, Cycles",
    cover: "assets/placeholder/p1.svg",
    summary: [
      "Placeholder — a render-focused project: big stills, a detail shot, and a clay pass.",
    ],
    images: [
      { src: "assets/placeholder/p1.svg", alt: "Night scene — main render", wide: true },
      { src: "assets/placeholder/p3.svg", alt: "Night scene — detail" },
      { src: "assets/placeholder/p6.svg", alt: "Night scene — clay render" },
    ],
  },
  {
    id: "demo-texturing",
    title: "Material Study",
    year: 2025,
    category: "Texturing",
    role: "Texturing, Lookdev",
    tools: "Substance Painter",
    cover: "assets/placeholder/p6.svg",
    summary: [
      "Placeholder — texturing work: final look, texture sheets / maps, and before-and-after.",
    ],
    images: [
      { src: "assets/placeholder/p6.svg", alt: "Material study — final", wide: true },
      { src: "assets/placeholder/p4.svg", alt: "Material study — base color map" },
      { src: "assets/placeholder/p2.svg", alt: "Material study — roughness map" },
    ],
  },
  {
    id: "demo-simulation",
    title: "Fluid Loop",
    year: 2025,
    category: "Simulation",
    role: "Simulation, Rendering",
    tools: "Blender",
    cover: "assets/placeholder/p5.svg",
    summary: [
      "Placeholder — simulation work shown as a silent looping video.",
    ],
    images: [
      { type: "video", src: "assets/placeholder/demo-loop.mp4", poster: "assets/placeholder/demo-loop.jpg", alt: "Fluid loop", wide: true },
      { src: "assets/placeholder/p5.svg", alt: "Fluid loop — still" },
      { src: "assets/placeholder/p3.svg", alt: "Fluid loop — setup" },
    ],
  },
  {
    id: "demo-vp",
    title: "LED Volume Shoot",
    year: 2025,
    category: "Virtual Production",
    role: "Environment, Unreal Operator",
    tools: "Unreal Engine",
    cover: "assets/placeholder/p4.svg",
    summary: [
      "Placeholder — virtual production: behind-the-scenes loop plus in-camera stills. A longer reel would go in as a YouTube/Vimeo embed.",
    ],
    images: [
      { type: "video", src: "assets/placeholder/demo-loop.mp4", poster: "assets/placeholder/demo-loop.jpg", alt: "LED volume — behind the scenes", wide: true },
      { src: "assets/placeholder/p4.svg", alt: "LED volume — in-camera frame" },
      { src: "assets/placeholder/p1.svg", alt: "LED volume — Unreal scene" },
    ],
  },
  {
    id: "demo-tool",
    title: "Blender Add-on",
    year: 2026,
    category: "Tools",
    role: "Tool design, Python",
    tools: "Blender Python API",
    cover: "assets/placeholder/p5.svg",
    summary: [
      "Placeholder — a Blender tool: what problem it solves, who it's for, and how much time it saves.",
      "Show it in action with a short screen-recording loop, then a screenshot of the UI panel.",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/jonahbascombe" },
    ],
    images: [
      { type: "video", src: "assets/placeholder/demo-loop.mp4", poster: "assets/placeholder/demo-loop.jpg", alt: "Add-on in use", wide: true },
      { src: "assets/placeholder/p5.svg", alt: "Add-on — UI panel" },
      { src: "assets/placeholder/p2.svg", alt: "Add-on — before / after" },
    ],
  },
  {
    id: "demo-character",
    title: "Creature Sculpt",
    year: 2024,
    category: "Modeling",
    role: "Sculpting, Retopology",
    tools: "ZBrush, Blender",
    cover: "assets/placeholder/p3.svg",
    summary: [
      "Placeholder — a second modeling project, image-only.",
    ],
    images: [
      { src: "assets/placeholder/p3.svg", alt: "Creature — beauty render", wide: true },
      { src: "assets/placeholder/p6.svg", alt: "Creature — sculpt" },
      { src: "assets/placeholder/p1.svg", alt: "Creature — topology" },
    ],
  },
];
