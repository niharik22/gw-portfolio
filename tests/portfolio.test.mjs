import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { portfolio } from "../src/content.js";
import { renderPortfolioPage } from "../src/render.js";
import { validatePublicPortfolio } from "../src/validate.js";

test("recruiter can understand the role and contact Niharik from the opening experience", () => {
  const page = renderPortfolioPage(portfolio);

  assert.match(page, /Guidewire Integration Technical Lead/);
  assert.match(page, /Guidewire Certified Ace · Palisades · Cloud Integration/);
  assert.match(page, /mailto:niharikofficial@gmail\.com/);
  assert.match(page, /https:\/\/github\.com\/niharik22/);
  assert.match(page, /https:\/\/www\.linkedin\.com\/in\/niharik-kalpam\//);
  assert.doesNotMatch(page, /download[^>]*resume|resume[^<]*download/i);
});

test("public portfolio publishes all six recruiter-first sections in order", () => {
  const page = renderPortfolioPage(portfolio);
  const sectionIds = portfolio.sections.map(({ id }) => `id="${id}"`);

  const positions = sectionIds.map((id) => page.indexOf(id));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test("all approved Case Studies render their complete evidence-led narrative", () => {
  const page = renderPortfolioPage(portfolio);

  for (const title of [
    "Guidewire Platform Modernization",
    "Production Reliability &amp; Root-Cause Engineering",
    "Delivery Intelligence &amp; Knowledge Systems",
  ]) {
    assert.match(page, new RegExp(title));
  }

  assert.equal(portfolio.caseStudies.length, 3);
  for (const study of portfolio.caseStudies) {
    assert.ok(study.context);
    assert.ok(study.contribution);
    assert.ok(study.approach);
    assert.ok(study.evidence.length >= 1 && study.evidence.length <= 2);
    assert.ok(study.capabilities.length >= 1);
  }
});

test("AI Delivery Accelerators are unmistakably pilot work", () => {
  const page = renderPortfolioPage(portfolio);

  assert.equal(portfolio.accelerators.length, 2);
  assert.match(page, /Defect Root Cause &amp; Fix Advisor/);
  assert.match(page, /Cognitus AI Fabric/);
  assert.equal((page.match(/In design \/ pilot/g) ?? []).length, 2);
  assert.match(page, /Human review required/);
});

test("Technical Focus, career history, and selected credentials are complete", () => {
  const page = renderPortfolioPage(portfolio);

  for (const phrase of [
    "Guidewire Platforms",
    "Integration &amp; Reliability",
    "Applied AI for Delivery",
    "Bright Mind Enrichment &amp; Schooling",
    "Guidewire Certified Ace - InsuranceSuite Cloud Integration - Palisades",
    "AWS Certified Developer – Associate",
    "Oracle Certified Java Developer",
    "HackerRank Advanced SQL Certification",
  ]) {
    assert.match(page, new RegExp(phrase));
  }

  assert.doesNotMatch(page, /SAS Certified|Guidewire Certified Associate/i);
});

test("public copy passes claim-status and confidentiality safeguards", () => {
  assert.deepEqual(validatePublicPortfolio(portfolio), []);
});

test("rendered page exposes accessible navigation, landmarks, and portrait text", () => {
  const page = renderPortfolioPage(portfolio);

  assert.match(page, /class="skip-link" href="#main-content"/);
  assert.match(page, /<nav[^>]+aria-label="Primary navigation"/);
  assert.match(page, /<main id="main-content">/);
  assert.match(page, /<h1 id="home-heading">Guidewire Integration Technical Lead<\/h1>/);
  assert.match(page, /alt="Niharik Kalpam, Guidewire Integration Technical Lead"/);
  assert.match(page, /aria-expanded="false" aria-controls="site-navigation"/);
});

test("visual behavior preserves a static experience for reduced motion", async () => {
  const [styles, app] = await Promise.all([
    readFile(new URL("../styles.css", import.meta.url), "utf8"),
    readFile(new URL("../src/app.js", import.meta.url), "utf8"),
  ]);

  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(styles, /\.js \[data-reveal\][^{]*\{[^}]*opacity:\s*1;[^}]*transform:\s*none;/s);
  assert.match(app, /prefersReducedMotion\.matches/);
  assert.match(app, /if \(supportsIntersectionObserver\)/);
});

test("centralized content owns section order, navigation labels, and public section copy", () => {
  assert.deepEqual(
    portfolio.sections.map(({ key }) => key),
    ["hero", "work", "accelerators", "focus", "career", "contact"],
  );

  for (const section of portfolio.sections.filter(({ key }) => key !== "hero")) {
    assert.ok(section.kicker);
    assert.equal(section.heading.length, 2);
    assert.ok(section.description);
  }

  assert.deepEqual(
    portfolio.sections
      .filter(({ navigation }) => navigation)
      .map(({ navigation }) => navigation.label),
    ["Work", "Accelerators", "Focus", "Career", "Let’s talk"],
  );
});
