/* Shared behaviour for every page. Project data lives in projects.js. */

const escapeHTML = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Header: background on scroll + mobile menu ---------- */

function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = header.querySelector(".nav-toggle");
  toggle?.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
  header.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      header.classList.remove("nav-open");
      toggle?.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Fade elements in as they scroll into view ---------- */

function initReveal(root = document) {
  const items = root.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Home: work grid + category filters ---------- */

function initWorkGrid() {
  const grid = document.getElementById("work-grid");
  if (!grid || typeof PROJECTS === "undefined") return;

  grid.innerHTML = PROJECTS.map(
    (p) => `
    <a class="card reveal" href="project.html?id=${encodeURIComponent(p.id)}" data-category="${escapeHTML(p.category)}">
      <div class="card-media">
        <img src="${escapeHTML(p.cover)}" alt="${escapeHTML(p.title)}" loading="lazy" decoding="async">
      </div>
      <div class="card-info">
        <div>
          <h3>${escapeHTML(p.title)}</h3>
          <p class="cat">${escapeHTML(p.category)}</p>
        </div>
        <span class="meta">${escapeHTML(p.year)}</span>
      </div>
    </a>`
  ).join("");

  const filterBar = document.getElementById("filters");
  if (filterBar) {
    const cats = ["All", ...new Set(PROJECTS.map((p) => p.category))];
    filterBar.innerHTML = cats
      .map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-filter="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
      .join("");

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      filterBar.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
      const f = btn.dataset.filter;
      grid.querySelectorAll(".card").forEach((card) => {
        card.hidden = f !== "All" && card.dataset.category !== f;
      });
    });
  }
}

/* ---------- Project page ---------- */

function initProjectPage() {
  const root = document.getElementById("project");
  if (!root || typeof PROJECTS === "undefined") return;

  const id = new URLSearchParams(location.search).get("id");
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index === -1) {
    root.innerHTML = `
      <a class="back-link" href="index.html#work">← All work</a>
      <h1>Project not found</h1>
      <p class="project-desc" style="margin-top:1rem">That project doesn't exist — head back to see all work.</p>`;
    return;
  }

  const p = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  document.title = `${p.title} — Jonah Bascombe`;

  root.innerHTML = `
    <a class="back-link" href="index.html#work">← All work</a>
    <p class="eyebrow">${escapeHTML(p.category)} · ${escapeHTML(p.year)}</p>
    <h1>${escapeHTML(p.title)}</h1>

    <dl class="project-meta">
      <div><dt class="eyebrow">Role</dt><dd>${escapeHTML(p.role)}</dd></div>
      <div><dt class="eyebrow">Tools</dt><dd>${escapeHTML(p.tools)}</dd></div>
      <div><dt class="eyebrow">Year</dt><dd>${escapeHTML(p.year)}</dd></div>
    </dl>

    <div class="project-desc">
      ${p.summary.map((t) => `<p>${escapeHTML(t)}</p>`).join("")}
    </div>

    ${p.links?.length ? `
    <div class="project-links">
      ${p.links.map((l) => `<a class="btn" href="${escapeHTML(l.url)}" target="_blank" rel="noopener">${escapeHTML(l.label)} ↗</a>`).join("")}
    </div>` : ""}

    <div class="gallery">
      ${p.images.map((item, i) => renderMedia(item, i, p)).join("")}
    </div>

    <nav class="project-nav" aria-label="More projects">
      <a href="project.html?id=${encodeURIComponent(prev.id)}"><span class="eyebrow">← Previous</span><strong>${escapeHTML(prev.title)}</strong></a>
      <a href="project.html?id=${encodeURIComponent(next.id)}"><span class="eyebrow">Next →</span><strong>${escapeHTML(next.title)}</strong></a>
    </nav>`;

  if (p.images.some((item) => item.type === "model")) loadModelViewer();
  initLightbox(root.querySelectorAll(".gallery .media-image img"));
}

/* ---------- Gallery media: image, video, 3D model, YouTube/Vimeo embed ---------- */

function renderMedia(item, i, p) {
  const type = item.type || "image";
  const alt = escapeHTML(item.alt || p.title);
  const cls = `reveal media-${type}${item.wide ? " wide" : ""}`;

  if (type === "video") {
    return `
      <figure class="${cls}">
        <video src="${escapeHTML(item.src)}"${item.poster ? ` poster="${escapeHTML(item.poster)}"` : ""}
          autoplay muted loop playsinline preload="metadata" aria-label="${alt}"></video>
      </figure>`;
  }

  if (type === "model") {
    return `
      <figure class="${cls}">
        <model-viewer src="${escapeHTML(item.src)}"${item.ios ? ` ios-src="${escapeHTML(item.ios)}"` : ""}${item.poster ? ` poster="${escapeHTML(item.poster)}"` : ""}
          alt="${alt}" camera-controls auto-rotate touch-action="pan-y" shadow-intensity="1"
          ar ar-modes="webxr scene-viewer quick-look" loading="lazy">
          <button slot="ar-button" class="btn ar-btn">View in AR</button>
        </model-viewer>
        <figcaption class="model-hint">Drag to rotate · scroll to zoom</figcaption>
      </figure>`;
  }

  if (type === "embed") {
    const src = toEmbedURL(item.url);
    if (!src) return "";
    return `
      <figure class="${cls}">
        <iframe src="${escapeHTML(src)}" title="${alt}" loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
      </figure>`;
  }

  return `
    <figure class="${cls}">
      <img src="${escapeHTML(item.src)}" alt="${alt}" loading="${i === 0 ? "eager" : "lazy"}" decoding="async">
    </figure>`;
}

/* Turn a normal YouTube or Vimeo link into its embeddable player URL. */
function toEmbedURL(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").filter(Boolean).pop();
      return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (host.endsWith("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).find((s) => /^\d+$/.test(s));
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {}
  return null;
}

/* Google's <model-viewer> — only loaded on pages that actually show a 3D model. */
function loadModelViewer() {
  if (customElements.get("model-viewer") || document.getElementById("model-viewer-lib")) return;
  const s = document.createElement("script");
  s.id = "model-viewer-lib";
  s.type = "module";
  s.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4/dist/model-viewer.min.js";
  document.head.appendChild(s);
}

/* ---------- Lightbox for gallery images ---------- */

function initLightbox(imgs) {
  if (!imgs.length) return;
  const list = [...imgs];
  let current = 0;

  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `
    <img alt="">
    <button class="lb-close" aria-label="Close">×</button>
    <button class="lb-prev" aria-label="Previous image">‹</button>
    <button class="lb-next" aria-label="Next image">›</button>`;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector("img");
  const show = (i) => {
    current = (i + list.length) % list.length;
    lbImg.src = list[current].src;
    lbImg.alt = list[current].alt;
  };
  const open = (i) => {
    show(i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  };

  list.forEach((img, i) => img.addEventListener("click", () => open(i)));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

/* ---------- Boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initWorkGrid();
  initProjectPage();
  initReveal();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
