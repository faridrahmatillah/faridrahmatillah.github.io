(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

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
    if (window.innerWidth >= 768) setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* ---------- header state, active nav, back-to-top ---------- */
  const header = $("#site-header");
  const toTop = $("#to-top");
  const navLinks = $$(".nav-link");
  const sections = ["about", "skills", "projects", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateOnScroll = () => {
    const y = window.scrollY;
    let currentId = "";

    sections.forEach((section) => {
      if (section.offsetTop <= y + 160) currentId = section.id;
    });

    const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 4;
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

    header?.classList.toggle("is-scrolled", y > 12);
    if (toTop) toTop.hidden = y < 600;
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateOnScroll();
        ticking = false;
      });
    },
    { passive: true }
  );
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

  /* ---------- copy email ---------- */
  const copyButton = $("#copy-email");
  const copyStatus = $("#copy-email-status");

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

    try {
      await copyText(email);
      if (copyStatus) copyStatus.textContent = "tersalin ✓";
    } catch {
      if (copyStatus) copyStatus.textContent = "gagal menyalin";
    }

    window.setTimeout(() => {
      if (copyStatus) copyStatus.textContent = "salin";
    }, 2200);
  });

  /* ---------- footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
