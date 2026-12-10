(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {
    profile: { email: "rashidkhan629641@gmail.com", phone: "8327637451" },
    skills: [],
    coursework: [],
    projects: []
  };

  const skillsGrid = document.getElementById("skillsGrid");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectFilters = document.getElementById("projectFilters");
  const courseworkList = document.getElementById("courseworkList");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalYear = document.getElementById("modalYear");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTools = document.getElementById("modalTools");
  const contactForm = document.getElementById("contactForm");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("currentYear");

  let activeCategory = "All";
  let toastTimer = null;
  let lastFocusedElement = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function getDiagramSvg(type) {
    if (type === "wave") {
      return `
        <svg viewBox="0 0 280 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <line x1="12" y1="48" x2="268" y2="48" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 4"/>
          <path d="M16 48 C34 14, 52 14, 70 48 C88 82, 106 82, 124 48 C142 14, 160 14, 178 48 C196 82, 214 82, 232 48 C244 26, 256 26, 266 48" stroke="#5eead4" stroke-width="2" fill="none"/>
          <path d="M16 48 C40 30, 64 30, 88 48 C112 66, 136 66, 160 48 C184 30, 208 30, 232 48 C248 60, 258 58, 266 48" stroke="#e2b764" stroke-width="1.5" stroke-opacity="0.7" fill="none"/>
        </svg>
      `;
    }

    if (type === "logic") {
      return `
        <svg viewBox="0 0 280 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M30 30 H75 M30 66 H75" stroke="rgba(255,255,255,0.3)" stroke-width="1.6"/>
          <path d="M75 20 H108 C126 20, 136 33, 136 48 C136 63, 126 76, 108 76 H75 Z" stroke="#e2b764" stroke-width="1.8" fill="rgba(226,183,100,0.08)"/>
          <path d="M136 48 H172" stroke="#5eead4" stroke-width="1.8"/>
          <rect x="172" y="28" width="54" height="40" rx="6" stroke="#5eead4" stroke-width="1.6" fill="rgba(94,234,212,0.08)"/>
          <text x="199" y="52" text-anchor="middle" fill="#f3f4f6" font-family="JetBrains Mono, monospace" font-size="11">SUM</text>
          <path d="M226 48 H254" stroke="rgba(255,255,255,0.3)" stroke-width="1.6"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 280 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="86" y="18" width="108" height="60" rx="8" fill="rgba(226,183,100,0.07)" stroke="#e2b764" stroke-width="1.6"/>
        <rect x="104" y="30" width="72" height="36" rx="4" fill="rgba(94,234,212,0.07)" stroke="rgba(94,234,212,0.55)" stroke-width="1.2"/>
        <text x="140" y="52" text-anchor="middle" fill="#e2b764" font-family="JetBrains Mono, monospace" font-size="11">IC CORE</text>
        <path d="M54 34 H86 M54 48 H86 M54 62 H86 M194 34 H226 M194 48 H226 M194 62 H226" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      </svg>
    `;
  }

  function renderSkills() {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = "";

    data.skills.forEach((skill) => {
      const card = document.createElement("article");
      card.className = "skill-card reveal";

      const top = document.createElement("div");
      top.className = "skill-card-top";

      const title = document.createElement("h3");
      title.className = "skill-name";
      title.textContent = skill.name;

      const badge = document.createElement("span");
      badge.className = "skill-badge";
      badge.textContent = skill.badge;

      top.appendChild(title);
      top.appendChild(badge);

      const summary = document.createElement("p");
      summary.className = "skill-summary";
      summary.textContent = skill.summary;

      const list = document.createElement("ul");
      list.className = "skill-topics";
      skill.topics.forEach((topic) => {
        const li = document.createElement("li");
        li.textContent = topic;
        list.appendChild(li);
      });

      card.appendChild(top);
      card.appendChild(summary);
      card.appendChild(list);
      skillsGrid.appendChild(card);
    });
  }

  function renderCoursework() {
    if (!courseworkList) return;
    courseworkList.innerHTML = "";
    data.coursework.forEach((subject) => {
      const li = document.createElement("li");
      li.textContent = subject;
      courseworkList.appendChild(li);
    });
  }

  function renderFilters() {
    if (!projectFilters) return;
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    projectFilters.innerHTML = "";

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (category === activeCategory ? " active" : "");
      btn.textContent = category;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = category;
        renderFilters();
        renderProjects();
      });
      projectFilters.appendChild(btn);
    });
  }

  function openProjectModal(project) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;

    modalCategory.textContent = project.category;
    modalYear.textContent = project.year;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTools.innerHTML = "";
    project.tools.forEach((tool) => {
      const span = document.createElement("span");
      span.className = "tag-chip";
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";

    const filtered =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((project) => project.category === activeCategory);

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card reveal is-visible";

      const thumb = document.createElement("div");
      thumb.className = "project-thumb";
      thumb.innerHTML = getDiagramSvg(project.diagramType);

      const meta = document.createElement("div");
      meta.className = "project-meta";

      const cat = document.createElement("span");
      cat.className = "mono-tag";
      cat.textContent = project.category;

      const yr = document.createElement("span");
      yr.className = "mono-muted";
      yr.textContent = project.year;

      meta.appendChild(cat);
      meta.appendChild(yr);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = project.summary;

      const footer = document.createElement("div");
      footer.className = "project-footer";

      const tags = document.createElement("div");
      tags.className = "tag-row";
      project.tools.forEach((tool) => {
        const chip = document.createElement("span");
        chip.className = "tag-chip";
        chip.textContent = tool;
        tags.appendChild(chip);
      });

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "details-btn";
      detailsBtn.textContent = "Architecture Notes →";
      detailsBtn.addEventListener("click", () => openProjectModal(project));

      footer.appendChild(tags);
      footer.appendChild(detailsBtn);

      card.appendChild(thumb);
      card.appendChild(meta);
      card.appendChild(title);
      card.appendChild(summary);
      card.appendChild(footer);

      projectsGrid.appendChild(card);
    });
  }

  function setupCopyButtons() {
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
          } else {
            const temp = document.createElement("textarea");
            temp.value = value;
            temp.style.position = "fixed";
            temp.style.opacity = "0";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          showToast(`Copied: ${value}`);
        } catch (_err) {
          showToast("Unable to copy automatically.");
        }
      });
    });
  }

  function setupSmoothNavigation() {
    const header = document.querySelector(".site-header");
    const navLinks = document.querySelectorAll(".primary-nav .nav-link");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;

        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        event.preventDefault();

        // Ensure target section content is immediately visible on jump
        targetEl.querySelectorAll(".reveal").forEach((el) => {
          el.classList.add("is-visible");
        });
        if (targetEl.classList.contains("reveal")) {
          targetEl.classList.add("is-visible");
        }

        const headerOffset = header ? header.offsetHeight + 12 : 84;
        const targetTop =
          href === "#top"
            ? 0
            : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);

        window.scrollTo({
          top: targetTop,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });

        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === href);
        });

        if (primaryNav && navToggle) {
          primaryNav.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        }

        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", href);
        }
      });
    });
  }

  function setupMobileNav() {
    if (!navToggle || !primaryNav) return;

    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupRevealAndActiveNav() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = document.querySelectorAll(".primary-nav .nav-link");
    if (!sections.length || !navLinks.length) return;

    const updateActiveLink = () => {
      const scrollPos = window.scrollY + 140;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (atBottom) {
        const lastId = sections[sections.length - 1].getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${lastId}`);
        });
        return;
      }

      let currentId = "";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.getAttribute("id") || "";
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", currentId !== "" && link.getAttribute("href") === `#${currentId}`);
      });
    };

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
  }

  function setupContactForm() {
    if (!contactForm) return;
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("messageSubject").value.trim();
      const body = document.getElementById("messageBody").value.trim();

      if (!name || !email || !subject || !body) {
        showToast("Please fill in all fields before sending.");
        return;
      }

      const recipient = data.profile.email || "rashidkhan629641@gmail.com";
      const composedBody = `From: ${name} (${email})\n\n${body}`;
      const mailtoUrl =
        `mailto:${encodeURIComponent(recipient)}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(composedBody)}`;

      window.location.href = mailtoUrl;
      showToast("Opening your email client...");
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  renderSkills();
  renderCoursework();
  renderFilters();
  renderProjects();
  setupCopyButtons();
  setupSmoothNavigation();
  setupMobileNav();
  setupRevealAndActiveNav();
  setupContactForm();
})();
