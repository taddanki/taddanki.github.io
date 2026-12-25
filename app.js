(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const accessibility = window.PORTFOLIO_ACCESSIBILITY || null;

  // State
  let activeProject = null;
  let activeImageIndex = 0;
  let activeModelIndex = 0;
  let lastFocusedElement = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function getModels(project) {
    if (Array.isArray(project.models) && project.models.length > 0) {
      return project.models.filter((m) => m && m.url && m.url.trim());
    }
    if (project.modelUrl && project.modelUrl.trim()) {
      return [
        {
          label: "3D View",
          url: project.modelUrl.trim(),
          poster: project.modelPoster || "",
          note: project.modelNote || ""
        }
      ];
    }
    return [];
  }

  function has3D(project) {
    return getModels(project).length > 0 || Boolean(project.embedUrl && project.embedUrl.trim());
  }

  function hasDrawing(project) {
    return Boolean(project.drawingUrl && project.drawingUrl.trim());
  }

  // Theme Toggle
  function initTheme() {
    const btn = $("themeToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
    });
  }

  // Populate profile config
  function renderProfile() {
    if (config.name) {
      document.title = `${config.name} — Engineering & CAD Portfolio`;
      $("brandName").textContent = config.name;
    }
    if (config.eyebrow) $("heroEyebrow").textContent = config.eyebrow;
    if (config.headline) $("heroHeadline").textContent = config.headline;
    if (config.lead) $("heroLead").textContent = config.lead;
    if (config.availability) $("availabilityText").textContent = config.availability;
    if (config.aboutTitle) $("aboutTitle").textContent = config.aboutTitle;
    if (config.contactCopy) $("contactCopy").textContent = config.contactCopy;
    if (config.footerText) $("footerCopy").textContent = config.footerText;

    // Hero spec sheet
    const heroSpecs = $("heroSpecs");
    heroSpecs.innerHTML = "";
    (config.heroSpecs || []).forEach((item) => {
      const row = createEl("div", "spec-row");
      row.appendChild(createEl("dt", "", item.label));
      row.appendChild(createEl("dd", "", item.value));
      heroSpecs.appendChild(row);
    });

    // About paragraphs
    const aboutBody = $("aboutBody");
    aboutBody.innerHTML = "";
    (config.aboutParagraphs || []).forEach((text) => {
      aboutBody.appendChild(createEl("p", "", text));
    });

    // Capabilities
    const capWrap = $("capabilityGroups");
    capWrap.innerHTML = "";
    (config.capabilities || []).forEach((group) => {
      const box = createEl("div", "capability-group");
      box.appendChild(createEl("h4", "", group.group));
      const items = createEl("div", "capability-items");
      (group.items || []).forEach((label) => {
        items.appendChild(createEl("span", "tag", label));
      });
      box.appendChild(items);
      capWrap.appendChild(box);
    });

    // Contact links
    const contactWrap = $("contactLinks");
    contactWrap.innerHTML = "";
    (config.contactLinks || []).forEach((link) => {
      const a = createEl("a", link.primary ? "btn btn-primary" : "btn btn-secondary", link.label);
      a.href = link.href;
      if (link.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      contactWrap.appendChild(a);
    });
  }

  // Build a reusable card element for both Projects and Accessibility sections
  function createProjectCard(project) {
    const card = createEl("button", "project-card");
    card.type = "button";
    card.addEventListener("click", () => openModal(project, card));

    // Media
    const media = createEl("div", "card-media");
    const img = document.createElement("img");
    img.src = project.coverImage || (project.gallery && project.gallery[0] && project.gallery[0].src) || "";
    img.alt = project.coverAlt || project.title || "Project image";
    img.loading = "lazy";
    media.appendChild(img);

    // 3D badge overlay
    if (has3D(project)) {
      const badges = createEl("div", "card-badges");
      const b3d = createEl("span", "badge-3d");
      b3d.innerHTML =
        '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg><span>3D</span>';
      badges.appendChild(b3d);
      media.appendChild(badges);
    }
    card.appendChild(media);

    // Body
    const body = createEl("div", "card-body");
    if (project.year) {
      const meta = createEl("div", "card-meta mono");
      meta.appendChild(createEl("span", "", project.year));
      body.appendChild(meta);
    }

    body.appendChild(createEl("h3", "card-title", project.title));
    if (project.summary) {
      body.appendChild(createEl("p", "card-summary", project.summary));
    }

    const footer = createEl("div", "card-footer");
    const tagRow = createEl("div", "tag-row");
    (project.tags || []).slice(0, 3).forEach((t) => {
      tagRow.appendChild(createEl("span", "tag", t));
    });
    footer.appendChild(tagRow);
    footer.appendChild(createEl("span", "card-arrow mono", "View →"));
    body.appendChild(footer);

    card.appendChild(body);
    return card;
  }

  // Project cards
  function renderProjects() {
    const grid = $("projectGrid");
    const empty = $("emptyState");
    grid.innerHTML = "";

    if (!projects.length) {
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    projects.forEach((project) => {
      grid.appendChild(createProjectCard(project));
    });
  }

  // Accessibility Devices section (Tikkun Olam Makers)
  function renderAccessibility() {
    const section = $("accessibility");
    if (!section) return;
    const items = accessibility && Array.isArray(accessibility.items) ? accessibility.items : [];
    if (!items.length) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");
    if (accessibility.kicker) $("accessibilityKicker").textContent = accessibility.kicker;
    if (accessibility.title) $("accessibilityTitle").textContent = accessibility.title;
    if (accessibility.intro) $("accessibilityIntro").textContent = accessibility.intro;

    const grid = $("accessibilityGrid");
    grid.innerHTML = "";
    items.forEach((item) => {
      grid.appendChild(createProjectCard(item));
    });
  }

  // Modal gallery
  function getGallery(project) {
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      return project.gallery;
    }
    if (project.coverImage) {
      return [{ src: project.coverImage, alt: project.coverAlt || project.title, caption: "" }];
    }
    return [];
  }

  function renderGallery() {
    const gallery = getGallery(activeProject);
    const mainImg = $("galleryMainImage");
    const caption = $("galleryCaption");
    const thumbs = $("galleryThumbs");
    const prevBtn = $("galleryPrev");
    const nextBtn = $("galleryNext");

    if (!gallery.length) {
      mainImg.src = "";
      mainImg.alt = "";
      caption.textContent = "No images added yet.";
      thumbs.innerHTML = "";
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
      return;
    }

    const current = gallery[activeImageIndex] || gallery[0];
    mainImg.src = current.src;
    mainImg.alt = current.alt || activeProject.title || "Project image";
    caption.textContent = current.caption || "";

    const showNav = gallery.length > 1;
    prevBtn.classList.toggle("hidden", !showNav);
    nextBtn.classList.toggle("hidden", !showNav);

    thumbs.innerHTML = "";
    if (showNav) {
      gallery.forEach((item, index) => {
        const btn = createEl("button", "thumb-btn" + (index === activeImageIndex ? " active" : ""));
        btn.type = "button";
        btn.setAttribute("aria-label", `View image ${index + 1}`);
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || "";
        btn.appendChild(img);
        btn.addEventListener("click", () => {
          activeImageIndex = index;
          renderGallery();
        });
        thumbs.appendChild(btn);
      });
    }
  }

  function stepGallery(delta) {
    if (!activeProject) return;
    const gallery = getGallery(activeProject);
    if (gallery.length <= 1) return;
    activeImageIndex = (activeImageIndex + delta + gallery.length) % gallery.length;
    renderGallery();
  }

  // 3D Viewer variant switcher (e.g., Assembled / Exploded)
  function renderModelVariants(project) {
    const bar = $("modelVariantBar");
    const models = getModels(project);
    bar.innerHTML = "";

    if (models.length <= 1) {
      bar.classList.add("hidden");
      return;
    }

    bar.classList.remove("hidden");
    models.forEach((m, index) => {
      const btn = createEl("button", "variant-btn" + (index === activeModelIndex ? " active" : ""), m.label || `View ${index + 1}`);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === activeModelIndex));
      btn.addEventListener("click", () => {
        if (index === activeModelIndex) return;
        activeModelIndex = index;
        renderModelVariants(project);
        mountViewer(project);
      });
      bar.appendChild(btn);
    });
  }

  // 3D Viewer mounting (lazy: only loads when user clicks the 3D tab)
  function mountViewer(project) {
    const stage = $("viewerStage");
    const toolbar = $("viewerToolbar");
    const note = $("viewerNote");
    stage.innerHTML = "";

    const models = getModels(project);
    const activeModel = models[activeModelIndex] || models[0] || null;
    const modelUrl = activeModel ? activeModel.url.trim() : "";
    const embedUrl = (project.embedUrl || "").trim();

    renderModelVariants(project);
    note.textContent = (activeModel && activeModel.note) || project.modelNote || "";

    if (modelUrl) {
      toolbar.classList.remove("hidden");
      const autoBtn = $("btnAutoRotate");
      const shouldRotate = autoBtn.getAttribute("aria-pressed") !== "false";

      const viewer = document.createElement("model-viewer");
      viewer.id = "activeModelViewer";
      viewer.setAttribute("src", modelUrl);
      viewer.setAttribute("alt", `Interactive 3D model of ${project.title}${activeModel.label ? ` (${activeModel.label})` : ""}`);
      viewer.setAttribute("camera-controls", "");
      if (shouldRotate) viewer.setAttribute("auto-rotate", "");
      viewer.setAttribute("shadow-intensity", "1");
      viewer.setAttribute("environment-image", "neutral");
      viewer.setAttribute("exposure", "1.05");
      viewer.setAttribute("interaction-prompt", "auto");
      viewer.setAttribute("ar", "");
      viewer.setAttribute("touch-action", "pan-y");
      const poster = (activeModel && activeModel.poster) || project.modelPoster;
      if (poster) {
        viewer.setAttribute("poster", poster);
      }

      // Progress indicator
      const progress = createEl("div", "viewer-progress");
      const progressLabel = createEl("span", "viewer-progress-label mono", "Loading 3D model… 0%");
      const track = createEl("div", "viewer-progress-track");
      const bar = createEl("div", "viewer-progress-bar");
      track.appendChild(bar);
      progress.appendChild(progressLabel);
      progress.appendChild(track);
      viewer.appendChild(progress);

      viewer.addEventListener("progress", (event) => {
        const pct = Math.round((event.detail.totalProgress || 0) * 100);
        bar.style.width = `${pct}%`;
        progressLabel.textContent = pct >= 100 ? "Preparing scene…" : `Loading 3D model… ${pct}%`;
        if (pct >= 100) {
          setTimeout(() => progress.classList.add("hidden"), 400);
        }
      });

      viewer.addEventListener("load", () => {
        progress.classList.add("hidden");
      });

      viewer.addEventListener("error", () => {
        const isFileProtocol = window.location.protocol === "file:";
        stage.innerHTML = "";
        const fb = createEl("div", "viewer-fallback");
        fb.appendChild(createEl("strong", "", "Could not load 3D model"));
        if (isFileProtocol) {
          fb.appendChild(
            createEl(
              "p",
              "",
              "Browsers block local .glb files when opened directly from disk (file://). It will load automatically on GitHub Pages, or preview locally with:"
            )
          );
          fb.appendChild(createEl("code", "", "python -m http.server 8000"));
        } else {
          fb.appendChild(
            createEl("p", "", "Verify that the file path exists in your repository and is a valid .glb / .gltf file.")
          );
          fb.appendChild(createEl("code", "", modelUrl));
        }
        stage.appendChild(fb);
        toolbar.classList.add("hidden");
      });

      stage.appendChild(viewer);
    } else if (embedUrl) {
      toolbar.classList.add("hidden");
      const iframe = document.createElement("iframe");
      iframe.src = embedUrl;
      iframe.title = `3D embed for ${project.title}`;
      iframe.setAttribute("allow", "fullscreen; autoplay; xr-spatial-tracking");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("loading", "lazy");
      stage.appendChild(iframe);
    } else {
      toolbar.classList.add("hidden");
      const fb = createEl("div", "viewer-fallback");
      fb.appendChild(createEl("strong", "", "No 3D model attached yet"));
      fb.appendChild(
        createEl(
          "p",
          "",
          "Export a .glb file from Autodesk Fusion or SolidWorks, save it in assets/models/, and set modelUrl or models in data/projects.js."
        )
      );
      stage.appendChild(fb);
    }
  }

  function mountDrawing(project) {
    const stage = $("drawingStage");
    const note = $("drawingNote");
    stage.innerHTML = "";
    const url = (project.drawingUrl || "").trim();
    if (!url) return;

    const iframe = document.createElement("iframe");
    iframe.src = `${url}#view=FitH`;
    iframe.title = `Engineering drawing for ${project.title}`;
    iframe.setAttribute("loading", "lazy");
    stage.appendChild(iframe);

    note.textContent =
      project.drawingNote ||
      "Inline PDF preview (desktop browsers). On mobile, use the PDF button below to open full screen.";
  }

  function setActiveTab(tab) {
    const isModel = tab === "model";
    const isDrawing = tab === "drawing";
    const isGallery = !isModel && !isDrawing;

    $("tabGallery").classList.toggle("active", isGallery);
    $("tabGallery").setAttribute("aria-selected", String(isGallery));
    $("tabModel").classList.toggle("active", isModel);
    $("tabModel").setAttribute("aria-selected", String(isModel));
    $("tabDrawing").classList.toggle("active", isDrawing);
    $("tabDrawing").setAttribute("aria-selected", String(isDrawing));

    $("panelGallery").classList.toggle("hidden", !isGallery);
    $("panelModel").classList.toggle("hidden", !isModel);
    $("panelDrawing").classList.toggle("hidden", !isDrawing);

    if (isModel && activeProject && !$("viewerStage").hasChildNodes()) {
      mountViewer(activeProject);
    }
    if (isDrawing && activeProject && !$("drawingStage").hasChildNodes()) {
      mountDrawing(activeProject);
    }
  }

  // Open / close modal
  function openModal(project, triggerEl) {
    activeProject = project;
    activeImageIndex = 0;
    activeModelIndex = 0;
    lastFocusedElement = triggerEl || document.activeElement;

    $("modalYear").textContent = project.year || "";
    $("modalTitle").textContent = project.title || "";
    $("modalSubtitle").textContent = project.subtitle || "";

    // Specs
    const specs = $("modalSpecs");
    specs.innerHTML = "";
    const specItems = project.specs || [];
    specs.classList.toggle("hidden", specItems.length === 0);
    specItems.forEach((s) => {
      const box = createEl("div", "modal-spec");
      box.appendChild(createEl("dt", "", s.label));
      box.appendChild(createEl("dd", "", s.value));
      specs.appendChild(box);
    });

    // Description sections
    const desc = $("modalDescription");
    desc.innerHTML = "";
    (project.sections || []).forEach((sec) => {
      if (sec.heading) desc.appendChild(createEl("h3", "", sec.heading));
      (sec.paragraphs || []).forEach((p) => desc.appendChild(createEl("p", "", p)));
      if (Array.isArray(sec.bullets) && sec.bullets.length) {
        const ul = createEl("ul");
        sec.bullets.forEach((b) => ul.appendChild(createEl("li", "", b)));
        desc.appendChild(ul);
      }
    });

    // Tags
    const tags = $("modalTags");
    tags.innerHTML = "";
    (project.tags || []).forEach((t) => tags.appendChild(createEl("span", "tag", t)));

    // Links
    const links = $("modalLinks");
    links.innerHTML = "";
    const linkItems = project.links || [];
    links.classList.toggle("hidden", linkItems.length === 0);
    linkItems.forEach((l) => {
      const a = createEl("a", l.primary ? "btn btn-primary" : "btn btn-secondary", l.label);
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.appendChild(a);
    });

    // Reset 3D and drawing stages and show/hide tabs
    $("viewerStage").innerHTML = "";
    $("drawingStage").innerHTML = "";
    $("drawingNote").textContent = "";
    $("modelVariantBar").innerHTML = "";
    $("modelVariantBar").classList.add("hidden");
    const autoBtn = $("btnAutoRotate");
    autoBtn.setAttribute("aria-pressed", "true");
    autoBtn.textContent = "Auto-rotate: On";

    const show3DTab = has3D(project);
    const showDrawingTab = hasDrawing(project);
    $("tabModel").classList.toggle("hidden", !show3DTab);
    $("tabDrawing").classList.toggle("hidden", !showDrawingTab);
    $("mediaTabs").classList.toggle("hidden", !show3DTab && !showDrawingTab);

    renderGallery();
    setActiveTab("gallery");

    $("projectModal").classList.remove("hidden");
    document.body.classList.add("modal-open");
    $("modalClose").focus();
  }

  function closeModal() {
    $("projectModal").classList.add("hidden");
    document.body.classList.remove("modal-open");
    $("viewerStage").innerHTML = ""; // Stop rendering WebGL context when closed
    $("drawingStage").innerHTML = "";
    activeProject = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Wire up modal & viewer controls
  function initModal() {
    $("modalClose").addEventListener("click", closeModal);
    $("projectModal").addEventListener("click", (e) => {
      if (e.target === $("projectModal")) closeModal();
    });

    $("tabGallery").addEventListener("click", () => setActiveTab("gallery"));
    $("tabModel").addEventListener("click", () => setActiveTab("model"));
    $("tabDrawing").addEventListener("click", () => setActiveTab("drawing"));

    $("galleryPrev").addEventListener("click", () => stepGallery(-1));
    $("galleryNext").addEventListener("click", () => stepGallery(1));

    $("btnAutoRotate").addEventListener("click", (e) => {
      const viewer = $("activeModelViewer");
      if (!viewer) return;
      const isRotating = viewer.hasAttribute("auto-rotate");
      if (isRotating) {
        viewer.removeAttribute("auto-rotate");
        e.currentTarget.setAttribute("aria-pressed", "false");
        e.currentTarget.textContent = "Auto-rotate: Off";
      } else {
        viewer.setAttribute("auto-rotate", "");
        e.currentTarget.setAttribute("aria-pressed", "true");
        e.currentTarget.textContent = "Auto-rotate: On";
      }
    });

    $("btnResetCamera").addEventListener("click", () => {
      const viewer = $("activeModelViewer");
      if (!viewer) return;
      if (typeof viewer.resetTurntableRotation === "function") {
        viewer.resetTurntableRotation();
      }
      viewer.cameraOrbit = "auto auto auto";
      viewer.cameraTarget = "auto auto auto";
      viewer.fieldOfView = "auto";
    });

    $("btnFullscreen").addEventListener("click", () => {
      const stage = $("viewerStage");
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!activeProject) return;
      if (e.key === "Escape") {
        closeModal();
      } else if (!$("panelGallery").classList.contains("hidden")) {
        if (e.key === "ArrowLeft") stepGallery(-1);
        if (e.key === "ArrowRight") stepGallery(1);
      }
    });
  }

  // Initialize
  initTheme();
  renderProfile();
  renderProjects();
  renderAccessibility();
  initModal();
})();
