import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopify Shipping Cost per Order — Report & Reconciliation",
  description:
    "Find Shopify shipping-label cost by order, separate customer shipping charges from store costs, and reconcile late adjustments without sharing customer or tracking data.",
  alternates: {
    canonical: "/shopify-shipping-cost-per-order",
  },
  openGraph: {
    title: "Shopify Shipping Cost per Order",
    description:
      "Built-in report paths first. A fixed $125 reconciliation diagnostic only when the reports do not line up.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Shipping Cost per Order",
    description: "Free report path · Synthetic sample · Fixed $125 diagnostic",
    images: ["/og.png"],
  },
};

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "$125 Shopify shipping cost report — scope check",
)}&body=${encodeURIComponent(`Public store URL:
Shopify plan, if known:
Label source: Shopify Shipping or third party
Date range:
What does not reconcile:

Do not send customer names, addresses, email, phone, order numbers, tracking numbers, payment data, tax IDs, product details, credentials, admin links, or exports yet. Scope and a fully redacted 30-row ceiling are confirmed first.`)}`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      headline: "How to find Shopify shipping cost per order",
      url: "https://million-revenue-os.kreejin.chatgpt.site/shopify-shipping-cost-per-order",
      description:
        "A report-first method for separating customer shipping charges, store shipping costs, label charges, adjustments, and credits.",
      datePublished: "2026-07-19",
      dateModified: "2026-07-19",
    },
    {
      "@type": "Service",
      name: "Shopify shipping-cost reconciliation diagnostic",
      provider: { "@type": "Person", name: "Kree" },
      offers: {
        "@type": "Offer",
        price: "125",
        priceCurrency: "USD",
      },
      description:
        "A fixed-scope reconciliation for up to 30 fully redacted order rows, delivered within 24 hours after scope and payment.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where can I see Shopify shipping-label charges by order?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Open the relevant Shopify bill, review its Shipping section, and open the shipping-fee breakdown. Shopify says this breakdown links charges to orders. Plan and export availability can differ.",
          },
        },
        {
          "@type": "Question",
          name: "Why can the final label cost differ from the purchase price?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Carrier adjustments, taxes, currency conversion, refunds, credits, and billing delays can change or postpone the final cost.",
          },
        },
        {
          "@type": "Question",
          name: "Does this diagnostic need Shopify admin access?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. It uses a fully redacted table of no more than 30 rows and never needs customer, address, tracking, payment, tax, credential, or admin data.",
          },
        },
      ],
    },
  ],
};

const reportSteps = [
  {
    number: "01",
    title: "Start with Profit margin by order",
    copy: "Separate what the customer paid for shipping from the shipping cost recorded for the store. Report availability and populated fields can depend on plan, configuration, and timing.",
  },
  {
    number: "02",
    title: "Open the bill’s Shipping breakdown",
    copy: "Shopify documents a shipping-fee breakdown by order. Treat the label purchase, later carrier adjustment, refund, and credit as separate events until they reconcile.",
  },
  {
    number: "03",
    title: "Compare the same date and currency",
    copy: "Order date, label purchase date, carrier adjustment date, and bill date can differ. Freeze one reporting window and one currency before comparing totals.",
  },
  {
    number: "04",
    title: "Hold unexplained gaps",
    copy: "A zero or missing field is not proof of zero cost. Mark the row HOLD, identify the missing source, and avoid inventing a number for profit reporting.",
  },
];

const deliverables = [
  {
    number: "01",
    title: "Source and field map",
    copy: "A plain-language map of customer shipping charge, store shipping cost, label purchase, adjustment, refund or credit, and the date each source uses.",
  },
  {
    number: "02",
    title: "30-row reconciliation table",
    copy: "Up to 30 fully redacted rows with an explicit matched, adjusted, credited, or HOLD decision and the arithmetic kept inspectable.",
  },
  {
    number: "03",
    title: "Exception rules",
    copy: "Rules for delayed adjustments, third-party labels, missing report fields, mixed currencies, voids, and partial evidence—without making accounting judgments.",
  },
  {
    number: "04",
    title: "Review and rollback checklist",
    copy: "Acceptance checks, stop conditions, owner review, and a reversible update sequence before any number reaches a management report.",
  },
];

export default function ShopifyShippingCostPerOrderPage() {
  return (
    <main className="offer-shell shopify-offer-shell" lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <Link className="brand" href="/shopify-shipping-cost-per-order">
          <span className="brand-mark">$</span>
          <span>Shipping Cost by Order</span>
        </Link>
        <nav aria-label="Shipping cost report navigation">
          <a href="#free-path">Free report path</a>
          <a href="#sample">Synthetic sample</a>
          <a href="#scope">Fixed diagnosis</a>
          <a className="offer-nav-cta" href="#start">
            Check fit
          </a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>SHOPIFY SHIPPING COST RECONCILIATION</span>
          <b>REPORT FIRST · NO STORE LOGIN</b>
        </div>
        <h1>
          Shipping revenue is not
          <br />
          shipping cost.
        </h1>
        <div className="offer-hero-bottom">
          <p>
            Start with Shopify&apos;s order-profit and billing views. Then reconcile
            label purchases, late carrier adjustments, refunds, and credits before
            treating any row as final.
          </p>
          <a className="offer-main-cta" href="#free-path">
            Use the free path first <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Diagnostic summary">
        <span>Free built-in path first</span>
        <span>Fixed diagnosis · USD 125 / CNY 900</span>
        <span>Up to 30 fully redacted rows</span>
        <span>24 hours after scope + payment</span>
      </section>

      <section className="offer-section" id="free-path">
        <div className="offer-section-heading">
          <span>FREE REPORT PATH</span>
          <h2>Four checks before buying an app or building a spreadsheet.</h2>
        </div>
        <div className="offer-deliverables">
          {reportSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shopify-evidence" aria-labelledby="official-evidence">
        <span className="offer-label">OFFICIAL BOUNDARIES</span>
        <h2 id="official-evidence">
          Shopify separates profit reporting from label billing.
        </h2>
        <p>
          Shopify&apos;s current help center says the Profit margin by order report can
          include customer shipping charges and shipping costs paid by the store.
          Its billing guidance separately exposes shipping-label charges by order
          and warns that adjustments or credits can arrive later. Those statements
          define the sources to reconcile; they do not prove every store has every
          field populated.
        </p>
        <div>
          <a
            href="https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports"
            rel="noreferrer"
            target="_blank"
          >
            Shopify profit reports
          </a>
          <a
            href="https://help.shopify.com/en/manual/fulfillment/shopify-shipping/billing-and-taxes"
            rel="noreferrer"
            target="_blank"
          >
            Shipping-label billing
          </a>
          <a
            href="https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/analytics-fields"
            rel="noreferrer"
            target="_blank"
          >
            Analytics fields reference
          </a>
        </div>
      </section>

      <section className="offer-section" id="sample">
        <div className="offer-section-heading">
          <span>FULLY SYNTHETIC SAMPLE</span>
          <h2>Inspect the decisions before sharing any business data.</h2>
        </div>
        <div className="trial-sample-notice">
          <b>NOT CUSTOMER OR ORDER DATA</b>
          <p>
            Every row uses an invented key and invented USD amounts. The sample is
            a schema demonstration, not a client result, accounting record, or
            claim of savings.
          </p>
        </div>
        <div className="trial-sample-downloads">
          <div>
            <span>01 / RECONCILIATION TABLE</span>
            <h3>Matched, adjusted, credited, and HOLD rows.</h3>
            <p>CSV with inspectable arithmetic and no executable formulas.</p>
            <a
              href="/shopify-shipping-cost-per-order/synthetic-reconciliation.csv"
              download
            >
              Download the synthetic CSV
            </a>
          </div>
          <div>
            <span>02 / REVIEW CONTROL</span>
            <h3>Acceptance, stop, review, and rollback.</h3>
            <p>A text checklist for keeping uncertain costs out of final reports.</p>
            <a
              href="/shopify-shipping-cost-per-order/review-and-rollback.txt"
              download
            >
              Download review and rollback
            </a>
          </div>
        </div>
      </section>

      <section className="offer-section" id="scope">
        <div className="offer-section-heading">
          <span>FIXED DIAGNOSIS · USD 125 / CNY 900</span>
          <h2>When the built-in views do not agree, freeze one small dataset.</h2>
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
      </section>

      <section className="offer-section offer-fit">
        <div>
          <span className="offer-label">GOOD FIT</span>
          <h2>One store, one date range, one management question.</h2>
          <ul>
            <li>You buy labels through Shopify or can identify the label source</li>
            <li>The order-profit and billing views disagree or leave gaps</li>
            <li>You can replace every order identifier with SYNTHETIC-ORDER-*</li>
            <li>A named owner can approve the final reporting rule</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">STOP HERE</span>
          <h2>No private identities, credentials, or accounting promise.</h2>
          <ul>
            <li>No customer names, addresses, email, phone, or order numbers</li>
            <li>No tracking numbers, payment data, tax IDs, or product details</li>
            <li>No Shopify admin, collaborator access, credentials, or private links</li>
            <li>No accounting, tax, audit, savings, margin, or profit guarantee</li>
          </ul>
        </div>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">SCOPE CHECK · DO NOT ATTACH EXPORTS</span>
        <h2>Send five non-sensitive facts. Keep every real order out.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Public store URL</li>
            <li>Shopify plan, if known</li>
            <li>Shopify Shipping or third-party label source</li>
            <li>Date range</li>
            <li>Which totals do not reconcile</li>
          </ol>
          <div>
            <p>
              I confirm field availability, exclusions, and the 30-row ceiling
              before payment. Do not attach exports until the redaction pattern is
              agreed. Your email is not added to a marketing list.
            </p>
            <strong>USD 125 / CNY 900 · 30 rows · 24 hours · one revision</strong>
            <a className="offer-contact-cta" href={contactHref}>
              Email the five facts
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>
          Independent reporting diagnosis, not Shopify support, bookkeeping,
          accounting, tax, audit, or a guarantee of savings, margin, profit, sales,
          or revenue.
        </p>
        <div className="offer-footer-links">
          <Link href="/shopify-csv-checker">Free CSV checker</Link>
          <Link href="/shopify-products-active-not-showing">
            Storefront visibility diagnosis
          </Link>
        </div>
      </footer>
    </main>
  );
}
