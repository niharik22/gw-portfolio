import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

import { createPortfolioServer } from "../scripts/server.mjs";

const chromeExecutable =
  process.env.CHROME_EXECUTABLE ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const listen = (server) =>
  new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve(server.address()));
  });

const closeServer = (server) =>
  new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

const openTestPortfolio = async (context, options = {}) => {
  const server = createPortfolioServer();
  const address = await listen(server);
  const browser = await chromium.launch({
    executablePath: chromeExecutable,
    headless: true,
  });

  context.after(async () => {
    await browser.close();
    await closeServer(server);
  });

  const browserContext = options.beforePage || options.contextOptions
    ? await browser.newContext(options.contextOptions)
    : undefined;
  if (options.beforePage) await options.beforePage(browserContext);

  const page = browserContext
    ? await browserContext.newPage()
    : await browser.newPage({ viewport: options.viewport });
  await page.goto(`http://127.0.0.1:${address.port}/`);
  return page;
};

test("keyboard users can reach navigation and contact actions", async (context) => {
  const page = await openTestPortfolio(context, {
    viewport: { width: 1280, height: 800 },
  });

  const reachedHrefs = [];
  for (let index = 0; index < 14; index += 1) {
    await page.keyboard.press("Tab");
    reachedHrefs.push(await page.evaluate(() => document.activeElement?.getAttribute("href")));
  }

  for (const expectedHref of [
    "#work",
    "#accelerators",
    "#focus",
    "#career",
    "#contact",
    "mailto:niharikofficial@gmail.com",
    "https://github.com/niharik22",
    "https://www.linkedin.com/in/niharik-kalpam/",
  ]) {
    assert.ok(reachedHrefs.includes(expectedHref), `${expectedHref} is keyboard reachable`);
  }
});

test("mobile menu is keyboard operable and closes after navigation", async (context) => {
  const page = await openTestPortfolio(context, {
    viewport: { width: 390, height: 844 },
  });

  const menuButton = page.getByRole("button", { name: "Toggle navigation" });
  await menuButton.focus();
  await page.keyboard.press("Enter");
  assert.equal(await menuButton.getAttribute("aria-expanded"), "true");

  await page.keyboard.press("Escape");
  assert.equal(await menuButton.getAttribute("aria-expanded"), "false");

  await page.keyboard.press("Enter");
  await page.getByRole("link", { name: "Work", exact: true }).press("Enter");
  assert.equal(await menuButton.getAttribute("aria-expanded"), "false");
  assert.equal(new URL(page.url()).hash, "#work");
});

test("browsers without IntersectionObserver retain visible static content", async (context) => {
  const page = await openTestPortfolio(context, {
    beforePage: async (browserContext) => {
      await browserContext.addInitScript(() => {
        delete window.IntersectionObserver;
      });
    },
  });

  const firstReveal = page.locator("[data-reveal]").first();
  assert.equal(await firstReveal.evaluate((element) => getComputedStyle(element).opacity), "1");
  assert.equal(await page.getByRole("heading", { name: "Engineering leadership, made tangible." }).isVisible(), true);
});

test("reduced-motion users receive visible static content", async (context) => {
  const page = await openTestPortfolio(context, {
    contextOptions: { reducedMotion: "reduce" },
  });

  const firstReveal = page.locator("[data-reveal]").first();
  assert.equal(await firstReveal.evaluate((element) => getComputedStyle(element).opacity), "1");
  assert.ok(
    ["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(
      await firstReveal.evaluate((element) => getComputedStyle(element).transform),
    ),
  );
});
