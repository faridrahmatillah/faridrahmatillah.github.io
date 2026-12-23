(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile menu ---------- */
  const menuToggle = $("#menu-toggle");
  const mobileMenu = $("#mobile-menu");
  const iconMenu = $("#icon-menu");
  const iconClose = $("#icon-close");

  const setMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    mobileMenu.classList.toggle("hidden", !open);
    iconMenu?.classList.toggle("hidden", open);
    iconClose?.classList.toggle("hidden", !open);
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });

  $$("#mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- header state, scroll progress, active nav, back-to-top ---------- */
  const header = $("#site-header");
  const toTop = $("#to-top");
  const scrollProgress = $("#scroll-progress");
  const navLinks = $$(".nav-link");
  const sections = ["about", "skills", "projects", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateOnScroll = () => {
    const y = window.scrollY;
    const doc = document.documentElement;
    let currentId = "";

    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + y;
      if (top <= y + 160) currentId = section.id;
    });

    const atBottom = window.innerHeight + y >= doc.scrollHeight - 4;
    if (atBottom && sections.length) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const maxScroll = doc.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
    if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;

    header?.classList.toggle("is-scrolled", y > 12);
    if (toTop) toTop.hidden = y < 600;
  };

  let ticking = false;
  const requestScrollUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateOnScroll();
      ticking = false;
    });
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateOnScroll();

  /* ---------- project filter ---------- */
  const filterButtons = $$(".filter-btn");
  const projectGrid = $("#project-grid");
  const projectCards = projectGrid ? $$("article[data-categories]", projectGrid) : [];
  const emptyState = $("#project-empty");

  const categoriesOf = (card) => (card.dataset.categories || "").split(/\s+/).filter(Boolean);

  const updateFilterCounts = () => {
    filterButtons.forEach((button) => {
      const filter = button.dataset.filter || "all";
      const count =
        filter === "all"
          ? projectCards.length
          : projectCards.filter((card) => categoriesOf(card).includes(filter)).length;
      const countEl = button.querySelector(".filter-count");
      if (countEl) countEl.textContent = String(count);
    });
  };

  const applyFilter = (filter) => {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const matches = filter === "all" || categoriesOf(card).includes(filter);
      card.hidden = !matches;
      card.classList.remove("card-enter");

      if (matches) {
        visibleCount += 1;
        card.classList.add("is-visible");
        // restart the entry animation
        void card.offsetWidth;
        card.classList.add("card-enter");
      }
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      applyFilter(button.dataset.filter || "all");
    });
  });

  updateFilterCounts();

  /* ---------- hero terminal ---------- */
  const terminalCmdEl = $("#terminal-cmd");
  const terminalOutputEl = $("#terminal-output");
  const terminalButtons = $$("[data-terminal-cmd]");
  const terminalSection = $("#home");

  const TERMINAL_OUTPUT = {
    whoami:
      '<p><span class="text-mist-50">Farid Rahmatillah</span> <span class="text-mist-500">//</span> mahasiswa Ilmu Komputer &amp; web developer.</p>',
    stack:
      '<p><span class="text-sky-glow">Laravel</span> <span class="text-mist-500">·</span> <span class="text-sky-glow">Node.js</span> <span class="text-mist-500">·</span> <span class="text-sky-glow">React</span> <span class="text-mist-500">·</span> <span class="text-sky-glow">Tailwind CSS</span> <span class="text-mist-500">·</span> <span class="text-sky-glow">MySQL</span></p><p class="text-mist-500">// ditambah PHP, Express, Gemini API, Docker</p>',
    projects:
      '<p><span class="text-mint-300">8 project</span> <span class="text-mist-500">//</span> 2 unggulan: <span class="text-mist-50">InventaHub</span>, <span class="text-mist-50">Smart-Chef-AI</span></p><p class="text-mist-400">3 baru: GempaWatch · TypeRush · gitreport</p>',
    contact:
      '<p><span class="text-mint-300">email</span> <span class="text-mist-500">→</span> faridrahmatillah972@gmail.com</p><p><span class="text-mint-300">github</span> <span class="text-mist-500">→</span> github.com/faridrahmatillah</p>',
  };

  if (terminalCmdEl && terminalOutputEl && terminalButtons.length) {
    const terminalKeys = Object.keys(TERMINAL_OUTPUT);
    let terminalTimer = null;
    let terminalRun = 0;
    let terminalInView = true;
    let terminalManual = false;
    let terminalNext = 1; // tampilkan "whoami" dulu, baru mulai dari "stack"

    const setTerminalActive = (key) => {
      terminalButtons.forEach((button) => {
        const active = button.dataset.terminalCmd === key;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    };

    const paintOutput = (key) => {
      terminalOutputEl.innerHTML = TERMINAL_OUTPUT[key] || "";
      terminalOutputEl.classList.remove("term-out-in");
      void terminalOutputEl.offsetWidth;
      terminalOutputEl.classList.add("term-out-in");
    };

    const stopAutoplay = () => {
      terminalRun += 1;
      if (terminalTimer) window.clearTimeout(terminalTimer);
      terminalTimer = null;
    };

    const typeAndShow = (key) => {
      stopAutoplay();
      const runId = terminalRun;
      setTerminalActive(key);
      terminalCmdEl.textContent = "";
      let index = 0;

      const step = () => {
        if (runId !== terminalRun) return;
        index += 1;
        terminalCmdEl.textContent = key.slice(0, index);

        if (index < key.length) {
          terminalTimer = window.setTimeout(step, 55);
          return;
        }

        terminalTimer = window.setTimeout(() => {
          if (runId !== terminalRun) return;
          paintOutput(key);
          if (terminalManual) return;

          terminalTimer = window.setTimeout(() => {
            if (runId !== terminalRun || terminalManual) return;
            if (!terminalInView) {
              terminalTimer = window.setTimeout(autoplay, 900);
              return;
            }
            autoplay();
          }, 3200);
        }, 160);
      };

      terminalTimer = window.setTimeout(step, 120);
    };

    const autoplay = () => {
      if (terminalManual) return;
      const key = terminalKeys[terminalNext % terminalKeys.length];
      terminalNext += 1;
      typeAndShow(key);
    };

    terminalButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
      button.addEventListener("click", () => {
        const key = button.dataset.terminalCmd;
        if (!key || !TERMINAL_OUTPUT[key]) return;
        terminalManual = true;
        stopAutoplay();
        setTerminalActive(key);
        terminalCmdEl.textContent = key;
        paintOutput(key);
      });
    });

    if (terminalSection && "IntersectionObserver" in window) {
      const terminalObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            terminalInView = entry.isIntersecting;
          });
        },
        { threshold: 0.15 }
      );
      terminalObserver.observe(terminalSection);
    }

    if (!prefersReducedMotion && terminalKeys.length > 1) {
      terminalTimer = window.setTimeout(autoplay, 1800);
    }
  }

  /* ---------- spotlight cards ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".spotlight").forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const mx = ((event.clientX - rect.left) / rect.width) * 100;
        const my = ((event.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--mx", `${mx.toFixed(1)}%`);
        el.style.setProperty("--my", `${my.toFixed(1)}%`);
      });
    });
  }

  /* ---------- copy email ---------- */
  const copyButton = $("#copy-email");
  const copyStatus = $("#copy-email-status");
  let copyResetTimer = null;

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  };

  copyButton?.addEventListener("click", async () => {
    const email = copyButton.dataset.email;
    if (!email) return;

    if (copyResetTimer) window.clearTimeout(copyResetTimer);

    try {
      await copyText(email);
      if (copyStatus) copyStatus.textContent = "tersalin ✓";
      copyButton.classList.add("is-copied");
    } catch {
      if (copyStatus) copyStatus.textContent = "gagal menyalin";
      copyButton.classList.remove("is-copied");
    }

    copyResetTimer = window.setTimeout(() => {
      if (copyStatus) copyStatus.textContent = "salin";
      copyButton.classList.remove("is-copied");
    }, 2200);
  });

  /* ---------- footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
