import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  analyzeShopifyCsv,
  parseCsvText,
} from "../lib/shopifyCsvAudit.js";

const root = new URL("../", import.meta.url);

test("exposes the Build Week judge path and all three decisions", async () => {
  const [page, gate, readme, sitemap, inquiryForm] = await Promise.all([
    readFile(new URL("app/build-week/page.tsx", root), "utf8"),
    readFile(new URL("app/build-week/DecisionGate.tsx", root), "utf8"),
    readFile(new URL("README.md", root), "utf8"),
    readFile(new URL("public/sitemap.xml", root), "utf8"),
    readFile(
      new URL(".github/ISSUE_TEMPLATE/paid-diagnostic.yml", root),
      "utf8",
    ),
  ]);

  assert.match(page, /A revenue system/);
  assert.match(page, /Unverified intent counted/);
  assert.match(gate, /EXECUTE/);
  assert.match(gate, /OWNER GATE/);
  assert.match(gate, /STOP/);
  assert.match(readme, /The system never counts an email, page view, proposal/);
  assert.match(readme, /The first project commit was created on July 17, 2026/);
  assert.match(readme, /Paid diagnostic openings/);
  assert.match(readme, /CNY 500 or USD 75/);
  assert.match(readme, /CNY 900 or USD 125/);
  assert.match(readme, /up to 1,000 data rows/);
  assert.match(readme, /up to 30 fully redacted rows/);
  assert.match(readme, /do not guarantee savings, margin, profit, revenue/);
  assert.match(
    readme,
    /None of the offers requires customer lists, message contents, production credentials, or account access/,
  );
  assert.match(readme, /open a paid diagnostic inquiry/);
  assert.match(readme, /The issue is public/);
  assert.doesNotMatch(readme, /guaranteed revenue|guaranteed conversion/i);
  assert.match(inquiryForm, /Website or CSV diagnostic — USD 75 or CNY 500/);
  assert.match(inquiryForm, /Shipping-cost reconciliation — USD 125 or CNY 900/);
  assert.match(inquiryForm, /Shopify shipping cost per order reconciliation/);
  assert.match(inquiryForm, /This issue is public/);
  assert.match(inquiryForm, /Do not attach a CSV or export/);
  assert.match(inquiryForm, /not a guarantee of savings, margin, profit, revenue/);
  assert.doesNotMatch(inquiryForm, /password|secret|private key/i);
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

test("keeps the public pronunciation proof fully synthetic", async () => {
  const [page, matrix, gate] = await Promise.all([
    readFile(new URL("app/agent-reliability-sprint/page.tsx", root), "utf8"),
    readFile(
      new URL(
        "public/agent-reliability-sprint/pronunciation-evaluation-sample.csv",
        root,
      ),
      "utf8",
    ),
    readFile(
      new URL(
        "public/agent-reliability-sprint/pronunciation-release-gate.txt",
        root,
      ),
      "utf8",
    ),
  ]);

  assert.match(page, /FULLY SYNTHETIC/);
  assert.match(matrix, /FULLY_SYNTHETIC_NOT_CUSTOMER_DATA/);
  assert.match(matrix, /buyer_approved_target_required/);
  assert.match(gate, /SYNTHETIC PRONUNCIATION RELEASE GATE/);
  assert.match(gate, /The evaluator does not invent the target pronunciation/);
});

test("keeps the public shipping-cost proof fully synthetic and bounded", async () => {
  const [page, sample, controls] = await Promise.all([
    readFile(
      new URL("app/shopify-shipping-cost-per-order/page.tsx", root),
      "utf8",
    ),
    readFile(
      new URL(
        "public/shopify-shipping-cost-per-order/synthetic-reconciliation.csv",
        root,
      ),
      "utf8",
    ),
    readFile(
      new URL(
        "public/shopify-shipping-cost-per-order/review-and-rollback.txt",
        root,
      ),
      "utf8",
    ),
  ]);
  assert.match(page, /USD 125 \/ CNY 900/);
  assert.match(page, /Up to 30 fully redacted rows/);
  assert.match(page, /No Shopify admin/);
  assert.match(page, /not Shopify support, bookkeeping/);
  assert.match(sample, /SYNTHETIC-ORDER-001/);
  assert.match(sample, /HOLD/);
  assert.match(controls, /Every real order identifier has been replaced/);
  assert.match(controls, /No production write/);
  assert.doesNotMatch(
    `${page}\n${sample}\n${controls}`,
    /fetch\(|XMLHttpRequest|FormData|localStorage|sessionStorage/,
  );
});

test("keeps the public Stocky migration proof synthetic and bounded", async () => {
  const [page, matrix, controls] = await Promise.all([
    readFile(new URL("app/shopify-stocky-alternative/page.tsx", root), "utf8"),
    readFile(
      new URL(
        "public/shopify-stocky-alternative/workflow-acceptance-matrix.csv",
        root,
      ),
      "utf8",
    ),
    readFile(
      new URL(
        "public/shopify-stocky-alternative/migration-test-and-rollback.txt",
        root,
      ),
      "utf8",
    ),
  ]);
  assert.match(page, /USD 99 \/ CNY 700/);
  assert.match(page, /No Shopify or Stocky login/);
  assert.match(page, /UNVERIFIED/);
  assert.match(matrix, /TEST_WITH_SYNTHETIC_CASES/);
  assert.match(controls, /THIS FILE CONTAINS NO STORE/);
  assert.doesNotMatch(
    `${page}\n${matrix}\n${controls}`,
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
  await assert.rejects(
    readFile(new URL("lib/shopifyShippingReconciliation.js", root), "utf8"),
  );
});
