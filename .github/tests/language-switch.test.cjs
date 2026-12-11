// Run with node --test and Playwright Chromium installed.
const assert = require("node:assert/strict");
const path = require("node:path");
const { test } = require("node:test");
const { chromium } = require("playwright");

test("the green thumb responds on click while the outer switch follows the page wipe", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 1517, height: 955 }, reducedMotion: "no-preference" });
    const root = path.resolve(__dirname, "../..");
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== "https://portfolio.test") return route.abort();
      return route.fulfill({ path: path.join(root, url.pathname === "/" ? "index.html" : url.pathname) });
    });
    await page.goto("https://portfolio.test/");
    const picker = page.locator(".language-picker");
    await picker.waitFor();
    for (const target of ["en", "zh-CN"]) {
      const start = await picker.evaluate((button) => {
        const thumb = button.querySelector(".language-thumb");
        const oldX = button.getBoundingClientRect().x;
        const oldLanguage = document.documentElement.lang;
        button.click();
        return {
          pressed: button.getAttribute("aria-pressed"),
          sliding: thumb.getAnimations().some(animation => animation.transitionProperty === "transform"),
          samePosition: button.getBoundingClientRect().x === oldX,
          sameLanguage: document.documentElement.lang === oldLanguage
        };
      });
      assert.deepEqual(start, {
        pressed: String(target === "en"), sliding: true, samePosition: true, sameLanguage: true
      });
      await page.waitForFunction(() => document.getAnimations().some(a => a.animationName === "language-reveal"));
      // The root wipe owns the switch's position. A named snapshot would lift it above that wipe.
      assert.equal(await picker.evaluate(e => getComputedStyle(e).viewTransitionName), "none");
      await page.waitForFunction(lang => document.documentElement.lang === lang &&
        !document.documentElement.classList.contains("language-view-sweep"), target);
    }
  } finally {
    await browser.close();
  }
});
