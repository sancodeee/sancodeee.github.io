"use strict";
const menu = document.getElementById("menu-btn");
const nav = document.getElementById("site-nav");
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
const sections = navLinks.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
const sourceMenu = document.querySelector(".source-menu");

function closeSourceMenu() {
  sourceMenu.open = false;
}
document.addEventListener("click", event => {
  if (!sourceMenu.contains(event.target) || event.target.closest("a")) closeSourceMenu();
});
sourceMenu.addEventListener("focusout", event => {
  if (event.relatedTarget && !sourceMenu.contains(event.relatedTarget)) closeSourceMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sourceMenu.open) {
    closeSourceMenu();
    sourceMenu.querySelector("summary").focus();
  }
});
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", portfolioLanguage.text(open ? "关闭导航" : "打开导航"));
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
window.matchMedia("(max-width: 880px)").addEventListener("change", closeSourceMenu);
document.addEventListener("keydown", event => { if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { setMenu(false); menu.focus(); } });
window.addEventListener("resize", () => {
  if (window.innerWidth > 880) setMenu(false);
  updateNav();
});
function updateNav() {
  const offset = 125;
  const page = document.documentElement;
  const maxScroll = page.scrollHeight - page.clientHeight;
  let active = null;
  // A short final section may never reach the activation line above the fold.
  if (maxScroll > 0 && page.scrollTop >= maxScroll - 2) {
    active = sections[sections.length - 1];
  } else {
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) active = section;
    }
  }
  for (const link of navLinks) {
    const isActive = active?.id === link.hash.slice(1);
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
let scheduled = false;
window.addEventListener("scroll", () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(() => { updateNav(); scheduled = false; });
  }
}, { passive: true });
window.addEventListener("pageshow", updateNav);
updateNav();
const themeButton = document.getElementById("theme-btn");
const html = document.documentElement;
const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>';
const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20.5 14.4A8.7 8.7 0 0 1 9.6 3.5a8.8 8.8 0 1 0 10.9 10.9Z"/></svg>';
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let themePreference;
try { themePreference = localStorage.getItem("sen-portfolio-theme"); } catch {}
let requestedTheme = themePreference === "light" ? "light" : "dark";

function updateThemeButton() {
  const dark = requestedTheme === "dark";
  themeButton.innerHTML = dark ? sun : moon;
  themeButton.setAttribute("aria-label", portfolioLanguage.text(dark ? "切换至浅色模式" : "切换至深色模式"));
}
function setTheme(theme) {
  html.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#141716" : "#f4f7f0";
  try { localStorage.setItem("sen-portfolio-theme", theme); } catch {}
}
document.addEventListener("portfolio:languagechange", () => {
  setMenu(menu.getAttribute("aria-expanded") === "true");
  updateThemeButton();
  requestAnimationFrame(updateNav);
});

function setUpThemeLamp() {
  const canvas = document.getElementById("theme-lamp");
  const faces = new Image();
  const speed = 0.75;
  const alternate = { light: false, dark: false };
  let renderer, run, frame;

  function loadFaces() {
    if (!reducedMotion.matches && !faces.src) faces.src = canvas.dataset.faces;
  }

  // Settle the last request even if a tab is hidden or motion is disabled mid-pull.
  function finish() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    run = null;
    canvas.hidden = true;
    if (html.dataset.theme !== requestedTheme) setTheme(requestedTheme);
  }

  function paint(now) {
    const { start, egg, off, variant, late } = run;
    const elapsed = Math.max(0, now - start) * speed;
    if (!faces.complete || typeof createLampRenderer !== "function") {
      // Give an early tap a short loading window without blocking the actual switch.
      if (now - start > 180) return finish();
      frame = requestAnimationFrame(paint);
      return;
    }
    if (!faces.naturalWidth) return finish();
    try {
      renderer ??= createLampRenderer(canvas, faces);
      if (elapsed >= renderer.trigger(egg, off) && html.dataset.theme !== requestedTheme) {
        setTheme(requestedTheme);
        if (!egg) alternate[requestedTheme] = !variant;
      }
      if (elapsed >= renderer.duration(egg, off, late)) return finish();
      renderer.draw({ day: html.dataset.theme === "light", clock: now, elapsed, egg, off, variant, late });
      canvas.hidden = false;
      frame = requestAnimationFrame(paint);
    } catch (error) {
      finish();
      console.warn("Theme animation unavailable", error);
    }
  }

  themeButton.addEventListener("click", () => {
    // A second tap before the cord is pulled cancels the pending switch.
    requestedTheme = requestedTheme === "dark" ? "light" : "dark";
    updateThemeButton();
    if (requestedTheme === html.dataset.theme || reducedMotion.matches || document.hidden) return finish();
    if (frame) cancelAnimationFrame(frame);
    const off = requestedTheme === "dark";
    const egg = Math.random() < 0.1 ? (off ? "trip" : "miss") : "";
    // Sample the visitor's local clock once per pull, even on a tab left open overnight.
    const hour = new Date().getHours();
    const late = hour >= 23 || hour < 6;
    run = { start: performance.now(), off, egg, late, variant: !egg && alternate[requestedTheme] };
    paint(run.start);
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && run) finish(); });
  window.addEventListener("pagehide", finish);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) finish();
    else loadFaces();
  });
  loadFaces();
}
setTheme(requestedTheme);
updateThemeButton();
setUpThemeLamp();

if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const labelObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.classList.add("in-view");
        labelObserver.unobserve(target);
      }
    }
  }, { threshold: 0.5 });
  document.querySelectorAll(".section-label").forEach(label => labelObserver.observe(label));
}

if ("IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.style.setProperty("--motion-state", isIntersecting ? "running" : "paused");
    }
  });
  document.querySelectorAll(".motion-surface").forEach(surface => motionObserver.observe(surface));
}

// Play on activation so even a quick click or keyboard press gets a visible release.
for (const control of document.querySelectorAll(".site-header :is(button:not(.language-picker), summary)")) {
  control.addEventListener("click", () => {
    if (reducedMotion.matches || !control.animate) return;
    control.animate([{ scale: ".95" }, { scale: "1" }], {
      id: "header-press",
      duration: 230,
      easing: "cubic-bezier(.2,1.75,.45,1)"
    });
  });
}

function setUpProjectDetails(details) {
  const chips = details.querySelectorAll(".project-stack .stack-tags > span");
  const cards = details.querySelectorAll(".responsibility-list > li");
  chips.forEach((chip, index) => chip.style.setProperty("--slot", Math.min(index + 1, 7)));

  // Reveal cards as they reach the reader, including the ones several screens down.
  if ("IntersectionObserver" in window && Element.prototype.animate) {
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !details.open) continue;
        observer.unobserve(target);
        if (reducedMotion.matches) continue;
        target.animate(
          [{ opacity: .55, transform: "translateY(9px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 320, delay: Math.min(order++, 3) * 45, easing: "cubic-bezier(.2,.78,.24,1)", fill: "backwards" }
        );
      }
    });
    const watchCards = () => {
      observer.disconnect();
      if (details.open) cards.forEach(card => observer.observe(card));
    };
    details.addEventListener("toggle", watchCards);
    watchCards();
  }

  const targetSelector = ".project-stack .stack-tags > span, .responsibility-list > li";
  let active = null;
  let releaseTimer = 0;

  function clearLight() {
    clearTimeout(releaseTimer);
    active?.removeAttribute("data-lit");
    active = null;
  }
  function highlightTarget(event) {
    const next = event.target.closest(targetSelector);
    if (next === active) return;
    clearLight();
    active = next;
    active?.setAttribute("data-lit", "");
  }
  details.addEventListener("pointerover", event => {
    if (event.pointerType !== "touch") highlightTarget(event);
  }, { passive: true });
  details.addEventListener("pointerdown", highlightTarget, { passive: true });
  details.addEventListener("pointerup", event => {
    if (event.pointerType !== "mouse") {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(clearLight, 300);
    }
  }, { passive: true });
  details.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") clearLight();
  });
  details.addEventListener("pointercancel", clearLight);
  details.addEventListener("toggle", () => { if (!details.open) clearLight(); });
}

document.querySelectorAll(".project-deepdive").forEach(setUpProjectDetails);

function setUpPointerGlow() {
  const glow = document.querySelector(".pointer-glow");
  if (!glow) return;
  const eligible = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  let frame = 0;
  let x = 0;
  let y = 0;

  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    glow.classList.remove("is-visible");
  }

  function paint() {
    frame = 0;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    glow.classList.add("is-visible");
  }

  function track(event) {
    if (event.pointerType !== "mouse") {
      hide();
      return;
    }
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function syncPreference() {
    if (eligible.matches) {
      document.addEventListener("pointermove", track, { passive: true });
    } else {
      document.removeEventListener("pointermove", track);
      hide();
    }
  }

  document.addEventListener("pointerout", event => { if (!event.relatedTarget) hide(); });
  document.addEventListener("pointerdown", event => { if (event.pointerType !== "mouse") hide(); }, { passive: true });
  document.addEventListener("pointercancel", hide);
  document.addEventListener("keydown", hide);
  document.addEventListener("visibilitychange", () => { if (document.hidden) hide(); });
  window.addEventListener("blur", hide);
  eligible.addEventListener("change", syncPreference);
  syncPreference();
}

setUpPointerGlow();

function setUpContact() {
  const button = document.querySelector(".contact-copy");
  if (!button) return;
  const address = document.getElementById("contact-address");
  const status = document.querySelector(".contact-status");
  let resetTimer;
  let message = "";

  function renderStatus() {
    status.textContent = portfolioLanguage.text(message);
    button.classList.toggle("is-copied", message === "已复制");
  }

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      message = "已复制";
    } catch {
      // Some embedded browsers block clipboard access. Leave the address selected.
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      message = "请手动复制邮箱地址";
    }
    renderStatus();
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      message = "";
      renderStatus();
    }, message === "已复制" ? 2000 : 5000);
  });

  document.addEventListener("portfolio:languagechange", renderStatus);
  button.hidden = false;
}
setUpContact();
