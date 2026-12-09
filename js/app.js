(function () {
  const DATA = window.SITE_DATA;
  const PUBLIC_ROUTES = ["home", "research", "projects", "about"];

  const UI = {
    nav: {
      home: "Home",
      research: "Research",
      projects: "Projects",
      about: "About"
    },
    home: {
      interestsTitle: "Research Interests",
      experienceTitle: "Research Experience",
      featuredTitle: "Selected Works",
      viewAllResearch: "All research →",
      exploreDetails: "Details",
      cvLink: "CV"
    },
    research: {
      title: "Research",
      subtitle: "Publications and ongoing manuscripts.",
      all: "All",
      paper: "Publications & Manuscripts",
      project: "Research Explorations",
      figuresBtn: "Figures",
      videoBtn: "Demo Video",
      bibtex: "BibTeX",
      paperBtn: "DOI / Paper",
      codeBtn: "Code",
      projectBtn: "Workshop / Project",
      copyBib: "Copy BibTeX",
      copied: "BibTeX copied to clipboard"
    },
    engineering: {
      title: "Projects",
      subtitle: "Custom dexterous hands, wearable RT-Thread electronics, teleoperation rigs, and interactive systems.",
      all: "All",
      embedded: "Embedded & Edge AI",
      hardware: "Custom Hardware",
      teleop: "Teleoperation",
      sensors: "Digital Human",
      games: "Game & Interactive"
    },
    about: {
      title: "About",
      subtitle: "Education, honors, research philosophy, and contact information.",
      education: "Education",
      awards: "Honors & Awards",
      vision: "Research Philosophy",
      interests: "Beyond Research",
      contact: "Contact"
    },
    cv: {
      title: "Curriculum Vitae",
      subtitle: "Bilingual academic CV in Bill Ryan format (English / 中文).",
      openBtn: "Open PDF"
    },
    videoModalKicker: "Media Preview",
    videoModalBody: "Demo media is currently being organized and will be uploaded soon.",
    openOriginal: "Open original image ↗",
    close: "Close"
  };

  let localModule = null;

  const urlCvLang = new URLSearchParams(location.search).get("cvlang");
  let state = {
    theme: localStorage.getItem("site_theme") || "light",
    route: "home",
    researchFilter: "all",
    engFilter: "all",
    cvLang: urlCvLang === "zh" ? "zh" : "en",
    showLocalDrafts: localStorage.getItem("show_local_drafts") === "1"
  };

  const t = (obj) => {
    if (obj == null) return "";
    return typeof obj === "string" ? obj : (obj.en || "");
  };

  const appEl = document.getElementById("app");
  const navEl = document.getElementById("nav-links");
  const mobileNav = document.getElementById("mobile-nav");
  const themeBtn = document.getElementById("theme-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalClose = document.getElementById("modal-close");
  const toastEl = document.getElementById("toast");

  function getActiveRoutes() {
    if (localModule && state.showLocalDrafts) {
      return ["home", "research", "projects", ...localModule.routes, "about"];
    }
    return PUBLIC_ROUTES;
  }

  function getNavLabel(route) {
    if (UI.nav[route]) return UI.nav[route];
    if (localModule && localModule.ui && localModule.ui.en && localModule.ui.en.nav[route]) {
      return localModule.ui.en.nav[route];
    }
    return route;
  }

  function isLocalRoute(route) {
    return Boolean(localModule && localModule.routes.includes(route));
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("site_theme", state.theme);
  }

  function applyChrome() {
    document.documentElement.lang = "en";
    document.title = `${DATA.profile.name} — ${getNavLabel(state.route)}`;
    document.getElementById("brand-name").textContent = "Welcome!";

    const routes = getActiveRoutes();
    navEl.innerHTML = routes.map((r) => `
      <a href="#${r}" class="nav-link ${r === state.route ? "active" : ""}" data-route="${r}">${getNavLabel(r)}${isLocalRoute(r) ? '<span class="nav-local-tag">L</span>' : ""}</a>
    `).join("");
    mobileNav.innerHTML = routes.map((r) => `
      <a href="#${r}" class="mobile-nav-link ${r === state.route ? "active" : ""}" data-route="${r}">${getNavLabel(r)}</a>
    `).join("");

    document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${DATA.profile.name}`;
    document.getElementById("footer-note").textContent = DATA.profile.affiliation;

    const localBtnHtml = localModule
      ? `<button type="button" class="local-toggle-btn" id="local-drafts-toggle">${state.showLocalDrafts ? localModule.ui.en.toggleHide : localModule.ui.en.toggleShow}</button>`
      : "";

    document.getElementById("footer-links").innerHTML = `
      ${localBtnHtml}
      <a href="mailto:${DATA.profile.email}">Email</a>
      <a href="${DATA.profile.github}" target="_blank" rel="noopener">GitHub</a>
      <a href="${DATA.profile.scholar}" target="_blank" rel="noopener">Google Scholar</a>
      <a href="${DATA.profile.cvPdfPath}" download="Yirui_Yuan_CV_EN.pdf">CV (EN)</a>
      <a href="${DATA.profile.cvPdfPathZh}" download="Yirui_Yuan_CV_CN.pdf">CV (CN)</a>
    `;

    const toggleBtn = document.getElementById("local-drafts-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        state.showLocalDrafts = !state.showLocalDrafts;
        localStorage.setItem("show_local_drafts", state.showLocalDrafts ? "1" : "0");
        if (!state.showLocalDrafts && isLocalRoute(state.route)) {
          location.hash = "#home";
          return;
        }
        render();
      });
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function openModal({ kicker, title, bodyHtml, footerHtml }) {
    modalKicker.textContent = kicker || "";
    modalTitle.textContent = title || "";
    modalBody.innerHTML = bodyHtml || "";
    modalFooter.innerHTML = footerHtml || `<button class="cv-btn" type="button" data-close-modal>${UI.close}</button>`;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    modalBody.innerHTML = "";
  }

  function formatAuthors(str) {
    return str
      .replace("Yirui Yuan*", "<strong>Yirui Yuan*</strong>")
      .replace(/Yirui Yuan(?!\*)/g, "<strong>Yirui Yuan</strong>");
  }

  /* ========================================================================
   * PUBLIC VIEW RENDERERS
   * ======================================================================== */
  function renderRobotArmSvg() {
    return `
      <div class="hero-robot-ceiling" id="hero-robot-arm" role="button" tabindex="0" title="RealMan RM65 + HASP (4+4+3) — Click to wave" aria-label="Ceiling-mounted RealMan RM65 robotic arm with HASP asymmetric hand waving. Click to wave.">
        <svg class="rm65-svg" viewBox="0 0 210 96" width="210" height="96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Ceiling-Mounted RM65 Base (bolted flush to navbar hairline y=0) -->
          <rect x="46" y="0" width="34" height="5.5" rx="1.2" class="rm-joint-dark" />
          <rect x="53" y="5" width="20" height="17" rx="2.5" class="rm-link" />
          <rect x="52" y="11" width="22" height="3.8" rx="1" class="rm-joint-dark" />
          <line x1="56" y1="12.9" x2="70" y2="12.9" class="rm-ring-accent" stroke-width="0.9" />

          <!-- Shoulder Joint & Upper Arm (Inverted Kinematic Chain Level 1) -->
          <g class="rm65-shoulder">
            <!-- Upper Arm Tube: (63,23) -> (49,60) -->
            <line x1="63" y1="23" x2="49" y2="60" class="rm-link-outline" stroke-width="11.5" stroke-linecap="round" />
            <line x1="63" y1="23" x2="49" y2="60" class="rm-link-core" stroke-width="9" stroke-linecap="round" />
            <!-- RM65 signature dark bands -->
            <line x1="59.4" y1="32.5" x2="57.6" y2="37.2" class="rm-band" stroke-width="10.8" />
            <line x1="54.2" y1="46.2" x2="52.4" y2="50.9" class="rm-band" stroke-width="10.8" />

            <!-- Shoulder Joint Cap -->
            <circle cx="63" cy="23" r="8.2" class="rm-link" />
            <circle cx="63" cy="23" r="5.2" class="rm-joint-dark" />
            <circle cx="63" cy="23" r="2" class="rm-led" />

            <!-- Elbow Joint & Forearm (Kinematic Chain Level 2) -->
            <g class="rm65-elbow">
              <!-- Forearm Tube: (49,60) -> (106,65) -->
              <line x1="49" y1="60" x2="106" y2="65" class="rm-link-outline" stroke-width="10" stroke-linecap="round" />
              <line x1="49" y1="60" x2="106" y2="65" class="rm-link-core" stroke-width="7.6" stroke-linecap="round" />
              <!-- RM65 forearm dark bands -->
              <line x1="63" y1="61.2" x2="67.5" y2="61.6" class="rm-band" stroke-width="9.4" />
              <line x1="91" y1="63.7" x2="95.5" y2="64.1" class="rm-band" stroke-width="9.4" />

              <!-- Elbow Joint Cap -->
              <circle cx="49" cy="60" r="7.4" class="rm-link" />
              <circle cx="49" cy="60" r="4.6" class="rm-joint-dark" />
              <circle cx="49" cy="60" r="1.7" class="rm-ring-accent-fill" />

              <!-- Wrist Joint & HASP (4+4+3) Asymmetric Hand (Kinematic Chain Level 3) -->
              <g class="rm65-wrist">
                <!-- Wrist stem & flange -->
                <line x1="106" y1="65" x2="122" y2="56" class="rm-link-outline" stroke-width="7.8" stroke-linecap="round" />
                <line x1="106" y1="65" x2="122" y2="56" class="rm-link-core" stroke-width="5.6" stroke-linecap="round" />
                <circle cx="106" cy="65" r="6" class="rm-link" />
                <circle cx="106" cy="65" r="3.6" class="rm-joint-dark" />
                <circle cx="106" cy="65" r="1.4" class="rm-led" />

                <!-- HASP (4+4+3) Asymmetric Hand -->
                <g class="hasp-hand">
                  <!-- Palm housing -->
                  <path d="M119 59 L136 62 L141 47 L123 45 Z" class="hasp-shell" stroke-linejoin="round" />
                  <line x1="125" y1="55.5" x2="134.5" y2="57" class="rm-detail" stroke-width="0.9" stroke-linecap="round" />
                  <line x1="126.5" y1="51" x2="136" y2="52.5" class="rm-detail" stroke-width="0.9" stroke-linecap="round" />

                  <!-- 1) Independent 4-DoF Thumb -->
                  <g class="hasp-thumb">
                    <path d="M121 52 L111 45 L106 36" class="hasp-digit-outline" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M121 52 L111 45 L106 36" class="hasp-digit-core" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" />
                    <circle cx="111" cy="45" r="1.3" class="rm-joint-dark" />
                    <circle cx="106" cy="36" r="1.8" class="hasp-tpu" />
                  </g>

                  <!-- 2) Independent 4-DoF Index Finger -->
                  <g class="hasp-index">
                    <path d="M126 45 L126 34.5 L128 26" class="hasp-digit-outline" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M126 45 L126 34.5 L128 26" class="hasp-digit-core" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" />
                    <circle cx="126" cy="34.5" r="1.2" class="rm-joint-dark" />
                    <circle cx="128" cy="26" r="1.7" class="hasp-tpu" />
                  </g>

                  <!-- 3) Wide 3-DoF Active Support Plate -->
                  <g class="hasp-plate">
                    <path d="M132 46 L143.5 47.5 L147 33.5 C147.4 31.7 146.1 30.1 144.3 29.9 L136.5 29 C134.8 28.8 133.2 30.1 133 31.8 Z" class="hasp-plate-body" stroke-linejoin="round" />
                    <line x1="133.5" y1="37" x2="145.3" y2="38.2" class="rm-detail" stroke-width="0.95" />
                    <rect x="135.5" y="31.5" width="8" height="3.4" rx="1.2" transform="rotate(6 139.5 33.2)" class="hasp-tpu" />
                  </g>
                </g>

                <!-- Motion Wave Arcs -->
                <g class="rm65-wave-arcs">
                  <path d="M153 31 C157.5 34.5 159 40.5 157.2 46.5" class="rm-arc" stroke-width="1.3" stroke-linecap="round" />
                  <path d="M159 28.5 C165 33.5 166.5 41.5 164 49" class="rm-arc rm-arc-outer" stroke-width="1.1" stroke-linecap="round" />
                </g>
              </g>
            </g>
          </g>
        </svg>
        <span class="robot-wave-tag" id="robot-status-text">RM65 · HASP</span>
      </div>
    `;
  }

  function renderHome() {
    const p = DATA.profile;
    const u = UI.home;
    return `
      <div class="page-enter">
        <section class="hero">
          ${renderRobotArmSvg()}
          <div>
            <h1 class="hero-name">${p.name}</h1>
            <p class="hero-role">${p.role}</p>
            ${p.bio.map((paragraph) => `<p class="hero-bio">${paragraph}</p>`).join("")}
            <div class="inline-links">
              <a href="mailto:${p.email}">Email</a>
              <span class="sep">/</span>
              <a href="${p.github}" target="_blank" rel="noopener">GitHub</a>
              <span class="sep">/</span>
              <a href="${p.scholar}" target="_blank" rel="noopener">Google Scholar</a>
              <span class="sep">/</span>
              <a href="${p.cvPdfPath}" download="Yirui_Yuan_CV_EN.pdf">CV (EN)</a>
              <span class="sep">/</span>
              <a href="${p.cvPdfPathZh}" download="Yirui_Yuan_CV_CN.pdf">CV (CN)</a>
            </div>
          </div>
          <img class="hero-avatar" src="${p.avatar}" alt="${p.name}" />
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">${u.interestsTitle}</h2>
          </div>
          <ul class="interests-list">
            ${p.interests.map((item) => `
              <li><strong>${item.title}</strong> — ${item.desc}</li>
            `).join("")}
          </ul>
        </section>

        ${p.researchExperience && p.researchExperience.length ? `
        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">${u.experienceTitle}</h2>
          </div>
          <div class="exp-list">
            ${p.researchExperience.map((exp) => `
              <div class="exp-card">
                ${exp.logo ? `<img class="exp-logo" src="${exp.logo}" alt="${exp.institution}" />` : ""}
                <div class="exp-body">
                  <div class="exp-inst">${exp.institution} · <a href="${exp.labUrl}" target="_blank" rel="noopener">${exp.lab}</a></div>
                  <div class="exp-period">${exp.period}</div>
                  <div class="exp-role">${exp.rolePrefix} <a class="exp-advisor" href="${exp.advisorUrl}" target="_blank" rel="noopener">${exp.advisor}</a></div>
                  <div class="exp-desc">${exp.desc}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
        ` : ""}

        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">${u.featuredTitle}</h2>
            <a class="section-link" href="#research">${u.viewAllResearch}</a>
          </div>
          <div class="entry-list">
            ${DATA.featuredWorks.map((w) => `
              <article class="entry-row">
                <div class="thumb-box ${w.thumbFit === "contain" ? "contain" : ""}" data-featured-media="${w.id}" role="button" tabindex="0">
                  <img src="${w.thumb}" alt="${w.title}" loading="lazy"${w.thumbSize ? ` width="${w.thumbSize.width}" height="${w.thumbSize.height}"` : ""} />
                  ${w.video ? '<span class="thumb-badge">▶ Video</span>' : ""}
                </div>
                <div>
                  <div class="entry-meta-line" style="margin-bottom:4px;">
                    <span class="venue-tag">${w.badge}</span>
                    <span>${w.role}</span>
                  </div>
                  <h3 class="entry-title">${w.title}</h3>
                  <p class="entry-desc">${w.summary}</p>
                  <div class="entry-meta-line">
                    <span>${w.tags.join(" · ")}</span>
                    <span>·</span>
                    <a href="#${w.route}">${u.exploreDetails} →</a>
                  </div>
                </div>
              </article>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderResearch() {
    const u = UI.research;
    const hasMultipleCategories = new Set(DATA.research.map((item) => item.category)).size > 1;
    const activeFilter = hasMultipleCategories ? state.researchFilter : "all";
    const items = DATA.research.filter((item) =>
      activeFilter === "all" ? true : item.category === activeFilter
    );

    return `
      <div class="page-enter">
        <div class="page-header">
          <h1 class="page-title">${u.title}</h1>
          <p class="page-subtitle">${u.subtitle}</p>
        </div>

        ${hasMultipleCategories ? `
          <div class="filter-bar">
            ${["all", "paper", "project"].map((f) => `
              <button class="filter-btn ${state.researchFilter === f ? "active" : ""}" data-research-filter="${f}" type="button">
                ${u[f]}
              </button>
            `).join("")}
          </div>
        ` : ""}

        <div class="entry-list">
          ${items.map((item) => `
            <article class="research-item">
              ${item.thumb ? `
                <div class="thumb-box ${item.thumbFit === "contain" ? "contain" : ""}" data-video-id="${item.id}" role="button" tabindex="0">
                  <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
                  <span class="thumb-badge">${item.video ? "▶ Video" : (item.gallery && item.gallery.length > 1 ? `${item.gallery.length} Figs` : "Figure")}</span>
                </div>
              ` : `
                <div class="media-placeholder" data-video-id="${item.id}" role="button" tabindex="0">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <circle cx="9" cy="10" r="1.5"></circle>
                    <path d="M21 16l-5-5-6 6-3-3-4 4"></path>
                  </svg>
                  <span>${item.videoLabel}</span>
                </div>
              `}
              <div>
                <div class="entry-meta-line" style="margin-bottom:4px;">
                  <span class="venue-tag">${item.badge}</span>
                  <span>${item.venue}</span>
                </div>
                <h2 class="entry-title">${item.title}</h2>
                <p class="entry-authors">${formatAuthors(item.authors)}</p>
                <p class="entry-desc">${item.desc}</p>
                <div class="entry-meta-line">
                  ${item.video ? `<button class="text-action" type="button" data-video-id="${item.id}">[▶ ${item.videoLabel || u.videoBtn}]</button>` : ""}
                  ${!item.video && item.gallery && item.gallery.length ? `<button class="text-action" type="button" data-video-id="${item.id}">[${u.figuresBtn}]</button>` : ""}
                  ${item.links && item.links.project ? `<a class="text-action" href="${item.links.project}" target="_blank" rel="noopener">[${u.projectBtn}]</a>` : ""}
                  ${item.links && item.links.paper ? `<a class="text-action" href="${item.links.paper}" target="_blank" rel="noopener">[${u.paperBtn}]</a>` : ""}
                  ${item.links && item.links.code ? `<a class="text-action" href="${item.links.code}" target="_blank" rel="noopener">[${u.codeBtn}]</a>` : ""}
                  ${item.bibtex ? `<button class="text-action" type="button" data-bib-id="${item.id}">[${u.bibtex}]</button>` : ""}
                  ${item.statusNote ? `<span class="status-pill">· ${item.statusNote}</span>` : ""}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderEngineering() {
    const u = UI.engineering;
    const items = DATA.engineering;

    return `
      <div class="page-enter">
        <div class="page-header">
          <h1 class="page-title">${u.title}</h1>
          <p class="page-subtitle">${u.subtitle}</p>
        </div>

        <div class="entry-list">
          ${items.map((item) => `
            <article class="eng-item">
              <div class="eng-head">
                <h2 class="entry-title" style="margin:0;">${item.title}</h2>
                <span class="venue-tag">${item.badge}</span>
              </div>
              <p class="entry-desc" style="margin:6px 0 0;">${item.desc}</p>
              <div class="spec-grid-clean">
                ${item.specs.map((s) => `<div><strong>${s.label}:</strong>${s.val}</div>`).join("")}
              </div>
              ${item.images && item.images.length ? `
                <div class="media-strip">
                  ${item.images.map((im, idx) => `
                    <div class="thumb-box ${im.fit === "contain" || im.src.includes("hasp_") ? "contain" : ""}" data-eng-gallery="${item.id}" data-eng-idx="${idx}" role="button" tabindex="0">
                      <img src="${im.src}" alt="${im.caption}" loading="lazy" />
                    </div>
                  `).join("")}
                </div>
              ` : ""}
              ${item.videos && item.videos.length ? `
                <div class="entry-meta-line" style="margin-top:12px;">
                  ${item.videos.map((v) => `
                    <button class="text-action" type="button" data-play-video="${v.src}" data-play-title="${v.label}">[▶ ${v.label}]</button>
                  `).join("")}
                </div>
              ` : ""}
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderAbout() {
    const u = UI.about;
    const a = DATA.about;
    const p = DATA.profile;

    return `
      <div class="page-enter">
        <div class="page-header">
          <h1 class="page-title">${u.title}</h1>
          <p class="page-subtitle">${u.subtitle}</p>
        </div>

        <section class="about-section">
          <h2>${u.education}</h2>
          ${a.education.map((ed) => `
            <div class="edu-item">
              <div>
                <strong>${ed.school}</strong>
                <div class="edu-sub">${ed.degree}</div>
              </div>
              <span class="entry-year">${ed.period}</span>
            </div>
          `).join("")}
        </section>

        ${a.awards && a.awards.length ? `
        <section class="about-section">
          <h2>${u.awards}</h2>
          ${a.awards.map((aw) => `
            <div class="edu-item">
              <div>${aw.title}</div>
              <span class="entry-year">${aw.date}</span>
            </div>
          `).join("")}
        </section>
        ` : ""}

        <section class="about-section">
          <h2>${u.vision}</h2>
          <p style="margin:0;color:var(--text-secondary);max-width:66ch;">${a.vision}</p>
        </section>

        <section class="about-section">
          <h2>${u.interests}</h2>
          <p style="margin:0;color:var(--text-secondary);">${a.personalInterests.join(" · ")}</p>
        </section>

        <section class="about-section">
          <h2>${u.contact}</h2>
          <p style="margin:0;color:var(--text-secondary);">
            Email: <a href="mailto:${p.email}">${p.email}</a><br/>
            GitHub: <a href="${p.github}" target="_blank" rel="noopener">${p.github}</a><br/>
            Google Scholar: <a href="${p.scholar}" target="_blank" rel="noopener">scholar.google.com/citations?user=tiz6QhsAAAAJ</a>
          </p>
        </section>
      </div>
    `;
  }

  function renderCV() {
    const u = UI.cv;
    const p = DATA.profile;
    const isZh = state.cvLang === "zh" && DATA.cvZh;
    const cv = isZh ? DATA.cvZh : DATA.cv;
    const pdfHref = isZh ? (p.cvPdfPathZh || p.cvPdfPath) : p.cvPdfPath;
    const displayName = isZh ? cv.name : p.name;
    const displayTagline = isZh ? cv.tagline : p.role;
    const displayLocation = isZh ? cv.location : p.location;
    const sec = isZh ? cv.sections : {
      education: "Education",
      publications: "Publications & Manuscripts",
      projects: "Selected Engineering & Research Projects",
      awards: "Honors & Awards",
      skills: "Technical Skills"
    };
    const icons = {
      mail: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
      github: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0112 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0022 12.26C22 6.58 17.52 2 12 2z"/></svg>',
      pin: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
      edu: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 10l10-5 10 5-10 5-10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
      pub: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
      proj: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      award: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5"/></svg>',
      skills: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 00-5.4 5.4l-5.6 5.6a1.5 1.5 0 002.1 2.1l5.6-5.6a4 4 0 005.4-5.4l-2.1 2.1-2.1-2.1 2.1-2.1z"/></svg>'
    };

    return `
      <div class="page-enter">
        <div class="page-header">
          <h1 class="page-title">${u.title}</h1>
          <p class="page-subtitle">${u.subtitle}</p>
        </div>

        <div class="cv-toolbar">
          <div class="cv-lang-switch" role="group" aria-label="CV Language">
            <button type="button" class="cv-lang-btn ${!isZh ? "active" : ""}" data-cv-lang="en">English</button>
            <button type="button" class="cv-lang-btn ${isZh ? "active" : ""}" data-cv-lang="zh">中文</button>
          </div>
          <a class="cv-btn primary" href="${pdfHref}" target="_blank" rel="noopener">${isZh ? "打开 PDF" : u.openBtn}</a>
        </div>

        <section class="cv-sheet cv-billryan ${isZh ? "cv-zh" : ""}">
          <header class="br-header">
            <div class="br-header-main">
              <h2 class="br-name">${displayName}</h2>
              <div class="br-tagline">${displayTagline}</div>
              <div class="br-contact-row">
                <a href="mailto:${p.email}">${icons.mail}<span>${p.email}</span></a>
                <a href="${p.github}" target="_blank" rel="noopener">${icons.github}<span>${p.github.replace("https://", "")}</span></a>
                <span>${icons.pin}<span>${displayLocation}</span></span>
              </div>
              <p class="br-summary">${cv.summary}</p>
            </div>
            ${p.cvPhoto ? `
              <div class="br-photo-wrap">
                <img class="br-photo" src="${p.cvPhoto}" alt="${displayName} ID Photo" />
              </div>
            ` : ""}
          </header>

          <div class="br-section">
            <h3 class="br-section-title">${icons.edu}<span>${sec.education}</span></h3>
            ${cv.education.map((e) => `
              <div class="br-entry">
                <div class="br-entry-head">
                  <span class="br-entry-title">${e.title}</span>
                  <span class="br-entry-date">${e.date}</span>
                </div>
                <ul class="br-bullets">
                  <li>${e.subtitle}</li>
                </ul>
              </div>
            `).join("")}
          </div>

          <div class="br-section">
            <h3 class="br-section-title">${icons.pub}<span>${sec.publications}</span></h3>
            ${cv.publications.map((pub) => `
              <div class="br-entry">
                <div class="br-entry-head">
                  <span class="br-entry-title">${pub.title}</span>
                  <span class="br-entry-date">${pub.date}</span>
                </div>
                <p class="br-entry-sub">${formatAuthors(pub.subtitle)}</p>
                ${pub.tldr ? `<ul class="br-bullets"><li><strong>TL;DR:</strong> ${pub.tldr}</li></ul>` : ""}
              </div>
            `).join("")}
          </div>

          <div class="br-section">
            <h3 class="br-section-title">${icons.proj}<span>${sec.projects}</span></h3>
            ${cv.projects.map((proj) => `
              <div class="br-entry">
                <div class="br-entry-head">
                  <span class="br-entry-title">${proj.title}</span>
                  <span class="br-entry-date">${proj.date}</span>
                </div>
                <ul class="br-bullets">
                  <li>${proj.subtitle}</li>
                </ul>
              </div>
            `).join("")}
          </div>

          ${cv.awards && cv.awards.length ? `
          <div class="br-section">
            <h3 class="br-section-title">${icons.award}<span>${sec.awards}</span></h3>
            <ul class="br-award-list">
              ${cv.awards.map((aw) => `
                <li>
                  <span>${aw.title}</span>
                  <span class="br-entry-date">${aw.date}</span>
                </li>
              `).join("")}
            </ul>
          </div>
          ` : ""}

          <div class="br-section">
            <h3 class="br-section-title">${icons.skills}<span>${sec.skills}</span></h3>
            <ul class="br-bullets br-skills-list">
              ${cv.skills.map((sk) => `
                <li><strong>${sk.label}${isZh ? "：" : ":"}</strong> ${sk.value}</li>
              `).join("")}
            </ul>
          </div>
        </section>
      </div>
    `;
  }

  function openGalleryModal({ kicker, title, gallery, initialIdx = 0, videoSrc = "" }) {
    const active = gallery && gallery[initialIdx] ? gallery[initialIdx] : null;
    let body = "";
    if (videoSrc) {
      body += `<video class="video-player" src="${videoSrc}" controls autoplay muted playsinline></video>`;
    } else if (active) {
      body += `
        <img class="lightbox-img" id="modal-main-img" src="${active.src}" alt="${t(active.caption)}" />
        <p class="lightbox-caption" id="modal-main-cap">${t(active.caption)} · <a id="modal-orig-link" href="${active.src}" target="_blank" rel="noopener">${UI.openOriginal}</a></p>
      `;
    }
    if (gallery && gallery.length > 1) {
      body += `
        <div class="modal-gallery" id="modal-thumbs">
          ${gallery.map((g, i) => `
            <figure class="${!videoSrc && i === initialIdx ? "active" : ""}" data-gal-idx="${i}">
              <img src="${g.src}" alt="${t(g.caption)}" />
              <figcaption>${t(g.caption)}</figcaption>
            </figure>
          `).join("")}
        </div>
      `;
    }
    openModal({ kicker, title, bodyHtml: body });

    if (gallery && gallery.length > 1) {
      document.querySelectorAll("#modal-thumbs figure").forEach((fig) => {
        fig.addEventListener("click", () => {
          const idx = Number(fig.getAttribute("data-gal-idx"));
          const g = gallery[idx];
          if (!g) return;
          const mainImg = document.getElementById("modal-main-img");
          const mainCap = document.getElementById("modal-main-cap");
          if (mainImg && mainCap) {
            mainImg.src = g.src;
            mainImg.alt = t(g.caption);
            mainCap.innerHTML = `${t(g.caption)} · <a href="${g.src}" target="_blank" rel="noopener">${UI.openOriginal}</a>`;
            document.querySelectorAll("#modal-thumbs figure").forEach((f) => f.classList.remove("active"));
            fig.classList.add("active");
          } else {
            openGalleryModal({ kicker, title, gallery, initialIdx: idx, videoSrc: "" });
          }
        });
      });
    }
  }

  function render() {
    applyChrome();
    const views = {
      home: renderHome,
      research: renderResearch,
      projects: renderEngineering,
      about: renderAbout,
      cv: renderCV
    };
    if (localModule && localModule.views[state.route] && state.showLocalDrafts) {
      appEl.innerHTML = localModule.views[state.route]({ lang: "en", t, openModal, rerender: render });
    } else {
      appEl.innerHTML = (views[state.route] || renderHome)();
    }
    bindViewEvents();
  }

  function bindViewEvents() {
    if (localModule && localModule.bindEvents && isLocalRoute(state.route)) {
      localModule.bindEvents({ lang: "en", t, openModal, rerender: render });
    }

    const heroImg = document.querySelector(".hero-avatar");
    if (heroImg) {
      heroImg.addEventListener("click", () => {
        openModal({
          kicker: DATA.profile.affiliation,
          title: DATA.profile.name,
          bodyHtml: `<img class="lightbox-img" src="${DATA.profile.avatar}" alt="${DATA.profile.name}" />`
        });
      });
    }

    const robotArm = document.getElementById("hero-robot-arm");
    if (robotArm) {
      const statusEl = document.getElementById("robot-status-text");
      const triggerWave = () => {
        robotArm.classList.remove("is-waving");
        void robotArm.offsetWidth;
        robotArm.classList.add("is-waving");
        if (statusEl) statusEl.textContent = "Hi!";
        clearTimeout(robotArm._waveTimer);
        robotArm._waveTimer = setTimeout(() => {
          robotArm.classList.remove("is-waving");
          if (statusEl) statusEl.textContent = "RM65 · HASP";
        }, 1600);
      };
      robotArm.addEventListener("click", triggerWave);
      robotArm.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerWave();
        }
      });
    }

    const cvPhoto = document.querySelector(".br-photo");
    if (cvPhoto) {
      cvPhoto.addEventListener("click", () => {
        openGalleryModal({
          kicker: "Curriculum Vitae",
          title: DATA.profile.name,
          gallery: [{ src: DATA.profile.cvPhoto, caption: DATA.profile.name }],
          initialIdx: 0
        });
      });
    }

    document.querySelectorAll("[data-research-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.researchFilter = btn.getAttribute("data-research-filter");
        render();
      });
    });

    document.querySelectorAll("[data-eng-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.engFilter = btn.getAttribute("data-eng-filter");
        render();
      });
    });

    document.querySelectorAll("[data-bib-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = DATA.research.find((r) => r.id === btn.getAttribute("data-bib-id"));
        if (!item) return;
        openModal({
          kicker: `${item.badge} · BibTeX`,
          title: item.title,
          bodyHtml: `<pre>${item.bibtex}</pre>`,
          footerHtml: `
            <button class="cv-btn primary" type="button" id="copy-bib-btn">${UI.research.copyBib}</button>
            <button class="cv-btn" type="button" data-close-modal>${UI.close}</button>
          `
        });
        document.getElementById("copy-bib-btn").addEventListener("click", () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(item.bibtex);
          }
          showToast(UI.research.copied);
        });
      });
    });

    document.querySelectorAll("[data-featured-media]").forEach((el) => {
      el.addEventListener("click", () => {
        const w = DATA.featuredWorks.find((x) => x.id === el.getAttribute("data-featured-media"));
        if (!w) return;
        const resItem = DATA.research.find((r) => r.id === w.id || (w.galleryRef && r.id === w.galleryRef));
        if (resItem && resItem.gallery) {
          openGalleryModal({
            kicker: w.badge,
            title: w.title,
            gallery: resItem.gallery,
            initialIdx: 0,
            videoSrc: w.video || ""
          });
        } else if (w.video) {
          openModal({
            kicker: w.badge,
            title: w.title,
            bodyHtml: `<video class="video-player" src="${w.video}" controls autoplay muted playsinline></video>`
          });
        } else if (w.thumb) {
          openGalleryModal({
            kicker: w.badge,
            title: w.title,
            gallery: [{ src: w.thumb, caption: w.title }],
            initialIdx: 0
          });
        }
      });
    });

    document.querySelectorAll("[data-video-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const item = DATA.research.find((r) => r.id === el.getAttribute("data-video-id"));
        if (!item) return;
        if (item.video || (item.gallery && item.gallery.length)) {
          openGalleryModal({
            kicker: item.badge,
            title: item.title,
            gallery: item.gallery || (item.thumb ? [{ src: item.thumb, caption: item.videoLabel }] : []),
            initialIdx: 0,
            videoSrc: item.video || ""
          });
        } else {
          openModal({
            kicker: UI.videoModalKicker,
            title: item.videoLabel,
            bodyHtml: `<p>${UI.videoModalBody}</p>`
          });
        }
      });
    });

    document.querySelectorAll("[data-eng-gallery]").forEach((el) => {
      el.addEventListener("click", () => {
        const item = DATA.engineering.find((x) => x.id === el.getAttribute("data-eng-gallery"));
        const idx = Number(el.getAttribute("data-eng-idx") || 0);
        if (!item || !item.images) return;
        openGalleryModal({
          kicker: item.badge,
          title: item.title,
          gallery: item.images,
          initialIdx: idx
        });
      });
    });

    document.querySelectorAll("[data-play-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-play-video");
        const title = btn.getAttribute("data-play-title");
        openModal({
          kicker: UI.videoModalKicker,
          title: title,
          bodyHtml: `<video class="video-player" src="${src}" controls autoplay muted playsinline></video>`
        });
      });
    });

    document.querySelectorAll("[data-cv-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-cv-lang");
        if (lang && lang !== state.cvLang) {
          state.cvLang = lang;
          render();
        }
      });
    });
  }

  function syncRouteFromHash() {
    let raw = (location.hash || "#home").replace(/^#/, "").toLowerCase();
    if (raw === "engineering") raw = "projects";
    if (localModule && localModule.routes.includes(raw)) {
      state.showLocalDrafts = true;
      localStorage.setItem("show_local_drafts", "1");
    }
    const allowed = [...getActiveRoutes(), "cv"];
    state.route = allowed.includes(raw) ? raw : "home";
    mobileNav.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme();
  });

  menuBtn.addEventListener("click", () => {
    const next = !mobileNav.hidden;
    mobileNav.hidden = next;
    menuBtn.setAttribute("aria-expanded", String(!next));
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop || e.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  window.addEventListener("hashchange", syncRouteFromHash);

  applyTheme();

  /* Local-only extension loader (runs ONLY on localhost / 127.0.0.1 / file:) */
  const isLocalEnv =
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1" ||
    location.protocol === "file:";

  if (isLocalEnv) {
    window.__registerLocalModule = function (mod) {
      localModule = mod;
      syncRouteFromHash();
    };
    const s = document.createElement("script");
    s.src = "js/local-private.js";
    s.onerror = function () {
      syncRouteFromHash();
    };
    document.body.appendChild(s);
  } else {
    syncRouteFromHash();
  }
})();
