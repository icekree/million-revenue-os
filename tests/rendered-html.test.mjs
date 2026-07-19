import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  analyzeShopifyCsv,
  parseCsvText,
} from "../lib/shopifyCsvAudit.js";

const root = new URL("../", import.meta.url);

test("exposes the Build Week judge path and all three decisions", async () => {
  const [page, gate, readme, sitemap] = await Promise.all([
    readFile(new URL("app/build-week/page.tsx", root), "utf8"),
    readFile(new URL("app/build-week/DecisionGate.tsx", root), "utf8"),
    readFile(new URL("README.md", root), "utf8"),
    readFile(new URL("public/sitemap.xml", root), "utf8"),
  ]);

  assert.match(page, /A revenue system/);
  assert.match(page, /Unverified intent counted/);
  assert.match(gate, /EXECUTE/);
  assert.match(gate, /OWNER GATE/);
  assert.match(gate, /STOP/);
  assert.match(readme, /The system never counts an email, page view, proposal/);
  assert.match(readme, /The first project commit was created on July 17, 2026/);
  assert.match(sitemap, /\/build-week/);
});

test("keeps the public Shopify checker local and parses quoted fields", async () => {
  const [page, scanner] = await Promise.all([
    readFile(new URL("app/shopify-csv-checker/page.tsx", root), "utf8"),
    readFile(
      new URL("app/shopify-csv-checker/EnglishCsvRiskScanner.tsx", root),
      "utf8",
    ),
  ]);
  const csv = `Handle,Title,Option1 Name,Option1 Value,Variant SKU
shirt,"Shirt, Blue",Color,Blue,SKU-1
shirt,,Color,Red,SKU-1`;
  const rows = parseCsvText(csv);
  const result = analyzeShopifyCsv(csv);

  assert.equal(rows[1][1], "Shirt, Blue");
  assert.equal(result.productCount, 1);
  assert.equal(result.warningCount, 1);
  assert.match(page, /No file upload/);
  assert.match(scanner, /Local processing: this page never receives your file contents/);
  assert.doesNotMatch(
    `${page}\n${scanner}`,
    /fetch\(|XMLHttpRequest|FormData|localStorage|sessionStorage/,
  );
});

test("contains only the intended public repository surface", async () => {
  const [readme, viteConfig, submissionPackage, answersText] = await Promise.all([
    readFile(new URL("README.md", root), "utf8"),
    readFile(new URL("vite.config.ts", root), "utf8"),
    readFile(new URL("docs/BUILD_WEEK_SUBMISSION.md", root), "utf8"),
    readFile(new URL("docs/BUILD_WEEK_CUSTOM_ANSWERS.json", root), "utf8"),
  ]);
  const answers = JSON.parse(answersText);

  assert.match(readme, /MIT/);
  assert.doesNotMatch(viteConfig, /\.openai\/hosting\.json/);
  assert.match(viteConfig, /binding: "DB"/);
  assert.match(submissionPackage, /Do not perform the final Devpost submission/);
  assert.equal(answers.challenge_slug, "openai");
  assert.equal(answers.video_url, null);
  assert.equal(answers.custom_answers.length, 6);
});
