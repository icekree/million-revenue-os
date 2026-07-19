"use client";

import { useMemo, useState } from "react";
import { analyzeShopifyCsv } from "@/lib/shopifyCsvAudit";

const MAX_FILE_BYTES = 5 * 1024 * 1024;

type AuditResult = ReturnType<typeof analyzeShopifyCsv>;

const issueCopy: Record<string, { title: string; detail: string }> = {
  empty_file: {
    title: "No CSV content found",
    detail: "Choose a UTF-8 CSV with a header row and at least one product row.",
  },
  missing_headers: {
    title: "Required headers are missing",
    detail: "Compare the file with a fresh Shopify product CSV export before importing.",
  },
  duplicate_headers: {
    title: "Duplicate headers found",
    detail: "Duplicate columns can map or overwrite values incorrectly.",
  },
  missing_handle: {
    title: "Some rows have no Handle",
    detail: "Handle identifies the product. Do not substitute a row number or title when updating products.",
  },
  option_mismatch: {
    title: "Option names and values do not match",
    detail: "Incomplete Option Name and Option Value pairs can reject or rebuild variants.",
  },
  duplicate_variant: {
    title: "Duplicate option combinations found",
    detail: "The same Handle and option combination appears more than once. Merge it or choose the row to keep.",
  },
  duplicate_sku: {
    title: "Duplicate Variant SKUs found",
    detail: "Duplicate SKUs can affect inventory, fulfillment, or app links. Confirm whether reuse is intentional.",
  },
  blank_product_fields: {
    title: "Some product-level fields are blank",
    detail: "When overwriting matching Handles, blank values may erase existing data. Export a backup and compare columns first.",
  },
  missing_sku_header: {
    title: "No Variant SKU column",
    detail: "SKU is not required for every import, but a stable SKU makes inventory and app dependency checks safer.",
  },
  no_data_rows: {
    title: "The file has headers but no products",
    detail: "Add at least one representative product row and scan again.",
  },
};

function statusFor(result: AuditResult) {
  if (result.errorCount > 0) return "Stop before importing";
  if (result.warningCount > 0) return "Test a small batch first";
  return "No obvious structural blockers found";
}

export function EnglishCsvRiskScanner() {
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const applicationHref = useMemo(() => {
    if (!result) return "#start";

    const summary = `File name: ${fileName}
Data rows: ${result.rowCount}
Unique non-empty Handles: ${result.productCount}
Additional rows sharing a Handle: ${result.sharedHandleRowCount}
Unique non-empty SKUs: ${result.skuCount}
Blocking issues: ${result.errorCount}
Warnings: ${result.warningCount}

Public store URL:
Adding new products or overwriting existing products:
Target import date:

Do not send admin credentials, API keys, customer/order data, supplier pricing, or an original unredacted CSV.`;

    return `mailto:icekree@gmail.com?subject=${encodeURIComponent(
      "Request: CNY 500 Shopify CSV pre-import audit",
    )}&body=${encodeURIComponent(summary)}`;
  }, [fileName, result]);

  async function handleFile(file: File | undefined) {
    setError("");
    setResult(null);

    if (!file) {
      setFileName("");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Choose a .csv file. Excel workbooks, scripts, and macros are not read.");
      setFileName("");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError("This file is over 5 MB. Export a redacted sample of 20–200 rows first.");
      setFileName("");
      return;
    }

    setBusy(true);
    setFileName(file.name);
    try {
      setResult(analyzeShopifyCsv(await file.text()));
    } catch {
      setError("The CSV could not be parsed. Check its encoding and quote formatting.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="csv-scanner" id="free-check" aria-labelledby="scanner-title-en">
      <div className="csv-scanner-heading">
        <div>
          <span className="offer-label">FREE · NO UPLOAD</span>
          <h2 id="scanner-title-en">Check your CSV structure in this browser.</h2>
        </div>
        <p>
          Your file is read only on this device. It is not sent to a server,
          saved, or logged. Remove customer, order, cost, supplier, and account
          data first.
        </p>
      </div>

      <div className="csv-scanner-panel">
        <div className="csv-dropzone">
          <label htmlFor="shopify-csv-file-en">
            <span>CHOOSE A SHOPIFY PRODUCT CSV</span>
            <strong>{fileName || "CSV · 5 MB MAX"}</strong>
            <small>
              Text structure only; formulas, macros, scripts, and file links are
              never executed
            </small>
          </label>
          <input
            id="shopify-csv-file-en"
            type="file"
            accept=".csv,text/csv"
            disabled={busy}
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
          <p className="csv-local-note">
            <span aria-hidden="true">●</span>
            Local processing: this page never receives your file contents
          </p>
        </div>

        <div className="csv-scanner-results" aria-live="polite">
          {!result && !error && (
            <div className="csv-empty-result">
              <span>CHECKS INCLUDED</span>
              <ul>
                <li>Required and duplicate headers</li>
                <li>Missing Handles and duplicate variants</li>
                <li>Option name/value dependencies</li>
                <li>Duplicate SKUs and blank overwrite risks</li>
              </ul>
            </div>
          )}

          {busy && (
            <p className="csv-scanner-message">
              Parsing locally — your file is not uploaded…
            </p>
          )}
          {error && <p className="csv-scanner-error">{error}</p>}

          {result && (
            <>
              <div className="csv-result-status">
                <span>STRUCTURAL CHECK</span>
                <strong>{statusFor(result)}</strong>
                <p>
                  This does not validate apps, themes, inventory locations, or
                  admin settings. Export a backup and run a small test import
                  before any real import.
                </p>
              </div>

              <div className="csv-result-metrics" aria-label="CSV check summary">
                <span><b>{result.rowCount}</b>data rows</span>
                <span><b>{result.productCount}</b>unique Handles</span>
                <span><b>{result.sharedHandleRowCount}</b>shared-Handle rows</span>
                <span><b>{result.skuCount}</b>unique SKUs</span>
                <span><b>{result.errorCount}</b>blockers</span>
                <span><b>{result.warningCount}</b>warnings</span>
              </div>

              <article className="csv-count-explainer">
                <span>PRODUCT COUNT CHECK</span>
                <h3>
                  {result.rowCount === result.productCount
                    ? "Each data row has a different non-empty Handle."
                    : `${result.sharedHandleRowCount} additional data ${
                        result.sharedHandleRowCount === 1 ? "row shares" : "rows share"
                      } a Handle.`}
                </h3>
                <p>
                  Multiple rows with the same Handle can represent variants of
                  one product. These are exact local CSV counts, not a
                  reproduction of Shopify&apos;s import preview or a prediction
                  of the final product count. If Shopify shows a different
                  product total, compare its preview with the unique Handles,
                  missing-Handle rows, and duplicate variant findings below.
                </p>
              </article>

              <div className="csv-issue-list">
                {result.issues.length === 0 ? (
                  <article className="csv-issue csv-issue-info">
                    <span>STILL VERIFY</span>
                    <h3>No obvious structural issues found</h3>
                    <p>
                      This does not mean the file is safe to import. Verify your
                      backup, app dependencies, and a 20-row test import.
                    </p>
                  </article>
                ) : (
                  result.issues.map((issue) => {
                    const copy = issueCopy[issue.code];
                    return (
                      <article
                        className={`csv-issue csv-issue-${issue.severity}`}
                        key={issue.code}
                      >
                        <span>
                          {issue.severity === "error"
                            ? "BLOCKER"
                            : issue.severity === "warning"
                              ? "WARNING"
                              : "NOTE"}
                        </span>
                        <h3>{copy?.title ?? "CSV structure issue"}</h3>
                        <p>{copy?.detail ?? "Review this row before importing."}</p>
                        {issue.lines.length > 0 && (
                          <small>Example rows: {issue.lines.join(", ")}</small>
                        )}
                      </article>
                    );
                  })
                )}
              </div>

              <a className="csv-result-cta" href={applicationHref}>
                Request a CNY 500 human audit with this summary
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
