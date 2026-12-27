(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");

  const setTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("amaisel-theme", theme);
    const isDark = theme === "dark";
    if (iconSun && iconMoon) {
      iconSun.style.display = isDark ? "block" : "none";
      iconMoon.style.display = isDark ? "none" : "block";
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  };

  const saved = localStorage.getItem("amaisel-theme");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved || (prefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  // Category filter
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const sections = Array.from(
    document.querySelectorAll("section[data-category]")
  );
  const filterCount = document.getElementById("filter-count");

  const updateFilter = (filter) => {
    let visibleCards = 0;
    sections.forEach((section) => {
      const cards = Array.from(section.querySelectorAll(".project-card"));
      let sectionCount = 0;
      cards.forEach((card) => {
        const category = card.dataset.category || section.dataset.category;
        const match = filter === "all" || category === filter;
        card.hidden = !match;
        if (match) sectionCount += 1;
      });
      section.hidden = sectionCount === 0;
      visibleCards += sectionCount;
    });
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (filterCount) {
      filterCount.textContent = `${visibleCards} ${
        visibleCards === 1 ? "project" : "projects"
      }`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateFilter(btn.dataset.filter));
  });
  // In-page navigation should reveal a section hidden by the active filter.
  document.querySelectorAll('.site-nav a[href^="#"], .hero-actions a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => updateFilter("all"));
  });
  updateFilter("all");

  // Lightbox for charts, GIFs, and screenshots
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-zoomable]").forEach((media) => {
    const img = media.querySelector("img");
    if (!img) return;
    media.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.alt;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
