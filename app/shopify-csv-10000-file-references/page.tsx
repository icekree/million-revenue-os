import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopify CSV Error: Cannot Add More Than 10000 References to a File",
  description:
    "A safe five-step diagnosis for Shopify's TOO_MANY_FILE_REFERENCE CSV error, including one-row testing, file-reference checks, and rollback guidance.",
  alternates: {
    canonical: "/shopify-csv-10000-file-references",
  },
  openGraph: {
    title: "Fix Shopify's 10000 File References CSV Error",
    description:
      "Understand what the error proves, what a smaller CSV cannot fix, and how to test one row safely.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify CSV: 10000 File References Error",
    description: "Five safe checks before another product import.",
    images: ["/og.png"],
  },
};

const errorText = "Cannot add more than 10000 references to a file";

const diagnosisSteps = [
  {
    number: "01",
    title: "Identify the file field",
    copy: "Start with the failing row. Determine whether the reference is a product image, a file metafield, a metaobject field, or an app-managed file.",
  },
  {
    number: "02",
    title: "Test one row only",
    copy: "Export a backup, then retry one representative row. A one-row failure is evidence that file history or the target reference matters—not that the CSV is simply too large.",
  },
  {
    number: "03",
    title: "Use a fresh permitted URL",
    copy: "If the same file is already widely referenced, test a newly uploaded copy or another permitted URL. Keep the original file and its existing references intact.",
  },
  {
    number: "04",
    title: "Separate data from media",
    copy: "If practical, test product fields without the suspected file column, then test the file reference separately. This isolates the failing dependency.",
  },
  {
    number: "05",
    title: "Escalate with evidence",
    copy: "If the field is unclear or a fresh file still fails, give Shopify Support the exact error, failing field, one-row test, timestamp, and import job details.",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "Request: CNY 500 Shopify 10000 file references audit",
)}&body=${encodeURIComponent(`Public store URL:
Exact error text:
Suspected field (image, file metafield, metaobject, or unknown):
Does a one-row import fail?
Target import date:

Do not send admin credentials, API keys, customer/order data, supplier pricing, or the full CSV. A redacted representative row is requested only after scope is confirmed.`)}`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      headline: "Shopify CSV Error: Cannot Add More Than 10000 References to a File",
      url: "https://million-revenue-os.kreejin.chatgpt.site/shopify-csv-10000-file-references",
      about: {
        "@type": "Thing",
        name: "Shopify TOO_MANY_FILE_REFERENCE error",
      },
      description:
        "A five-step diagnosis for Shopify product CSV imports that hit the 10,000 file-reference limit.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What does "${errorText}" mean?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shopify documents TOO_MANY_FILE_REFERENCE as an attempt to add more than 10,000 references to one file. The error points to a file dependency, not necessarily the number of CSV rows.",
          },
        },
        {
          "@type": "Question",
          name: "Will splitting the CSV always fix it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. A smaller batch can isolate the failing row, but it cannot reduce references that already exist across the store. Test one row and the suspected file field separately.",
          },
        },
      ],
    },
  ],
};

export default function ShopifyFileReferenceErrorPage() {
  return (
    <main className="offer-shell shopify-offer-shell error-guide-shell" lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <Link className="brand" href="/shopify-csv-checker">
          <span className="brand-mark">!</span>
          <span>CSV Error Guide</span>
        </Link>
        <nav aria-label="CSV error guide navigation">
          <a href="#meaning">What it means</a>
          <a href="#diagnosis">Five checks</a>
          <a href="#limits">What not to assume</a>
          <a className="offer-nav-cta" href="#audit">Request audit</a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>SHOPIFY CSV ERROR GUIDE</span>
          <b>TOO_MANY_FILE_REFERENCE</b>
        </div>
        <h1>
          10,000 references.
          <br />
          One file. Stop and isolate.
        </h1>
        <div className="offer-hero-bottom">
          <p>
            If Shopify reports “{errorText},” uploading a smaller CSV may only
            hide the dependency. Use one controlled row to identify the file
            field before another production import.
          </p>
          <a className="offer-main-cta" href="#diagnosis">
            Run the five checks <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Error guide summary">
        <span>Official error code</span>
        <span>One-row isolation</span>
        <span>Backup before retry</span>
        <span>No admin access</span>
      </section>

      <section className="shopify-evidence" id="meaning" aria-labelledby="meaning-title">
        <span className="offer-label">WHAT THE ERROR PROVES</span>
        <h2 id="meaning-title">
          Shopify documents a ceiling of 10,000 references to one file.
        </h2>
        <p>
          The official Files API names this error <b>TOO_MANY_FILE_REFERENCE</b>.
          It does not identify the responsible column for you, and it does not
          prove that row count is the cause. The reference might be an image,
          a file metafield, a metaobject field, or another file-backed resource.
        </p>
        <div>
          <a
            href="https://shopify.dev/docs/api/admin-graphql/latest/enums/FilesErrorCode"
            rel="noreferrer"
            target="_blank"
          >
            Shopify error-code reference
          </a>
          <a
            href="https://help.shopify.com/en/manual/products/import-export/import-products"
            rel="noreferrer"
            target="_blank"
          >
            Shopify product import guidance
          </a>
        </div>
      </section>

      <section className="offer-section" id="diagnosis">
        <div className="offer-section-heading">
          <span>FIVE SAFE CHECKS</span>
          <h2>Turn a vague import failure into one testable dependency.</h2>
        </div>
        <ol className="error-guide-steps">
          {diagnosisSteps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="offer-section offer-fit" id="limits">
        <div>
          <span className="offer-label">A SMALLER CSV CAN HELP</span>
          <h2>Use it to isolate the row and file field.</h2>
          <ul>
            <li>Start with a current export backup</li>
            <li>Keep only one representative product row</li>
            <li>Remove the suspected file column for a control test</li>
            <li>Record the exact field, timestamp, and result</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">IT CANNOT ERASE HISTORY</span>
          <h2>Existing store-wide references may remain at the limit.</h2>
          <ul>
            <li>Do not delete a file that existing products still need</li>
            <li>Do not assume batching resets Shopify’s reference count</li>
            <li>Do not duplicate files unless you may legally reuse them</li>
            <li>Do not retry the full import before the one-row test passes</li>
          </ul>
        </div>
      </section>

      <section className="offer-start" id="audit">
        <span className="offer-label">OPTIONAL HUMAN AUDIT · CNY 500</span>
        <h2>Bring the error and one redacted row—not your store login.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Exact error text</li>
            <li>Suspected file field</li>
            <li>Whether a one-row import fails</li>
            <li>Target import date</li>
          </ol>
          <div>
            <p>
              The 24-hour audit returns a dependency map, a controlled test
              plan, and backup and rollback checks. It does not include admin
              access or the live import.
            </p>
            <strong>CNY 500 / one audit / 24-hour delivery</strong>
            <a className="offer-contact-cta" href={contactHref}>
              Request the error audit
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>
          Independent guidance, not Shopify support. No guarantee of a
          successful import, ranking, sales, or revenue.
        </p>
        <div className="offer-footer-links">
          <Link href="/shopify-csv-checker">Free local CSV checker</Link>
          <Link href="/shopify-csv-audit">中文500元体检</Link>
        </div>
      </footer>
    </main>
  );
}
