(() => {
  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const nav = document.querySelector("#primary-nav");
  const menu = document.querySelector(".menu-toggle");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const updateScroll = () => {
    const maxScroll = root.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
    root.style.setProperty("--scroll-progress", String(progress));
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });

  if (!reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("js-motion");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nav?.querySelectorAll("a").forEach((link) => {
          if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-24% 0px -62% 0px" });
    document.querySelectorAll("#features, #presets, #how-it-works, #faq").forEach((section) => sectionObserver.observe(section));
  } else {
    document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
  }

  const closeMenu = () => {
    header?.classList.remove("is-menu-open");
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", "Open navigation");
  };
  menu?.addEventListener("click", () => {
    const isOpen = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    header?.classList.toggle("is-menu-open", isOpen);
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (header?.classList.contains("is-menu-open") && !header.contains(event.target)) closeMenu();
  });

  const presetData = {
    space: {
      title: "Liquid Space",
      summary: "A spacious, drifting sound with soft room and stereo movement.",
      badge: "LIQUID SPACE",
      hue: "190deg",
      tags: "Spatial · Reverb · EQ"
    },
    studio: {
      title: "Studio",
      summary: "A focused listening shape for clear detail and balanced tone.",
      badge: "STUDIO",
      hue: "204deg",
      tags: "EQ · Tone · Clarity"
    },
    night: {
      title: "Night Drive",
      summary: "A smooth, atmospheric profile with a little extra depth.",
      badge: "NIGHT DRIVE",
      hue: "250deg",
      tags: "Warmth · Space · Stereo"
    },
    slow: {
      title: "Slowed + Reverb",
      summary: "A lower-pitch feel with a wider, more spacious tail.",
      badge: "SLOWED + REVERB",
      hue: "285deg",
      tags: "Pitch · Reverb · Space"
    }
  };
  const presetButtons = document.querySelectorAll("[data-preset]");
  const presetStage = document.querySelector("#preset-stage");
  const presetLab = presetStage?.closest(".preset-lab");
  const presetTitle = document.querySelector("#preset-title");
  const presetDescription = document.querySelector("#preset-description");
  const stageBadge = document.querySelector("#stage-badge-name");
  const heroPresetName = document.querySelector("#hero-preset-name");
  const heroPresetTags = document.querySelector("#hero-preset-tags");

  presetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.preset;
      const preset = presetData[id];
      if (!preset) return;
      presetButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
      presetStage?.setAttribute("data-preset", id);
      presetLab?.style.setProperty("--preset-hue", preset.hue);
      if (presetTitle) presetTitle.textContent = preset.title;
      if (presetDescription) presetDescription.textContent = preset.summary;
      if (stageBadge) stageBadge.textContent = preset.badge;
      if (heroPresetName) heroPresetName.textContent = preset.title;
      if (heroPresetTags) heroPresetTags.textContent = preset.tags;
    });
  });

  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", ((event.clientX - bounds.left) / bounds.width * 100) + "%");
      card.style.setProperty("--spot-y", ((event.clientY - bounds.top) / bounds.height * 100) + "%");
    }, { passive: true });
  });
})();

