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

test("keyboard users can reach navigation and contact actions", async (context) => {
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

  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(`http://127.0.0.1:${address.port}/`);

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

  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`http://127.0.0.1:${address.port}/`);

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

  const pageContext = await browser.newContext();
  await pageContext.addInitScript(() => {
    delete window.IntersectionObserver;
  });
  const page = await pageContext.newPage();
  await page.goto(`http://127.0.0.1:${address.port}/`);

  const firstReveal = page.locator("[data-reveal]").first();
  assert.equal(await firstReveal.evaluate((element) => getComputedStyle(element).opacity), "1");
  assert.equal(await page.getByRole("heading", { name: "Engineering leadership, made tangible." }).isVisible(), true);
});
