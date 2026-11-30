"use strict";
// Interaction runtime adapted directly from RAMI, preserving navigation and welcome animation.
(() => {
  const root = document.documentElement;
  const languageButtons = document.querySelectorAll(".lang button");
  const localizedText = document.querySelectorAll("[data-i]");
  const localizedImages = document.querySelectorAll("[data-i-alt]");
  const nav = document.querySelector("#navigation");
  const menu = document.querySelector("#menu");
  const navLinks = [...nav.querySelectorAll("a")];
  const themeButton = document.querySelector("#themeToggle");
  const isGuide = root.dataset.page === "services";

  function setTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === "dark";
    const strings = T[root.lang];
    themeButton.textContent = dark ? "☀" : "☾";
    themeButton.title = dark ? strings.dayMode : strings.nightMode;
    themeButton.setAttribute("aria-label", themeButton.title);
    themeButton.setAttribute("aria-pressed", String(dark));
    try {
      localStorage.setItem("alsafa-rasha-theme", theme);
    } catch {}
  }

  let savedTheme = "light";
  try {
    if (localStorage.getItem("alsafa-rasha-theme") === "dark") savedTheme = "dark";
  } catch {}
  themeButton.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  function setLanguage(language) {
    const selected = Object.hasOwn(T, language) ? language : "ar";
    const strings = T[selected];
    root.lang = selected;
    root.dir = selected === "ar" ? "rtl" : "ltr";
    localizedText.forEach((element) => {
      element.textContent = strings[element.dataset.i] ?? element.textContent;
    });
    localizedImages.forEach((image) => {
      image.alt = strings[image.dataset.iAlt] || image.alt;
    });
    languageButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.l === selected),
      );
    });
    menu.setAttribute("aria-label", strings.menuLabel);
    document.title = isGuide ? strings.guideTitle + " | AL SAFA" : strings.aT + " | AL SAFA";
    document.querySelector('meta[name="description"]').content = isGuide
      ? strings.guideIntro
      : strings.hsub;
    setTheme(root.dataset.theme || savedTheme);
    try {
      localStorage.setItem("alsafa-rasha-language", selected);
    } catch {}
    document.dispatchEvent(new CustomEvent("alsafa:language", {detail: {language: selected}}));
  }

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem("alsafa-rasha-language");
  } catch {}
  setLanguage(savedLanguage);
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.l));
  });

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }

  menu.addEventListener("click", () =>
    setMenu(!nav.classList.contains("open")),
  );
  navLinks.forEach((link) =>
    link.addEventListener("click", () => setMenu(false)),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });

  if ("IntersectionObserver" in window) {
    const sectionLinks = navLinks.filter((link) =>
      link.getAttribute("href").startsWith("#"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (!current) return;
        sectionLinks.forEach((link) => {
          const active = link.hash === "#" + current.target.id;
          link.classList.toggle("on", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    sectionLinks.forEach((link) => {
      const section = document.getElementById(link.hash.slice(1));
      if (section) observer.observe(section);
    });
  }

  const welcome = document.querySelector("#welcome");
  const brand = document.querySelector(".brand");
  const directEntry = !location.hash || location.hash === "#home";
  if (directEntry && typeof welcome?.showModal === "function") {
    const reducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    welcome.showModal();
    const timer = setTimeout(() => welcome.close(), reducedMotion ? 900 : 1900);

    document.querySelector("#skipWelcome").addEventListener("click", () => {
      welcome.close();
      brand.focus({ preventScroll: true });
    });
    welcome.addEventListener("animationend", (event) => {
      if (
        event.target === welcome &&
        event.animationName === "welcome-screen"
      ) {
        welcome.close();
      }
    });
    welcome.addEventListener(
      "close",
      () => {
        clearTimeout(timer);
        brand.classList.add("brand-ready");
      },
      { once: true },
    );
  } else {
    brand.classList.add("brand-ready");
  }

})();
