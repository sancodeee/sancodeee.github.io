// Run with node --test and Playwright Chromium installed.
const assert = require("node:assert/strict");
const path = require("node:path");
const { test } = require("node:test");
const { chromium } = require("playwright");

async function openPortfolio(t) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const root = path.resolve(__dirname, "../..");
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== "https://portfolio.test") return route.abort();
    return route.fulfill({ path: path.join(root, url.pathname, url.pathname.endsWith("/") ? "index.html" : "") });
  });
  await page.goto("https://portfolio.test/open-source/");
  return page;
}

test("project text stays stacked and controls fit in both languages", async t => {
  const page = await openPortfolio(t);
  for (const language of ["zh-CN", "en"]) {
    if (language === "en") await page.locator(".language-picker").click();
    for (const width of [320, 390, 768, 881, 1024, 1440]) {
      await page.setViewportSize({ width, height: 840 });
      const problems = await page.evaluate(() => {
        const errors = [];
        const root = document.documentElement;
        if (root.scrollWidth > root.clientWidth) errors.push("horizontal overflow");
        const cards = document.querySelectorAll("#project-catalog article");
        if (!cards.length) errors.push("empty catalog");
        for (const card of cards) {
          let last = card.getBoundingClientRect().top;
          for (const child of card.children) {
            const box = child.getBoundingClientRect();
            if (box.top < last || child.scrollWidth > child.clientWidth + 1) errors.push(card.id);
            last = box.bottom;
          }
        }
        for (const row of document.querySelectorAll(".open-actions, .case-meta:has(.case-state)")) {
          const [first, second] = [...row.children].map(el => el.getBoundingClientRect());
          if (second.top >= first.bottom || second.left < first.right) errors.push(row.className);
        }
        return errors;
      });
      assert.deepEqual(problems, [], language + " at " + width);
    }
  }
});

test("project links resolve and the demo keeps its state across language and theme changes", async t => {
  const page = await openPortfolio(t);
  const missing = await page.locator('main a[href^="#"]').evaluateAll(links =>
    links.filter(link => !document.getElementById(link.hash.slice(1))).map(link => link.hash));
  assert.deepEqual(missing, []);
  const toggle = page.locator(".worktrees button").last();
  const undo = page.locator("#undo-worktree");
  assert.equal(await toggle.getAttribute("aria-pressed"), "false");
  await toggle.click();
  await page.locator(".language-picker").click();
  await page.locator("#theme-btn").click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.doesNotMatch(await page.locator("main").innerText(), /\p{Script=Han}/u);
  assert.equal(await toggle.innerText(), "Visible");
  await undo.click();
  assert.equal(await toggle.innerText(), "Hidden");
  assert.equal(await undo.isDisabled(), true);
  await page.locator(".demo-note a").click();
  const header = await page.locator(".site-header").boundingBox();
  const project = await page.locator("#worktree-lens").boundingBox();
  assert.ok(project.y >= header.height && project.y < page.viewportSize().height);
});
