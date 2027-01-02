/**
 * ============================================================================
 * ORBIT PORTFOLIO — APPLICATION & INTERACTIVITY CONTROLLER (js/main.js)
 * ============================================================================
 * Renders all sections from window.PORTFOLIO_DATA and wires up:
 *  - Preloader, theme toggle, sticky nav scroll-spy, mobile drawer, scroll bar
 *  - Custom glowing trailing cursor
 *  - Typewriter hero roles & count-up about stats
 *  - Interactive concentric orbit skill visualizer + filterable skill cards
 *  - 3D cursor-tilt project cards + category filters + Case Study modal
 *  - Scroll-drawn glowing timeline beam + milestone illumination
 *  - Achievements carousel + 52-week GitHub contribution heatmap + DSA chart
 *  - Testimonials infinite marquee + interactive Article Reader modal
 *  - Live timezone clock, email copy toast, validated rocket-launch form
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ── Inline Crisp SVG Icon Registry (Zero External CDN Failures) ────────────
  const ICONS = {
    github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733-16z"/><path d="M4 20l6.768-6.768m2.46-2.46L20 4"/></svg>`,
    codepen: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/><polyline points="2 15.5 12 8.5 22 15.5"/><line x1="12" y1="2" x2="12" y2="8.5"/></svg>`,
    external: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    star: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    // Skill category icons
    "skill_Programming & Core CS": `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    "skill_AI & ML": `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    skill_Frontend: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/></svg>`,
    skill_Backend: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="7" y1="17" x2="7.01" y2="17"/></svg>`,
    skill_Database: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    "skill_Database & Tools": `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    "skill_Tools & DevOps": `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3.5"/></svg>`
  };

  function getSkillIcon(skill) {
    return ICONS["skill_" + skill.category] || ICONS.code;
  }

  let starfieldCtrl = null;
  let planetCtrl = null;
  let toastTimer = null;

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  // ── 1. PRELOADER ───────────────────────────────────────────────────────────
  function initPreloader() {
    const preloader = $("#preloader");
    const initialsEl = $("#preloader-initials");
    if (initialsEl) initialsEl.textContent = DATA.profile.initials;
    if (!preloader) return;

    const skip =
      prefersReducedMotion() ||
      window.location.search.includes("nopreload") ||
      Boolean(window.location.hash);

    const dismiss = () => preloader.classList.add("is-hidden");
    if (skip) {
      preloader.style.transition = "none";
      dismiss();
    } else {
      setTimeout(dismiss, 860);
    }
  }

  // ── 2. THEME TOGGLE (DARK SPACE / LIGHT SOLAR) ─────────────────────────────
  function initTheme() {
    const saved = localStorage.getItem("orbit-theme");
    const initial = saved === "light" ? "light" : "dark";
    applyTheme(initial);

    const btn = $("#theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("orbit-theme", next);
      showToast(next === "dark" ? "Deep Space mode activated" : "Daylight Nebula mode activated");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0A0E1A" : "#F3F6FC");
    if (starfieldCtrl) starfieldCtrl.refresh();
    if (planetCtrl) planetCtrl.refresh();
  }

  // ── 3. NAVBAR, SCROLL SPY, SCROLL PROGRESS & MOBILE DRAWER ────────────────
  function initNavigation() {
    const navbar = $("#navbar");
    const progressBar = $("#scroll-progress-bar");
    const navLinks = $$(".nav-link");
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.section))
      .filter(Boolean);

    const mobileBtn = $("#mobile-menu-btn");
    const mobileDrawer = $("#mobile-drawer");

    function closeDrawer() {
      if (!mobileBtn || !mobileDrawer) return;
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileBtn.getAttribute("aria-expanded") === "true";
        mobileBtn.setAttribute("aria-expanded", String(!open));
        mobileDrawer.classList.toggle("is-open", !open);
        mobileDrawer.setAttribute("aria-hidden", String(open));
      });

      $$(".mobile-nav-link", mobileDrawer).forEach((link) => {
        link.addEventListener("click", closeDrawer);
      });

      document.addEventListener("click", (e) => {
        if (
          mobileDrawer.classList.contains("is-open") &&
          !mobileDrawer.contains(e.target) &&
          !mobileBtn.contains(e.target)
        ) {
          closeDrawer();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
          closeDrawer();
        }
      });
    }

    function onScroll() {
      const y = window.scrollY || 0;
      if (navbar) navbar.classList.toggle("is-scrolled", y > 24);

      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        progressBar.style.width = pct.toFixed(2) + "%";
      }

      // Active section spy
      let currentId = "";
      for (const sec of sections) {
        const top = sec.offsetTop - 160;
        if (y >= top) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === currentId);
      });

      updateTimelineBeam();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Back-to-top rocket
    const btt = $("#back-to-top");
    if (btt) {
      btt.addEventListener("click", () => {
        btt.classList.add("is-blasting");
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        setTimeout(() => btt.classList.remove("is-blasting"), 700);
      });
    }
  }

  // ── 4. CUSTOM GLOWING CURSOR ───────────────────────────────────────────────
  function initCursor() {
    if (prefersReducedMotion()) return;
    const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const dot = $("#cursor-dot");
    const ring = $("#cursor-ring");
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    document.addEventListener("pointermove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      document.body.classList.add("cursor-visible");

      const interactive = e.target.closest(
        "a, button, input, textarea, .project-card, .orbit-node, .article-card, .hm-cell"
      );
      document.body.classList.toggle("cursor-hover", Boolean(interactive));
    });

    document.addEventListener("pointerleave", () => {
      document.body.classList.remove("cursor-visible");
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);
  }

  // ── 5. POPULATE HERO & TYPEWRITER ──────────────────────────────────────────
  function renderHero() {
    const p = DATA.profile;
    document.title = `${p.fullName} — Orbit Developer Portfolio`;
    $("#nav-brand-name").textContent = p.brandName;
    $("#footer-brand-name").textContent = p.brandName;
    $("#footer-full-name").textContent = p.fullName;
    $("#footer-year").textContent = String(new Date().getFullYear());

    $("#hero-availability").textContent = p.availability;
    $("#hero-first-name").textContent = p.firstName;
    $("#hero-last-name").textContent = p.lastName;
    $("#hero-tagline").textContent = p.tagline;
    $("#hero-resume-btn").setAttribute("href", p.resumeUrl);
    $("#hud-coordinates").textContent = p.coordinates;

    const socialsWrap = $("#hero-socials");
    socialsWrap.innerHTML = p.socials
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="${s.name}">
          ${ICONS[s.icon] || ICONS.external}
          <span>${s.name}</span>
        </a>`
      )
      .join("");

    // Typewriter effect
    const target = $("#typewriter-text");
    const roles = p.typewriterRoles;
    if (!target || !roles.length) return;

    if (prefersReducedMotion()) {
      target.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 2000);
          return;
        }
        setTimeout(tick, 68);
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 36);
      }
    }

    setTimeout(() => {
      deleting = true;
      tick();
    }, 1800);
  }

  // ── 6. ABOUT ME & COUNT-UP STATS ───────────────────────────────────────────
  function renderAbout() {
    const a = DATA.about;
    $("#about-eyebrow").textContent = a.eyebrow;
    $("#about-heading").textContent = a.heading;
    $("#about-avatar").src = DATA.profile.avatar;
    $("#about-avatar").alt = `Portrait of ${DATA.profile.fullName}`;
    $("#about-location").textContent = DATA.profile.location;

    $("#about-paragraphs").innerHTML = a.paragraphs.map((text) => `<p>${text}</p>`).join("");

    $("#about-stats").innerHTML = a.highlights
      .map(
        (stat) => `
        <div class="stat-card glass-card">
          <div class="stat-value" data-count-target="${stat.value}" data-count-suffix="${stat.suffix}">0${stat.suffix}</div>
          <div class="stat-label">${stat.label}</div>
        </div>`
      )
      .join("");

    $("#about-interests").innerHTML = a.interests
      .map(
        (item) => `
        <span class="interest-pill">
          <span aria-hidden="true">${item.icon}</span>
          <span>${item.label}</span>
        </span>`
      )
      .join("");

    // Count-up stats when scrolled into view
    const statsContainer = $("#about-stats");
    if (!statsContainer) return;

    const animateStats = () => {
      $$(".stat-value", statsContainer).forEach((el) => {
        const target = Number(el.dataset.countTarget || 0);
        const suffix = el.dataset.countSuffix || "";
        if (prefersReducedMotion()) {
          el.textContent = `${target}${suffix}`;
          return;
        }
        const duration = 1250;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            animateStats();
            obs.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      obs.observe(statsContainer);
    } else {
      animateStats();
    }
  }

  // ── 7. INTERACTIVE ORBIT SKILLS SYSTEM ─────────────────────────────────────
  let activeSkillCategory = "All";

  function renderSkills() {
    const s = DATA.skills;
    $("#skills-eyebrow").textContent = s.eyebrow;
    $("#skills-heading").textContent = s.heading;
    $("#skills-subheading").textContent = s.subheading;

    // Filter tabs
    const filtersEl = $("#skills-filters");
    filtersEl.innerHTML = s.categories
      .map(
        (cat) => `
        <button
          class="filter-pill ${cat === activeSkillCategory ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${cat === activeSkillCategory}"
          data-skill-cat="${cat}"
        >${cat}</button>`
      )
      .join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-cat]");
      if (!btn) return;
      activeSkillCategory = btn.dataset.skillCat;
      $$("[data-skill-cat]", filtersEl).forEach((b) => {
        const active = b.dataset.skillCat === activeSkillCategory;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      applySkillFilter();
    });

    buildOrbitNodes();
    renderSoftSkills();
    applySkillFilter();
  }

  function buildOrbitNodes() {
    const arena = $("#orbit-arena");
    const layer = $("#orbit-nodes-layer");
    if (!arena || !layer) return;

    const ringGroups = { 1: [], 2: [], 3: [] };
    DATA.skills.items.forEach((item) => {
      if (ringGroups[item.orbitRing]) ringGroups[item.orbitRing].push(item);
    });

    const ringConfig = {
      1: { radiusPct: 0.25, speed: 0.0052, currentSpeed: 0.0052, angleOffset: 0.2 },
      2: { radiusPct: 0.37, speed: -0.0036, currentSpeed: -0.0036, angleOffset: 0.9 },
      3: { radiusPct: 0.48, speed: 0.0024, currentSpeed: 0.0024, angleOffset: 1.5 }
    };

    const nodeRecords = [];
    let hoveredRing = null;

    layer.innerHTML = "";
    [1, 2, 3].forEach((ringNum) => {
      const items = ringGroups[ringNum];
      items.forEach((skill, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "orbit-node";
        btn.style.setProperty("--node-color", skill.color);
        btn.dataset.skillId = skill.id;
        btn.dataset.skillCategory = skill.category;
        btn.dataset.ring = String(ringNum);
        btn.setAttribute("aria-label", `${skill.name} — ${skill.level}% proficiency`);
        btn.innerHTML = `
          <span class="orbit-node-icon">${getSkillIcon(skill)}</span>
          <span class="orbit-node-short">${skill.short}</span>
        `;

        const activate = () => {
          hoveredRing = ringNum;
          inspectSkillInCore(skill);
          $$(".orbit-node", layer).forEach((n) => n.classList.toggle("is-active", n === btn));
          $$(".orbit-track", arena).forEach((t) =>
            t.classList.toggle("is-lit", Number(t.dataset.ring) === ringNum)
          );
        };

        const deactivate = () => {
          hoveredRing = null;
          $$(".orbit-track", arena).forEach((t) => t.classList.remove("is-lit"));
        };

        btn.addEventListener("pointerenter", activate);
        btn.addEventListener("focus", activate);
        btn.addEventListener("click", activate);
        btn.addEventListener("pointerleave", deactivate);
        btn.addEventListener("blur", deactivate);

        layer.appendChild(btn);
        nodeRecords.push({
          el: btn,
          ring: ringNum,
          baseAngle: (idx / items.length) * Math.PI * 2
        });
      });
    });

    function positionNodes() {
      const rect = arena.getBoundingClientRect();
      const arenaSize = rect.width || 620;

      for (const r of [1, 2, 3]) {
        const cfg = ringConfig[r];
        const targetSpd = prefersReducedMotion() || hoveredRing === r ? 0 : cfg.speed;
        cfg.currentSpeed += (targetSpd - cfg.currentSpeed) * 0.08;
        cfg.angleOffset += cfg.currentSpeed;
      }

      for (const rec of nodeRecords) {
        const cfg = ringConfig[rec.ring];
        const theta = rec.baseAngle + cfg.angleOffset;
        const radiusPx = arenaSize * cfg.radiusPct;
        const x = Math.cos(theta) * radiusPx;
        const y = Math.sin(theta) * radiusPx;
        const scale = rec.el.classList.contains("is-active") ? 1.18 : 1;
        rec.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale})`;
      }

      requestAnimationFrame(positionNodes);
    }

    requestAnimationFrame(positionNodes);
  }

  function inspectSkillInCore(skill) {
    $("#orbit-core-category").textContent = `${skill.category} • ${skill.years}`;
    $("#orbit-core-name").textContent = skill.name;
    $("#orbit-core-note").textContent = skill.note;
    $("#orbit-core-fill").style.width = skill.level + "%";
    $("#orbit-core-level").textContent = skill.level + "%";
  }

  function applySkillFilter() {
    const grid = $("#skills-grid");
    const softSection = $("#soft-skills-section");
    const nodes = $$("#orbit-nodes-layer .orbit-node");

    // Highlight / dim orbit nodes
    nodes.forEach((node) => {
      const match =
        activeSkillCategory === "All" || node.dataset.skillCategory === activeSkillCategory;
      node.classList.toggle("is-dimmed", !match);
    });

    if (activeSkillCategory === "Soft Skills") {
      grid.style.display = "none";
      softSection.style.display = "block";
      return;
    }

    grid.style.display = "grid";
    softSection.style.display = activeSkillCategory === "All" ? "block" : "none";

    const filtered =
      activeSkillCategory === "All"
        ? DATA.skills.items
        : DATA.skills.items.filter((i) => i.category === activeSkillCategory);

    grid.innerHTML = filtered
      .map(
        (skill) => `
        <article class="skill-card glass-card" style="--node-color: ${skill.color}">
          <div class="skill-card-top">
            <div class="skill-card-identity">
              <div class="skill-icon-box">${getSkillIcon(skill)}</div>
              <div>
                <h3 class="skill-card-name">${skill.name}</h3>
                <span class="skill-card-cat mono">${skill.category}</span>
              </div>
            </div>
            <span class="skill-card-years mono">${skill.years}</span>
          </div>
          <p class="skill-card-note">${skill.note}</p>
          <div class="skill-bar-row mono">
            <div class="skill-bar-track">
              <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
            </div>
            <span>${skill.level}%</span>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSoftSkills() {
    $("#soft-skills-grid").innerHTML = DATA.skills.softSkills
      .map(
        (s) => `
        <div class="soft-skill-card glass-card">
          <h4>${s.name}</h4>
          <p>${s.desc}</p>
          <div class="skill-bar-row mono">
            <div class="skill-bar-track">
              <div class="skill-bar-fill" style="width: ${s.level}%"></div>
            </div>
            <span>${s.level}%</span>
          </div>
        </div>`
      )
      .join("");
  }

  // ── 8. FEATURED PROJECTS (3D TILT + FILTERS + CASE STUDY MODAL) ───────────
  let activeProjectCategory = "All";

  function renderProjectsSection() {
    const p = DATA.projects;
    $("#projects-eyebrow").textContent = p.eyebrow;
    $("#projects-heading").textContent = p.heading;
    $("#projects-subheading").textContent = p.subheading;

    const filtersEl = $("#project-filters");
    filtersEl.innerHTML = p.categories
      .map(
        (cat) => `
        <button
          class="filter-pill ${cat === activeProjectCategory ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${cat === activeProjectCategory}"
          data-proj-cat="${cat}"
        >${cat}</button>`
      )
      .join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-cat]");
      if (!btn) return;
      activeProjectCategory = btn.dataset.projCat;
      $$("[data-proj-cat]", filtersEl).forEach((b) => {
        const active = b.dataset.projCat === activeProjectCategory;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjectCards();
    });

    renderProjectCards();
  }

  function renderProjectCards() {
    const grid = $("#projects-grid");
    const list =
      activeProjectCategory === "All"
        ? DATA.projects.items
        : DATA.projects.items.filter((proj) => proj.category === activeProjectCategory);

    const getDomain = (url) => {
      try {
        return new URL(url).hostname.replace(/^www\./, "");
      } catch {
        return url;
      }
    };

    grid.innerHTML = list
      .map(
        (proj) => `
        <article class="project-card glass-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Open case study for ${proj.title}">
          <div class="project-browser-bar">
            <div class="browser-dots" aria-hidden="true">
              <span class="browser-dot browser-dot--r"></span>
              <span class="browser-dot browser-dot--y"></span>
              <span class="browser-dot browser-dot--g"></span>
            </div>
            <div class="browser-url-pill mono">
              <span class="browser-live-dot" aria-hidden="true"></span>
              <span>${getDomain(proj.liveUrl)}</span>
            </div>
            <span class="browser-cat-tag mono">${proj.category}</span>
          </div>

          <div class="project-media">
            <img src="${proj.image}" alt="${proj.title} live application interface" loading="lazy" />
          </div>

          <div class="project-body">
            <div class="project-title-row">
              <h3 class="project-title">${proj.title}</h3>
              <span class="project-metric-pill mono">● ${proj.metric}</span>
            </div>
            <p class="project-pitch">${proj.pitch}</p>
            <div class="tech-tags">
              ${proj.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
            <div class="project-actions">
              <div class="project-links">
                <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-btn-live" data-stop-modal>
                  <span>Live Demo</span>${ICONS.external}
                </a>
                <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-btn-code" data-stop-modal>
                  ${ICONS.github}<span>Source</span>
                </a>
              </div>
              <span class="case-study-btn">Case Study →</span>
            </div>
          </div>
        </article>`
      )
      .join("");

    // Bind 3D tilt + glare + modal click
    $$(".project-card", grid).forEach((card) => {
      const openStudy = () => {
        const proj = DATA.projects.items.find((x) => x.id === card.dataset.projectId);
        if (proj) openProjectModal(proj);
      };

      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-modal]")) return;
        openStudy();
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openStudy();
        }
      });

      if (prefersReducedMotion()) return;

      card.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * 11;
        const rotateX = (0.5 - py) * 11;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ── 9. EXPERIENCE & EDUCATION TIMELINE (SCROLL-DRAWN BEAM) ────────────────
  let activeTimelineFilter = "all";

  function renderTimelineSection() {
    const t = DATA.timeline;
    $("#timeline-eyebrow").textContent = t.eyebrow;
    $("#timeline-heading").textContent = t.heading;
    $("#timeline-subheading").textContent = t.subheading;

    const filters = $("#timeline-filters");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeTimelineFilter = btn.dataset.filter;
      $$("[data-filter]", filters).forEach((b) => {
        const active = b.dataset.filter === activeTimelineFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderTimelineItems();
    });

    renderTimelineItems();
  }

  function renderTimelineItems() {
    const container = $("#timeline-items");
    const items =
      activeTimelineFilter === "all"
        ? DATA.timeline.items
        : DATA.timeline.items.filter((i) => i.type === activeTimelineFilter);

    container.innerHTML = items
      .map(
        (item) => `
        <div class="timeline-item reveal">
          <div class="timeline-node" aria-hidden="true"></div>
          <article class="timeline-card glass-card">
            <div class="timeline-head-grid">
              <div>
                <span class="timeline-period mono">${item.period}</span>
                <h3 class="timeline-role">${item.role}</h3>
                <p class="timeline-org"><strong>${item.organization}</strong></p>
              </div>
              <div class="timeline-score-pill">
                <span class="timeline-score-value">${item.location.replace(/^(CGPA:|Percentage:)\s*/i, "")}</span>
                <span class="timeline-score-tag mono">${item.location.toLowerCase().includes("cgpa") ? "Cumulative GPA" : "Board Score"}</span>
              </div>
            </div>
            <ul class="timeline-bullets">
              ${item.achievements.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </article>
        </div>`
      )
      .join("");

    observeReveals();
    updateTimelineBeam();
  }

  function updateTimelineBeam() {
    const container = $("#timeline-container");
    const progress = $("#timeline-progress");
    if (!container || !progress) return;

    const rect = container.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.65;
    const rawPct = ((viewMid - rect.top) / Math.max(rect.height, 1)) * 100;
    const clamped = Math.max(0, Math.min(100, rawPct));
    progress.style.height = clamped.toFixed(1) + "%";

    $$(".timeline-item", container).forEach((item) => {
      const itemRect = item.getBoundingClientRect();
      item.classList.toggle("is-lit", itemRect.top + 36 <= viewMid);
    });
  }

  // ── 10. ACHIEVEMENTS CAROUSEL, GITHUB HEATMAP & DSA TELEMETRY ─────────────
  function renderAchievements() {
    const ach = DATA.achievements;
    $("#achievements-eyebrow").textContent = ach.eyebrow;
    $("#achievements-heading").textContent = ach.heading;
    $("#achievements-subheading").textContent = ach.subheading;

    const carousel = $("#badges-carousel");
    carousel.innerHTML = ach.badges
      .map(
        (b, idx) => `
        <article class="badge-card glass-card" style="--badge-accent: ${b.accent}">
          <div class="badge-card-top">
            <div class="badge-emblem">${ICONS[b.icon] || ICONS.star}</div>
            <span class="badge-date mono">${b.date}</span>
          </div>
          <div>
            <h3 class="badge-title">${b.title}</h3>
            <div class="badge-issuer mono">${b.issuer}</div>
          </div>
          <p class="badge-detail">${b.detail}</p>
          ${
            b.previewImage || b.credentialUrl
              ? `<button type="button" class="badge-verify mono" data-cert-idx="${idx}">
                  <span>View Official Certificate</span>
                  ${ICONS.external}
                </button>`
              : `<span class="badge-verified-pill mono">★ Verified Athletic Honor</span>`
          }
        </article>`
      )
      .join("");

    carousel.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-cert-idx]");
      if (!trigger) return;
      const badge = ach.badges[Number(trigger.dataset.certIdx)];
      if (badge) openCertificateModal(badge);
    });

    $("#badge-prev")?.addEventListener("click", () => {
      carousel.scrollBy({ left: -340, behavior: "smooth" });
    });
    $("#badge-next")?.addEventListener("click", () => {
      carousel.scrollBy({ left: 340, behavior: "smooth" });
    });

    renderGithubHeatmap();
    renderDsaStats();
  }

  function renderGithubHeatmap() {
    const gh = DATA.achievements.codingStats.github;
    const ghHandle = $("#gh-handle");
    ghHandle.textContent = `@${gh.username} ↗`;
    ghHandle.href = `https://github.com/${gh.username}`;

    // Paint last cached live snapshot immediately if available
    const cacheKey = `orbit-gh-live-${gh.username}`;
    let cached = null;
    try {
      cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
    } catch {
      cached = null;
    }

    if (cached && Array.isArray(cached.contributions) && cached.contributions.length > 0) {
      applyGithubContributionData(gh, cached.contributions, cached.total);
      renderGithubMiniStats({
        totalContributions: cached.total,
        repositories: typeof cached.repositories === "number" ? cached.repositories : gh.repositories,
        starsEarned: typeof cached.starsEarned === "number" ? cached.starsEarned : gh.starsEarned,
        currentStreak: cached.currentStreak,
        longestStreak: cached.longestStreak,
        isLive: true
      });
    } else {
      $("#gh-total-contrib").textContent = gh.totalContributions.toLocaleString();
      renderGithubMiniStats({
        totalContributions: gh.totalContributions,
        repositories: gh.repositories,
        starsEarned: gh.starsEarned,
        isLive: false
      });
      drawFallbackMonthLabels();
      const grid = $("#heatmap-grid");
      if (grid) {
        grid.innerHTML = Array.from({ length: 52 * 7 }, () => `<span class="hm-cell hm-l0"></span>`).join("");
      }
    }

    // Always fetch fresh live GitHub stats & contribution graph
    syncLiveGithubStats(gh, cacheKey);
  }

  function drawFallbackMonthLabels() {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date();
    const monthsHtml = [];
    for (let i = 11; i >= 0; i--) {
      const m = (now.getMonth() - i + 12) % 12;
      monthsHtml.push(`<span>${monthNames[m]}</span>`);
    }
    const el = $("#heatmap-months");
    if (el) el.innerHTML = monthsHtml.join("");
  }

  function renderGithubMiniStats({ totalContributions, repositories, starsEarned, currentStreak, longestStreak, isLive }) {
    const statsEl = $("#gh-mini-stats");
    if (!statsEl) return;
    const parts = [
      `<div class="gh-mini-stat"><strong>${Number(totalContributions).toLocaleString()}</strong><span>Yearly Contributions${isLive ? " (Live)" : ""}</span></div>`,
      `<div class="gh-mini-stat"><strong>${repositories}</strong><span>Public Repos${isLive ? " (Live)" : ""}</span></div>`,
      `<div class="gh-mini-stat"><strong>${Number(starsEarned).toLocaleString()}</strong><span>Stars Earned</span></div>`
    ];
    if (typeof currentStreak === "number") {
      parts.push(`<div class="gh-mini-stat"><strong>${currentStreak}d</strong><span>Current Streak</span></div>`);
    }
    if (typeof longestStreak === "number") {
      parts.push(`<div class="gh-mini-stat"><strong>${longestStreak}d</strong><span>Longest Streak</span></div>`);
    }
    statsEl.innerHTML = parts.join("");
  }

  function computeStreaks(days) {
    let longestStreak = 0;
    let run = 0;
    for (const d of days) {
      if ((d.count || 0) > 0) {
        run++;
        if (run > longestStreak) longestStreak = run;
      } else {
        run = 0;
      }
    }

    let currentStreak = 0;
    let idx = days.length - 1;
    // Allow today to have 0 commits so an active streak isn't broken before the first commit of the day
    if (idx >= 0 && (days[idx].count || 0) === 0) {
      idx--;
    }
    while (idx >= 0 && (days[idx].count || 0) > 0) {
      currentStreak++;
      idx--;
    }
    return { currentStreak, longestStreak };
  }

  function applyGithubContributionData(gh, days, total) {
    const grid = $("#heatmap-grid");
    const tooltip = $("#floating-tooltip");
    if (!grid || !Array.isArray(days) || days.length === 0) return;

    // Update total count in GitHub Activity Matrix + DATA + About Me stat card
    gh.totalContributions = total;
    $("#gh-total-contrib").textContent = Number(total).toLocaleString();

    const ghAboutStat = DATA.about.highlights.find((s) => /github/i.test(s.label));
    if (ghAboutStat) ghAboutStat.value = total;
    $$("#about-stats .stat-card").forEach((card) => {
      const label = $(".stat-label", card)?.textContent || "";
      if (/github/i.test(label)) {
        const valEl = $(".stat-value", card);
        if (valEl) {
          valEl.dataset.countTarget = String(total);
          valEl.textContent = Number(total).toLocaleString();
        }
      }
    });

    // Align the first column to Sunday like GitHub's contribution graph
    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const leadingEmpty = firstDate.getDay();
    const recentDays = days.slice(-371);

    // Month header labels across the 12 most recent months
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthLabels = [];
    let lastMonth = -1;
    for (let i = 0; i < recentDays.length; i++) {
      const dt = new Date(`${recentDays[i].date}T00:00:00`);
      const m = dt.getMonth();
      if (m !== lastMonth && (dt.getDate() <= 7 || i === 0)) {
        monthLabels.push(monthNames[m]);
        lastMonth = m;
      }
    }
    const monthsEl = $("#heatmap-months");
    if (monthsEl && monthLabels.length) {
      monthsEl.innerHTML = monthLabels.slice(-12).map((m) => `<span>${m}</span>`).join("");
    }

    const frag = document.createDocumentFragment();
    for (let p = 0; p < leadingEmpty; p++) {
      const pad = document.createElement("span");
      pad.className = "hm-cell hm-l0";
      pad.style.visibility = "hidden";
      frag.appendChild(pad);
    }

    for (const day of recentDays) {
      const count = Number(day.count) || 0;
      const level = Math.max(0, Math.min(4, Number(day.level) || 0));
      const dt = new Date(`${day.date}T00:00:00`);
      const cell = document.createElement("span");
      cell.className = `hm-cell hm-l${level}`;
      const label = `${count} contribution${count === 1 ? "" : "s"} on ${dt.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })}`;
      cell.dataset.tip = label;

      cell.addEventListener("pointerenter", (e) => {
        if (!tooltip) return;
        tooltip.textContent = label;
        tooltip.style.left = e.clientX + "px";
        tooltip.style.top = e.clientY - 12 + "px";
        tooltip.classList.add("is-visible");
        tooltip.setAttribute("aria-hidden", "false");
      });
      cell.addEventListener("pointermove", (e) => {
        if (!tooltip) return;
        tooltip.style.left = e.clientX + "px";
        tooltip.style.top = e.clientY - 12 + "px";
      });
      cell.addEventListener("pointerleave", () => {
        if (!tooltip) return;
        tooltip.classList.remove("is-visible");
        tooltip.setAttribute("aria-hidden", "true");
      });

      frag.appendChild(cell);
    }

    grid.innerHTML = "";
    grid.appendChild(frag);
  }

  async function syncLiveGithubStats(gh, cacheKey) {
    if (!gh || !gh.username) return;
    const uname = encodeURIComponent(gh.username);
    let totalContributions = gh.totalContributions;
    let repositories = gh.repositories;
    let starsEarned = gh.starsEarned;
    let contributions = null;
    let currentStreak;
    let longestStreak;
    let gotLive = false;

    const [contribResult, userResult, reposResult] = await Promise.allSettled([
      fetch(`https://github-contributions-api.jogruber.de/v4/${uname}?y=last`, { cache: "no-store" }),
      fetch(`https://api.github.com/users/${uname}`, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      }),
      fetch(`https://api.github.com/users/${uname}/repos?per_page=100`, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      })
    ]);

    if (contribResult.status === "fulfilled" && contribResult.value.ok) {
      try {
        const contribData = await contribResult.value.json();
        if (Array.isArray(contribData.contributions) && contribData.contributions.length > 0) {
          contributions = contribData.contributions;
          const apiTotal = contribData.total?.lastYear;
          totalContributions =
            typeof apiTotal === "number"
              ? apiTotal
              : contributions.reduce((sum, d) => sum + (Number(d.count) || 0), 0);
          const streaks = computeStreaks(contributions);
          currentStreak = streaks.currentStreak;
          longestStreak = streaks.longestStreak;
          applyGithubContributionData(gh, contributions, totalContributions);
          gotLive = true;
        }
      } catch {
        // Ignore parse errors
      }
    }

    if (userResult.status === "fulfilled" && userResult.value.ok) {
      try {
        const userData = await userResult.value.json();
        if (typeof userData.public_repos === "number") {
          repositories = userData.public_repos;
          gh.repositories = repositories;
          gotLive = true;
        }
      } catch {
        // Ignore parse errors
      }
    }

    if (reposResult.status === "fulfilled" && reposResult.value.ok) {
      try {
        const repos = await reposResult.value.json();
        if (Array.isArray(repos)) {
          starsEarned = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
          gh.starsEarned = starsEarned;
          gotLive = true;
        }
      } catch {
        // Ignore parse errors
      }
    }

    if (gotLive) {
      renderGithubMiniStats({
        totalContributions,
        repositories,
        starsEarned,
        currentStreak,
        longestStreak,
        isLive: true
      });
      if (cacheKey && contributions) {
        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({
              total: totalContributions,
              repositories,
              starsEarned,
              currentStreak,
              longestStreak,
              contributions,
              updatedAt: Date.now()
            })
          );
        } catch {
          // Ignore storage quota errors
        }
      }
    }
  }

  function renderDsaStats() {
    const d = DATA.achievements.codingStats.dsa;
    const card = $("#dsa-stats-card");
    if (!card) return;
    if (!d) {
      card.style.display = "none";
      return;
    }
    const r = 54;
    const circ = 2 * Math.PI * r;
    const easyLen = (d.easy.solved / d.totalSolved) * circ;
    const medLen = (d.medium.solved / d.totalSolved) * circ;
    const hardLen = (d.hard.solved / d.totalSolved) * circ;

    card.innerHTML = `
      <div class="telemetry-header">
        <div>
          <span class="mini-heading mono">ALGORITHMIC TELEMETRY</span>
          <h3 class="telemetry-title">${d.platform}</h3>
        </div>
        <span class="mono telemetry-handle">${d.topPercentile}</span>
      </div>

      <div class="dsa-layout">
        <div class="dsa-ring-wrap">
          <svg class="dsa-ring-svg" viewBox="0 0 132 132" aria-label="${d.totalSolved} problems solved">
            <circle cx="66" cy="66" r="${r}" fill="none" stroke="rgba(148,163,224,0.14)" stroke-width="11" />
            <circle cx="66" cy="66" r="${r}" fill="none" stroke="#22D3A8" stroke-width="11"
              stroke-dasharray="${easyLen.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="0" stroke-linecap="round" />
            <circle cx="66" cy="66" r="${r}" fill="none" stroke="#7C5CFF" stroke-width="11"
              stroke-dasharray="${medLen.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-easyLen).toFixed(1)}" stroke-linecap="round" />
            <circle cx="66" cy="66" r="${r}" fill="none" stroke="#FF6B9D" stroke-width="11"
              stroke-dasharray="${hardLen.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-(easyLen + medLen)).toFixed(1)}" stroke-linecap="round" />
          </svg>
          <div class="dsa-ring-center">
            <span class="dsa-ring-total">${d.totalSolved}</span>
            <span class="dsa-ring-label mono">SOLVED</span>
          </div>
        </div>

        <div class="dsa-breakdown">
          <div>
            <div class="dsa-tier-head mono">
              <span style="color:#22D3A8">Easy</span>
              <span>${d.easy.solved} / ${d.easy.total}</span>
            </div>
            <div class="dsa-tier-bar"><div class="dsa-tier-fill" style="width:${(d.easy.solved / d.easy.total) * 100}%; background:#22D3A8"></div></div>
          </div>
          <div>
            <div class="dsa-tier-head mono">
              <span style="color:#9D85FF">Medium</span>
              <span>${d.medium.solved} / ${d.medium.total}</span>
            </div>
            <div class="dsa-tier-bar"><div class="dsa-tier-fill" style="width:${(d.medium.solved / d.medium.total) * 100}%; background:#7C5CFF"></div></div>
          </div>
          <div>
            <div class="dsa-tier-head mono">
              <span style="color:#FF6B9D">Hard</span>
              <span>${d.hard.solved} / ${d.hard.total}</span>
            </div>
            <div class="dsa-tier-bar"><div class="dsa-tier-fill" style="width:${(d.hard.solved / d.hard.total) * 100}%; background:#FF6B9D"></div></div>
          </div>
        </div>
      </div>

      <div class="dsa-footer mono">
        <span>Rating: <strong>${d.contestRating}</strong></span>
        <span class="dsa-rank-pill">${d.badgeLabel}</span>
      </div>
    `;
  }

  // ── 11. TESTIMONIALS MARQUEE & BLOG ARTICLES ──────────────────────────────
  function renderTestimonialsAndArticles() {
    const writingSection = $("#writing");
    const hasTestimonials = DATA.testimonials && DATA.testimonials.length > 0;
    const hasArticles = DATA.articles && DATA.articles.length > 0;
    if (!hasTestimonials && !hasArticles) {
      if (writingSection) writingSection.style.display = "none";
      return;
    }
    if (writingSection) writingSection.style.display = "";

    const track = $("#testimonials-track");
    if (hasTestimonials && track) {
      const cardsHtml = DATA.testimonials
        .map(
          (t) => `
          <blockquote class="testimonial-card glass-card">
            <p class="testimonial-quote">“${t.quote}”</p>
            <footer class="testimonial-author">
              <span class="testimonial-avatar" style="--author-accent:${t.accent}">${t.initials}</span>
              <div>
                <div class="testimonial-name">${t.author}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            </footer>
          </blockquote>`
        )
        .join("");
      track.innerHTML = cardsHtml + cardsHtml;
    }

    const articlesGrid = $("#articles-grid");
    if (hasArticles && articlesGrid) {
      articlesGrid.innerHTML = DATA.articles
        .map(
          (art) => `
          <article class="article-card glass-card" data-article-id="${art.id}" tabindex="0" role="button">
            <div class="article-meta mono">
              <span class="article-platform">${art.platform}</span>
              <span>${art.date} • ${art.readTime}</span>
            </div>
            <h4 class="article-title">${art.title}</h4>
            <p class="article-excerpt">${art.excerpt}</p>
            <div class="tech-tags">
              ${art.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join("")}
            </div>
            <span class="article-read-cta mono">Read Article →</span>
          </article>`
        )
        .join("");

      $$(".article-card", articlesGrid).forEach((card) => {
        const openArt = () => {
          const art = DATA.articles.find((a) => a.id === card.dataset.articleId);
          if (art) openArticleModal(art);
        };
        card.addEventListener("click", openArt);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openArt();
          }
        });
      });
    }
  }

  // ── 12. MODAL SYSTEM (PROJECT CASE STUDY & ARTICLE READER) ────────────────
  function initModal() {
    const backdrop = $("#modal-backdrop");
    const closeBtn = $("#modal-close");

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    closeBtn?.addEventListener("click", close);
    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) close();
    });

    // Wire all Resume buttons to open the mobile-friendly in-app Resume Viewer
    document.addEventListener("click", (e) => {
      const resumeTrigger = e.target.closest("[data-open-resume]");
      if (!resumeTrigger) return;
      e.preventDefault();
      // Close mobile drawer if open
      const drawer = $("#mobile-drawer");
      const mBtn = $("#mobile-menu-btn");
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        mBtn?.setAttribute("aria-expanded", "false");
      }
      openResumeModal();
    });
  }

  function openCertificateModal(badge) {
    const imgSrc = badge.previewImage || badge.credentialUrl;
    const downloadUrl = badge.credentialUrl || badge.previewImage;
    const isPdf = /\.pdf$/i.test(downloadUrl || "");

    openModalHtml(`
      <span class="section-eyebrow mono">${badge.issuer} • ${badge.date}</span>
      <h2 id="modal-title" class="modal-title">${badge.title}</h2>
      <p style="color: var(--text-muted);">${badge.detail}</p>
      ${
        imgSrc
          ? `<img class="cert-modal-img" src="${imgSrc}" alt="${badge.title} official certificate" />`
          : ""
      }
      <div class="modal-footer-actions">
        ${
          downloadUrl
            ? `<a href="${downloadUrl}" download class="btn btn--primary">
                <span>Download ${isPdf ? "Official PDF" : "Certificate"}</span>
              </a>
              <a href="${downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--glass">
                <span>Open Full File</span>
                ${ICONS.external}
              </a>`
            : ""
        }
      </div>
    `);
  }

  function openResumeModal() {
    const p = DATA.profile;
    const eduHtml = DATA.timeline.items
      .map(
        (e) =>
          `<li><strong>${e.role}</strong> — ${e.organization} <span class="mono" style="color:var(--accent-cyan);">(${e.location})</span></li>`
      )
      .join("");
    const skillsHtml = DATA.skills.items.map((s) => `<span class="tech-tag">${s.name}</span>`).join("");
    const projHtml = DATA.projects.items
      .map(
        (proj) =>
          `<li><strong>${proj.title}</strong> — ${proj.pitch} (<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan);text-decoration:underline;">Live Demo</a>)</li>`
      )
      .join("");
    const achHtml = DATA.achievements.badges
      .map((b) => `<li><strong>${b.title}</strong> — ${b.issuer} (${b.date})</li>`)
      .join("");

    openModalHtml(`
      <span class="section-eyebrow mono">OFFICIAL RESUME • ${p.location}</span>
      <h2 id="modal-title" class="modal-title">${p.fullName}</h2>
      <p style="color: var(--text-secondary); margin-bottom: 14px;">${p.role} • <a href="mailto:${p.email}" style="color:var(--accent-cyan);">${p.email}</a></p>

      <div class="modal-footer-actions" style="margin-top: 8px; margin-bottom: 18px;">
        <a href="${p.resumeUrl}" class="btn btn--primary">
          <span>Open Full Printable Resume</span>
          ${ICONS.external}
        </a>
        <a href="${p.resumeUrl}?print=1" class="btn btn--glass">
          <span>Print / Save as PDF</span>
        </a>
      </div>

      <div class="resume-modal-block">
        <h4>Education</h4>
        <ul class="resume-modal-list">${eduHtml}</ul>
      </div>

      <div class="resume-modal-block">
        <h4>Technical Skills</h4>
        <div class="tech-tags">${skillsHtml}</div>
      </div>

      <div class="resume-modal-block">
        <h4>Featured Live Projects</h4>
        <ul class="resume-modal-list">${projHtml}</ul>
      </div>

      <div class="resume-modal-block">
        <h4>Certifications &amp; Achievements</h4>
        <ul class="resume-modal-list">${achHtml}</ul>
      </div>
    `);
  }

  function openModalHtml(html) {
    const backdrop = $("#modal-backdrop");
    const content = $("#modal-content");
    content.innerHTML = html;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("#modal-dialog").scrollTop = 0;
  }

  function openProjectModal(proj) {
    openModalHtml(`
      <span class="section-eyebrow mono">${proj.category} • ${proj.year} • ${proj.metric}</span>
      <h2 id="modal-title" class="modal-title">${proj.title}</h2>
      <p style="color: var(--text-muted);">${proj.pitch}</p>
      <img class="modal-hero-img" src="${proj.image}" alt="${proj.title} full preview" />

      <div class="modal-case-grid">
        <div class="modal-case-box">
          <h4>01 / The Problem</h4>
          <p>${proj.caseStudy.problem}</p>
        </div>
        <div class="modal-case-box">
          <h4>02 / The Solution</h4>
          <p>${proj.caseStudy.solution}</p>
        </div>
        <div class="modal-case-box">
          <h4>03 / My Role</h4>
          <p>${proj.caseStudy.role}</p>
        </div>
      </div>

      <span class="mini-heading mono">KEY ENGINEERING HIGHLIGHTS</span>
      <ul class="modal-highlights">
        ${proj.caseStudy.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>

      <span class="mini-heading mono">TECH STACK</span>
      <div class="tech-tags">
        ${proj.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
      </div>

      <div class="modal-footer-actions">
        <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
          <span>Open Live Demo</span>
          ${ICONS.external}
        </a>
        <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--glass">
          ${ICONS.github}
          <span>Inspect Source Code</span>
        </a>
      </div>
    `);
  }

  function openArticleModal(art) {
    openModalHtml(`
      <span class="section-eyebrow mono">${art.platform} • ${art.date} • ${art.readTime}</span>
      <h2 id="modal-title" class="modal-title">${art.title}</h2>
      <div class="tech-tags" style="margin-top: 12px;">
        ${art.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
      </div>
      <div class="article-body-paragraphs">
        ${art.body.map((p) => `<p>${p}</p>`).join("")}
      </div>
    `);
  }

  // ── 13. CONTACT SECTION, LIVE CLOCK & PAPER-ROCKET LAUNCH ─────────────────
  function initContact() {
    const c = DATA.contact;
    const p = DATA.profile;

    $("#contact-eyebrow").textContent = c.eyebrow;
    $("#contact-heading").textContent = c.heading;
    $("#contact-subheading").textContent = c.subheading;
    $("#contact-location").textContent = `${p.location} • ${p.timezoneLabel}`;

    const emailLink = $("#contact-email-text");
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;

    // Live timezone clock
    const timeEl = $("#contact-local-time");
    function updateClock() {
      try {
        timeEl.textContent = new Intl.DateTimeFormat("en-US", {
          timeZone: p.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        }).format(new Date());
      } catch {
        timeEl.textContent = new Date().toLocaleTimeString();
      }
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Copy email button
    $("#copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(p.email);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = p.email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      const label = $("#copy-email-label");
      label.textContent = "Copied!";
      showToast("Email copied to clipboard");
      setTimeout(() => {
        label.textContent = "Copy";
      }, 2000);
    });

    // Social tiles
    $("#contact-socials-grid").innerHTML = p.socials
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="contact-social-card">
          <span class="contact-social-icon">${ICONS[s.icon] || ICONS.external}</span>
          <div>
            <span class="contact-social-name">${s.name}</span>
            <span class="contact-social-handle mono">${s.handle}</span>
          </div>
        </a>`
      )
      .join("");

    // Selectable project-type topic pills
    let selectedTopic = c.projectTypes[0];
    const topicsEl = $("#contact-topic-pills");
    topicsEl.innerHTML = c.projectTypes
      .map(
        (topic, i) => `
        <button type="button" class="topic-pill ${i === 0 ? "is-selected" : ""}" data-topic="${topic}">
          ${topic}
        </button>`
      )
      .join("");

    topicsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-topic]");
      if (!btn) return;
      selectedTopic = btn.dataset.topic;
      $$("[data-topic]", topicsEl).forEach((b) =>
        b.classList.toggle("is-selected", b === btn)
      );
    });

    // Contact Form Validation + Rocket Launch + Confetti
    const form = $("#contact-form");
    const launchBtn = $("#launch-btn");
    const feedback = $("#form-feedback");

    const setFieldError = (inputId, msg) => {
      const input = $(inputId);
      const field = input.closest(".form-field");
      const errEl = $(inputId.replace("input-", "error-"));
      field.classList.toggle("has-error", Boolean(msg));
      if (errEl) errEl.textContent = msg;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#input-name").value.trim();
      const email = $("#input-email").value.trim();
      const message = $("#input-message").value.trim();

      let valid = true;
      if (name.length < 2) {
        setFieldError("#input-name", "Please enter your name.");
        valid = false;
      } else setFieldError("#input-name", "");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("#input-email", "Please enter a valid email address.");
        valid = false;
      } else setFieldError("#input-email", "");

      if (message.length < 10) {
        setFieldError("#input-message", "Please write at least 10 characters so I have context.");
        valid = false;
      } else setFieldError("#input-message", "");

      if (!valid) return;

      // Launch paper-rocket animation
      launchBtn.classList.add("is-launching");
      launchBtn.disabled = true;

      const btnRect = launchBtn.getBoundingClientRect();

      let delivered = false;
      if (p.formEndpoint) {
        try {
          const res = await fetch(p.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name,
              email,
              _replyto: email,
              _subject: `[Portfolio] ${selectedTopic} — from ${name}`,
              topic: selectedTopic,
              message,
              _template: "table",
              _captcha: "false"
            })
          });
          delivered = res.ok;
        } catch {
          delivered = false;
        }
      }

      setTimeout(() => {
        if (window.ORBIT_GRAPHICS) {
          window.ORBIT_GRAPHICS.launchConfetti(
            btnRect.left + btnRect.width * 0.5,
            btnRect.top + btnRect.height * 0.3
          );
        }
        if (delivered || !p.formEndpoint) {
          feedback.textContent = `Message sent, ${name}! Your "${selectedTopic}" inquiry has been delivered to ${p.email}.`;
        } else {
          const mailto = `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(
            `[${selectedTopic}] From ${name}`
          )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
          feedback.innerHTML = `Thanks, ${name}! If you're viewing locally, <a href="${mailto}" style="text-decoration:underline;font-weight:600;">click here to send directly via your email app</a>.`;
        }
        feedback.classList.add("is-visible");
        showToast("Message launched!");
        form.reset();

        setTimeout(() => {
          launchBtn.classList.remove("is-launching");
          launchBtn.disabled = false;
        }, 700);
      }, 420);
    });
  }

  // ── 13B. INTERACTIVE "ASK SRUJAN'S AI" PORTFOLIO ASSISTANT ────────────────
  function initAiAssistant() {
    const fab = $("#ai-fab");
    const panel = $("#ai-chat-panel");
    const closeBtn = $("#ai-chat-close");
    const messagesEl = $("#ai-chat-messages");
    const promptsEl = $("#ai-quick-prompts");
    const form = $("#ai-chat-form");
    const input = $("#ai-chat-input");
    if (!fab || !panel || !messagesEl || !form || !input) return;

    const quickPrompts = [
      "Projects & live demos",
      "Skills & CS stack",
      "Education & CGPA",
      "Certificates & Sports",
      "How to contact?"
    ];

    function addMsg(html, sender) {
      const div = document.createElement("div");
      div.className = `ai-msg ai-msg--${sender}`;
      if (sender === "user") div.textContent = html;
      else div.innerHTML = html;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function buildReply(rawText) {
      const q = rawText.toLowerCase();
      const p = DATA.profile;

      if (/(project|smart|navigator|voice|authguard|demo|work|built)/.test(q)) {
        const list = DATA.projects.items
          .map(
            (proj) =>
              `• <strong>${proj.title}</strong> — ${proj.pitch} (<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo</a> · <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>)`
          )
          .join("<br><br>");
        return `Here are ${p.firstName}'s featured live projects:<br><br>${list}`;
      }

      if (/(skill|tech|stack|c\+\+|java|python|sql|dbms|dsa|prompt|react|typescript|language)/.test(q)) {
        const names = DATA.skills.items.map((s) => s.name).join(", ");
        return `${p.firstName} works across <strong>${DATA.skills.items.length} core skills</strong>: ${names}. His primary focus is combining CS fundamentals (C/C++, Java, DSA, SQL) with <strong>AI/ML Prompting</strong> and modern web development.`;
      }

      if (/(edu|college|mite|cgpa|puc|10th|school|degree|score|percentage|grade|karkala|sringeri)/.test(q)) {
        const edu = DATA.timeline.items
          .map((e) => `• <strong>${e.role}</strong> — ${e.organization} (${e.location})`)
          .join("<br>");
        return `${p.firstName}'s academic track record:<br><br>${edu}`;
      }

      if (/(cert|nptel|award|achiev|sport|athlet|long jump|prize|vision|hobby|stamp)/.test(q)) {
        const badges = DATA.achievements.badges
          .map((b) => {
            const viewUrl = b.previewImage || b.credentialUrl;
            const link = viewUrl
              ? ` — <a href="${viewUrl}" target="_blank" rel="noopener noreferrer">View</a>`
              : "";
            return `• <strong>${b.title}</strong> (${b.issuer})${link}`;
          })
          .join("<br>");
        return `Highlights & achievements:<br><br>${badges}<br><br>Outside tech, ${p.firstName} is a <strong>State-Level Long Jump Athlete</strong> and enjoys <strong>Stamp Collection</strong>.`;
      }

      if (/(contact|email|hire|intern|linkedin|github|reach|message)/.test(q)) {
        return `You can reach ${p.fullName} directly at <a href="mailto:${p.email}">${p.email}</a>, connect on <a href="${p.socials[1]?.url || "#"}" target="_blank" rel="noopener noreferrer">LinkedIn</a>, inspect code on <a href="${p.socials[0]?.url || "#"}" target="_blank" rel="noopener noreferrer">GitHub</a>, or use the <a href="#contact">Contact Form</a> below.`;
      }

      if (/(resume|cv|pdf|download)/.test(q)) {
        return `You can open ${p.firstName}'s resume right here: <a href="${p.resumeUrl}" data-open-resume>View / Download Resume ↗</a>`;
      }

      if (/^(hi|hello|hey|yo|sup|greetings)\b/.test(q)) {
        return `Hi there! I'm ${p.firstName}'s portfolio assistant. Ask me about his <strong>projects</strong>, <strong>skills</strong>, <strong>CGPA &amp; education</strong>, <strong>NPTEL certification</strong>, <strong>Long Jump athletics</strong>, or <strong>contact info</strong>.`;
      }

      return `${p.fullName} is a 3rd-year CS student at <strong>MITE (CGPA 8.54)</strong> from Sringeri, India who builds AI/ML &amp; web apps like <strong>Smart Navigator</strong> and <strong>voice-check</strong>. Try tapping one of the quick topics below to explore!`;
    }

    function handleQuery(text) {
      const clean = text.trim();
      if (!clean) return;
      addMsg(clean, "user");
      setTimeout(() => addMsg(buildReply(clean), "bot"), 180);
    }

    function setOpen(open) {
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      fab.setAttribute("aria-expanded", String(open));
      if (open) input.focus();
    }

    // Initial welcome message + quick prompt chips
    addMsg(
      `Hi! I'm <strong>${DATA.profile.firstName}'s AI Assistant</strong>. Ask me anything about his projects, skills, education, or achievements!`,
      "bot"
    );

    if (promptsEl) {
      promptsEl.innerHTML = quickPrompts
        .map((q) => `<button type="button" class="ai-chip" data-ai-prompt="${q}">${q}</button>`)
        .join("");
      promptsEl.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-ai-prompt]");
        if (chip) handleQuery(chip.dataset.aiPrompt);
      });
    }

    fab.addEventListener("click", () => setOpen(!panel.classList.contains("is-open")));
    closeBtn?.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) setOpen(false);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      handleQuery(val);
    });
  }

  // ── 14. SCROLL REVEAL OBSERVER ─────────────────────────────────────────────
  let revealObserver = null;

  function observeReveals() {
    const els = $$(".reveal:not(.is-visible)");
    if (
      prefersReducedMotion() ||
      window.location.search.includes("nopreload") ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = Number(entry.target.dataset.delay || 0);
            if (delay > 0) {
              setTimeout(() => entry.target.classList.add("is-visible"), delay);
            } else {
              entry.target.classList.add("is-visible");
            }
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
      );
    }

    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initCardSpotlights() {
    if (prefersReducedMotion()) return;
    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const card = e.target.closest(".glass-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--spot-y", `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  // ── BOOTSTRAP ──────────────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initTheme();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjectsSection();
    renderTimelineSection();
    renderAchievements();
    renderTestimonialsAndArticles();
    initModal();
    initContact();
    initAiAssistant();
    initNavigation();
    initCursor();
    initCardSpotlights();
    observeReveals();

    if (window.ORBIT_GRAPHICS) {
      starfieldCtrl = window.ORBIT_GRAPHICS.initStarfield($("#starfield-canvas"));
      planetCtrl = window.ORBIT_GRAPHICS.initPlanet3D($("#planet-canvas"));
    }

    // If opened with a hash (e.g. #projects), snap cleanly then enable smooth scrolling
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        updateTimelineBeam();
      }
    }

    if (!prefersReducedMotion()) {
      requestAnimationFrame(() => {
        document.documentElement.classList.add("smooth-scroll");
      });
    }
  });
})();
