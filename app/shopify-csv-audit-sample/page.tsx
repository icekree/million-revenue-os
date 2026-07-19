import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopify CSV Audit Sample Package — Four Inspectable Deliverables",
  description:
    "Inspect a fully fictional Shopify CSV audit sample: row-level risk report, human-reviewed safe copy, hold list, and test rollback checklist.",
  alternates: {
    canonical: "/shopify-csv-audit-sample",
  },
  openGraph: {
    title: "Shopify CSV Audit — Fictional Sample Package",
    description: "Four inspectable deliverables before you buy the CNY 500 human audit.",
    images: ["/og.png"],
  },
};

const files = [
  {
    number: "01",
    title: "row-level-risk-report.csv",
    description:
      "Every flagged source row includes severity, field, evidence, and a bounded next action.",
    href: "/shopify-csv-audit-sample/row-level-risk-report.csv",
    label: "Download risk report",
  },
  {
    number: "02",
    title: "human-reviewed-safe-copy.csv",
    description:
      "Contains only rows that passed the fictional review. Ambiguous rows are not silently guessed or included.",
    href: "/shopify-csv-audit-sample/human-reviewed-safe-copy.csv",
    label: "Download reviewed copy",
  },
  {
    number: "03",
    title: "hold-list.csv",
    description:
      "Rows requiring merchant facts stay outside the import copy, with the exact decision needed.",
    href: "/shopify-csv-audit-sample/hold-list.csv",
    label: "Download hold list",
  },
  {
    number: "04",
    title: "test-and-rollback-checklist.txt",
    description:
      "Backup, representative test rows, acceptance checks, stop conditions, rollback, and the revision trigger.",
    href: "/shopify-csv-audit-sample/test-and-rollback-checklist.txt",
    label: "Download checklist",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "Request: CNY 500 Shopify CSV audit sample fit",
)}&body=${encodeURIComponent(`Public store URL:
Approximate CSV data rows (maximum 1,000):
Adding new products or overwriting existing products:
Target import date:

Do not attach the CSV yet. Do not send admin credentials, API keys, customer/order data, supplier pricing, or other sensitive information.`)}`;

export default function ShopifyCsvAuditSamplePage() {
  return (
    <main className="offer-shell sample-package-shell" lang="en">
      <header className="site-header">
        <Link className="brand" href="/shopify-csv-checker">
          <span className="brand-mark">4</span>
          <span>CSV Audit Sample</span>
        </Link>
        <nav aria-label="Sample package navigation">
          <a href="#files">Sample files</a>
          <a href="#boundaries">Boundaries</a>
          <Link className="offer-nav-cta" href="/shopify-csv-checker">
            Free checker
          </Link>
        </nav>
      </header>

      <section className="sample-package-hero">
        <span className="offer-label">FULLY FICTIONAL · NO CUSTOMER DATA</span>
        <h1>See all four files before paying for the human audit.</h1>
        <p>
          This sample demonstrates the shape and safety boundary of the CNY 500 service.
          It is not a customer case study, a Shopify export, or proof that any import succeeded.
        </p>
      </section>

      <section className="sample-package-proof" aria-label="Paid audit scope">
        <span><b>1</b> redacted product CSV</span>
        <span><b>1,000</b> data rows maximum</span>
        <span><b>24h</b> after scope and payment</span>
        <span><b>1</b> revision after your test</span>
      </section>

      <section className="sample-files" id="files">
        <div className="offer-section-heading">
          <span>DOWNLOADABLE SAMPLE</span>
          <h2>Safe rows move forward. Ambiguous rows move to hold.</h2>
        </div>
        <div className="sample-files-grid">
          {files.map((file) => (
            <article key={file.number}>
              <span>{file.number}</span>
              <h3>{file.title}</h3>
              <p>{file.description}</p>
              <a href={file.href} download>{file.label}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="sample-boundaries" id="boundaries">
        <div>
          <span className="offer-label">WHAT HUMAN REVIEW ADDS</span>
          <h2>Context is checked instead of guessed.</h2>
          <ul>
            <li>Unambiguous formatting fixes can enter the reviewed copy</li>
            <li>Missing Handles, duplicate variants, and media rights go to hold</li>
            <li>Every held row names the merchant fact needed to proceed</li>
            <li>More than 50 held rows triggers fact confirmation, not guessed repairs</li>
            <li>One in-scope revision follows the merchant-controlled test import</li>
          </ul>
        </div>
        <div className="sample-boundaries-alert">
          <span className="offer-label">STILL NOT VERIFIED</span>
          <h2>The store remains the source of truth.</h2>
          <ul>
            <li>No Shopify admin login or API keys</li>
            <li>No customer, order, cost, or supplier data</li>
            <li>No app, theme, location, tax, or inventory guarantee</li>
            <li>No real import performed on your behalf</li>
          </ul>
        </div>
      </section>

      <section className="offer-start">
        <span className="offer-label">FIRST AUDIT · CNY 500</span>
        <h2>Send four public facts first — not the CSV.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Public store URL</li>
            <li>Approximate data rows, up to 1,000</li>
            <li>New products or overwrite</li>
            <li>Target import date</li>
          </ol>
          <div>
            <p>
              Scope and redaction are confirmed before any sample is shared. A payment step
              happens only after fit is confirmed; your email is not added to a marketing list.
            </p>
            <strong>CNY 500 / four files / 24 hours / one revision</strong>
            <a className="offer-contact-cta" href={contactHref}>Ask whether my CSV fits</a>
          </div>
        </div>
      </section>

      <footer>
        <p>Independent audit sample. Not Shopify, not a customer case, and not an import guarantee.</p>
        <div className="offer-footer-links">
          <Link href="/shopify-csv-checker">Free English checker</Link>
          <Link href="/shopify-csv-audit">中文版服务</Link>
        </div>
      </footer>
    </main>
  );
}
