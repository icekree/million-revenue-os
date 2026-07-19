import type { Metadata } from "next";
import Link from "next/link";
import { EnglishCsvRiskScanner } from "./EnglishCsvRiskScanner";

export const metadata: Metadata = {
  title: "Free Shopify CSV Checker — Explain Product Count Differences",
  description:
    "Count unique Handles, shared-Handle rows, and SKUs locally, then scan for missing headers, duplicate variants, and blank overwrite risks before a Shopify import.",
  alternates: {
    canonical: "/shopify-csv-checker",
    languages: {
      en: "/shopify-csv-checker",
      "zh-CN": "/shopify-csv-audit",
    },
  },
  openGraph: {
    title: "Free Shopify CSV Product Count Checker",
    description: "Compare rows, unique Handles, and SKUs locally. No upload, storage, or login.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Shopify CSV Checker",
    description: "Count rows, Handles, and SKUs · No upload · No Shopify login",
    images: ["/og.png"],
  },
};

const deliverables = [
  {
    number: "01",
    title: "Row-level risk report",
    copy: "For one redacted product CSV of up to 1,000 data rows: field, severity, evidence, and a recommended action for every flagged row.",
  },
  {
    number: "02",
    title: "Human-reviewed safe copy",
    copy: "Only unambiguous mechanical fixes are applied. Handles, variants, media, and dependencies that need context are never guessed.",
  },
  {
    number: "03",
    title: "Hold list",
    copy: "Ambiguous rows are isolated with the exact facts the store owner needs to confirm before they can enter a test import.",
  },
  {
    number: "04",
    title: "Test and rollback plan",
    copy: "A first test of up to 20 rows, acceptance checks, stop conditions, rollback steps, and one in-scope revision after your test.",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "Request: CNY 500 Shopify CSV pre-import audit",
)}&body=${encodeURIComponent(`Public store URL:
Approximate product and variant count:
Adding new products or overwriting existing products:
Target import date:

Do not send admin credentials, API keys, customer/order data, supplier pricing, or other sensitive information. Send a redacted sample only after scope is confirmed.`)}`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Free Shopify CSV Checker",
      url: "https://million-revenue-os.kreejin.chatgpt.site/shopify-csv-checker",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
      description:
        "A browser-local structural checker that counts rows, unique Handles, shared-Handle rows, and SKUs in Shopify product CSV files. Files are not uploaded or stored.",
    },
    {
      "@type": "Service",
      name: "Shopify CSV pre-import audit",
      provider: { "@type": "Person", name: "Kree" },
      offers: { "@type": "Offer", price: "500", priceCurrency: "CNY" },
      description:
        "A fixed-scope human review of one redacted Shopify product CSV up to 1,000 data rows, with four inspectable deliverables and one revision.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Why can a Shopify CSV have more rows than products?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Several data rows can share one Handle when they represent variants of the same product. This checker reports exact local row, Handle, and SKU counts but does not reproduce Shopify's import preview.",
          },
        },
        {
          "@type": "Question",
          name: "Does the checker predict the number of products Shopify will import?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. It compares CSV structure only. Shopify admin state, apps, media, inventory locations, and platform parsing can affect the real import.",
          },
        },
      ],
    },
  ],
};

export default function ShopifyCsvCheckerPage() {
  return (
    <main className="offer-shell shopify-offer-shell" lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <Link className="brand" href="/shopify-csv-checker">
          <span className="brand-mark">✓</span>
          <span>CSV Import Checker</span>
        </Link>
        <nav aria-label="CSV checker navigation">
          <a href="#free-check">Free check</a>
          <a href="#deliverables">Human audit</a>
          <a href="#fit">Who it fits</a>
          <a className="offer-nav-cta" href="#start">Request audit</a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>FREE LOCAL CHECKER</span>
          <b>NO UPLOAD · NO STORAGE · NO LOGIN</b>
        </div>
        <h1>Explain the product count<br />before you import.</h1>
        <div className="offer-hero-bottom">
          <p>
            Compare data rows, unique Handles, shared-Handle rows, and SKUs,
            then find structural import risks. Your file stays in this browser.
          </p>
          <a className="offer-main-cta" href="#free-check">
            Scan a CSV free <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Checker summary">
        <span>Free browser-local scan</span>
        <span>CSV up to 5 MB</span>
        <span>No file upload</span>
        <span>No Shopify login</span>
      </section>

      <EnglishCsvRiskScanner />

      <section className="shopify-evidence" aria-labelledby="count-guide-title">
        <span className="offer-label">PRODUCT COUNT DIFFERENCE</span>
        <h2 id="count-guide-title">
          More CSV rows do not automatically mean more products.
        </h2>
        <p>
          A product with several variants can occupy several rows under one
          Handle. Start with three inspectable counts: all data rows, unique
          non-empty Handles, and unique non-empty SKUs. Then inspect missing
          Handles and repeated option combinations. This narrows the evidence;
          it does not reproduce Shopify&apos;s internal import preview.
        </p>
        <div>
          <a href="#free-check">Count your CSV locally</a>
          <a href="#start">Request a human audit</a>
        </div>
      </section>

      <section className="offer-section" id="deliverables">
        <div className="offer-section-heading">
          <span>OPTIONAL HUMAN AUDIT</span>
          <h2>Four inspectable files, not generic advice.</h2>
        </div>
        <div className="offer-deliverables">
          {deliverables.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
        <div className="sample-package-cta">
          <div>
            <span className="offer-label">FULLY FICTIONAL PUBLIC SAMPLE</span>
            <h3>Inspect the deliverable before you buy.</h3>
            <p>No real merchant, customer, or supplier data. The sample is not a case study or an import guarantee.</p>
          </div>
          <Link className="offer-contact-cta" href="/shopify-csv-audit-sample">
            View and download the sample
          </Link>
        </div>
      </section>

      <section className="offer-section offer-fit" id="fit">
        <div>
          <span className="offer-label">GOOD FIT</span>
          <h2>You plan to add or overwrite products within 7 days.</h2>
          <ul>
            <li>You already have a product CSV</li>
            <li>The file contains options, variants, images, or inventory fields</li>
            <li>You are updating existing products, not only creating new ones</li>
            <li>You want a small test before a larger import</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">NOT A FIT</span>
          <h2>You want to hand over admin access or the real import.</h2>
          <ul>
            <li>No administrator credentials or API keys are accepted</li>
            <li>No customer, order, or supplier-pricing data is accepted</li>
            <li>No ranking, sales, conversion, or revenue promises</li>
            <li>No import is performed on your behalf</li>
          </ul>
        </div>
      </section>

      <section className="shopify-evidence" aria-labelledby="evidence-title-en">
        <span className="offer-label">WHY CHECK FIRST</span>
        <h2 id="evidence-title-en">
          Shopify says a product CSV import cannot be cancelled after it starts.
        </h2>
        <p>
          Shopify also warns that overwriting with blank values can erase
          existing data and changing product options can recreate variant IDs.
          These are general platform risks, not proof that your store has a problem.
        </p>
        <div>
          <a href="https://help.shopify.com/en/manual/products/import-export/import-products" rel="noreferrer" target="_blank">
            Shopify import guidance
          </a>
          <a href="https://help.shopify.com/en/manual/products/import-export/using-csv" rel="noreferrer" target="_blank">
            Shopify CSV guidance
          </a>
        </div>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">FIRST HUMAN AUDIT · CNY 500</span>
        <h2>Send four public facts — not the CSV.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Public store URL</li>
            <li>Approximate product and variant count</li>
            <li>New products or overwriting existing products</li>
            <li>Target import date</li>
          </ol>
          <div>
            <p>
              The email button pre-fills these four fields. Scope and redaction
              are confirmed before any representative sample is shared. Your
              email is not added to a marketing list.
            </p>
            <strong>CNY 500 / up to 1,000 rows / 4 files / 1 revision</strong>
            <a className="offer-contact-cta" href={contactHref}>
              Request the human audit
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>
          This is an independent import-risk check, not a Shopify service. It
          does not guarantee a successful import, search ranking, sales, or revenue.
        </p>
        <div className="offer-footer-links">
          <Link href="/shopify-products-active-not-showing">Products active but missing?</Link>
          <Link href="/shopify-csv-audit">中文版</Link>
        </div>
      </footer>
    </main>
  );
}
