import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopify Stocky Alternative — Migration Checklist for August 2026",
  description:
    "A report-first Stocky shutdown checklist, current Shopify-native and low-cost app boundaries, a synthetic workflow test, and a fixed $99 fit check with no store access.",
  alternates: {
    canonical: "/shopify-stocky-alternative",
  },
  openGraph: {
    title: "Stocky ends August 31, 2026",
    description:
      "Migrate the workflow, not just the app. Free checklist and a fixed $99 fit check.",
    images: ["/shopify-stocky-alternative/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Stocky Alternative Checklist",
    description: "Free migration checklist · Synthetic test · Fixed $99 fit check",
    images: ["/shopify-stocky-alternative/og.png"],
  },
};

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "$99 Stocky exit fit check — scope",
)}&body=${encodeURIComponent(`Public storefront URL:
Approximate product count:
Approximate variant count:
Purchase orders per month:
Approximate vendor count:
Are product tags consistently populated? Yes / No / Mixed
Is a non-production test store available? Yes / No

Do not send Shopify or Stocky access, exports, product/SKU lists, supplier names, costs, customer/order/payment data, credentials, admin links, private links, or screenshots containing business data.`)}`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      headline: "Shopify Stocky alternative and migration checklist",
      url: "https://million-revenue-os.kreejin.chatgpt.site/shopify-stocky-alternative",
      description:
        "A workflow-first checklist for preserving Stocky history and comparing Shopify native inventory, EZstock, and Supremo before the August 31, 2026 shutdown.",
      datePublished: "2026-07-20",
      dateModified: "2026-07-20",
    },
    {
      "@type": "Service",
      name: "Stocky exit workflow fit check",
      provider: { "@type": "Person", name: "Kree" },
      offers: {
        "@type": "Offer",
        price: "99",
        priceCurrency: "USD",
      },
      description:
        "A fixed-scope comparison, synthetic acceptance test, preservation checklist, and rollback plan delivered within 24 hours after scope and cleared payment.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "When does Shopify Stocky stop working?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shopify says Stocky will no longer manage inventory after August 31, 2026. Read-only export access will remain for at least 90 days after that date.",
          },
        },
        {
          "@type": "Question",
          name: "Does Stocky history move automatically into Shopify?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Shopify says historical purchase orders and stocktakes do not move automatically, suppliers cannot be exported, and historical purchase-order statuses, received quantities, and supplier links cannot be imported.",
          },
        },
        {
          "@type": "Question",
          name: "Does the fit check need Shopify or Stocky access?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. It starts with aggregate counts and a fully synthetic test plan. It never needs store access, exports, SKUs, supplier names, costs, orders, customers, payments, credentials, or private links.",
          },
        },
      ],
    },
  ],
};

const migrationSteps = [
  {
    number: "01",
    title: "Export history before the deadline",
    copy: "Save the Stocky reports you need for old purchase orders and stocktakes. Shopify says this history will not move automatically and suppliers cannot be exported.",
  },
  {
    number: "02",
    title: "Write the workflow as acceptance tests",
    copy: "Record how you choose a vendor, set reorder or target levels, filter tags, exclude variants, receive partial POs, count stock, print labels, and transfer inventory.",
  },
  {
    number: "03",
    title: "Compare limits before features",
    copy: "Check product, variant, PO, location, and supplier limits first. A feature list is not proof that one combined workflow works at your scale.",
  },
  {
    number: "04",
    title: "Run synthetic cases and keep rollback",
    copy: "Use invented products and vendors in a test store. Reconcile counts, receiving, transfers, and exports before changing the live purchasing process.",
  },
];

const comparison = [
  {
    name: "Shopify native",
    price: "No separate app selected",
    evidence:
      "Shopify documents purchase orders, transfers, stocktakes, and Sidekick-assisted reorder or rebalance suggestions.",
    boundary:
      "Historical PO state does not import; suppliers must be recreated. Exact tag-filtered target-stock workflows remain UNVERIFIED.",
    href: "https://help.shopify.com/en/manual/products/inventory/transitioning-from-stocky",
  },
  {
    name: "EZstock",
    price: "Free: 5 POs/month · Starter: USD 19/month",
    evidence:
      "The current App Store listing says unlimited products and suppliers on both plans, with reorder points and a low-stock dashboard.",
    boundary:
      "The listing does not prove a vendor + tag + target-stock-one workflow. Treat fit as UNVERIFIED until a synthetic trial passes.",
    href: "https://apps.shopify.com/ezstock",
  },
  {
    name: "Supremo",
    price: "Free: 100 products · Starter: USD 19/month",
    evidence:
      "The current App Store listing says the Starter plan supports 500 products and 10,000 variants with all features included.",
    boundary:
      "The listing does not prove tag-filtered PO generation or every Stocky behavior. Treat fit as UNVERIFIED until tested.",
    href: "https://apps.shopify.com/supremo",
  },
];

const deliverables = [
  {
    number: "01",
    title: "Three-path acceptance matrix",
    copy: "Shopify native, EZstock, and Supremo mapped to your exact purchasing, receiving, counting, transfer, and audit requirements.",
  },
  {
    number: "02",
    title: "Synthetic trial script",
    copy: "Invented products, variants, vendors, tags, odd-size exclusions, target levels, partial receipts, and rollback cases—without business data.",
  },
  {
    number: "03",
    title: "Cutover recommendation",
    copy: "A recommended path, unresolved cells, preservation tasks, owner checks, stop conditions, and a reversible cutover sequence.",
  },
];

export default function ShopifyStockyAlternativePage() {
  return (
    <main className="offer-shell shopify-offer-shell stocky-offer-shell" lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <Link className="brand" href="/shopify-stocky-alternative">
          <span className="brand-mark">→</span>
          <span>Stocky Exit Checklist</span>
        </Link>
        <nav aria-label="Stocky migration navigation">
          <a href="#free-checklist">Free checklist</a>
          <a href="#compare">Compare paths</a>
          <a href="#sample">Synthetic test</a>
          <a className="offer-nav-cta" href="#start">
            Check fit
          </a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>STOCKY SHUTDOWN · AUGUST 31, 2026</span>
          <b>WORKFLOW FIRST · NO STORE LOGIN</b>
        </div>
        <h1>
          Migrate the workflow.
          <br />
          Not just the app.
        </h1>
        <div className="offer-hero-bottom">
          <p>
            Preserve the history Shopify will not move, turn your real Stocky
            process into acceptance tests, and verify a low-cost path before it
            touches live purchasing or inventory.
          </p>
          <a className="offer-main-cta" href="#free-checklist">
            Start with the free checklist <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Stocky exit summary">
        <span>Official cutoff · August 31, 2026</span>
        <span>Free migration checklist first</span>
        <span>Fixed fit check · USD 99 / CNY 700</span>
        <span>24 hours after scope + cleared payment</span>
      </section>

      <section className="shopify-evidence" aria-labelledby="stocky-official">
        <span className="offer-label">OFFICIAL MIGRATION BOUNDARY</span>
        <h2 id="stocky-official">Export history now. Recreate what cannot move.</h2>
        <p>
          Shopify&apos;s current help center says Stocky stops managing inventory
          after August 31, 2026. Historical purchase orders and stocktakes do not
          move automatically, suppliers cannot be exported, and historical PO
          statuses, received quantities, and supplier links cannot be imported.
          Read-only export access remains for at least 90 days after the cutoff.
        </p>
        <div>
          <a
            href="https://help.shopify.com/en/manual/products/inventory/transitioning-from-stocky"
            rel="noreferrer"
            target="_blank"
          >
            Shopify migration guide
          </a>
          <a
            href="https://help.shopify.com/en/manual/products/inventory/purchase-orders"
            rel="noreferrer"
            target="_blank"
          >
            Shopify purchase orders
          </a>
          <a
            href="https://help.shopify.com/en/manual/products/inventory/transfers"
            rel="noreferrer"
            target="_blank"
          >
            Shopify transfers
          </a>
        </div>
      </section>

      <section className="offer-section" id="free-checklist">
        <div className="offer-section-heading">
          <span>FREE MIGRATION CHECKLIST</span>
          <h2>Four gates before installing or paying for a replacement.</h2>
        </div>
        <div className="offer-deliverables">
          {migrationSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="offer-section" id="compare">
        <div className="offer-section-heading">
          <span>CURRENT PUBLIC LIMITS</span>
          <h2>Three low-cost paths. None is assumed to fit.</h2>
        </div>
        <div className="stocky-comparison">
          {comparison.map((path) => (
            <article key={path.name}>
              <span>RETRIEVED 2026-07-20</span>
              <h3>{path.name}</h3>
              <strong>{path.price}</strong>
              <p>{path.evidence}</p>
              <p className="stocky-boundary">{path.boundary}</p>
              <a href={path.href} rel="noreferrer" target="_blank">
                Verify the current official listing
              </a>
            </article>
          ))}
        </div>
        <p className="stocky-source-note">
          Independent comparison. No affiliate relationship or app endorsement.
          Prices and limits can change; verify them before installing or paying.
        </p>
      </section>

      <section className="offer-section" id="sample">
        <div className="offer-section-heading">
          <span>PUBLIC, SYNTHETIC CONTROLS</span>
          <h2>Test the workflow without exposing the workflow data.</h2>
        </div>
        <div className="trial-sample-notice">
          <b>NO STORE, PRODUCT, SUPPLIER, OR ORDER DATA</b>
          <p>
            The public matrix and test script use invented cases. `UNVERIFIED`
            means a listing does not prove the combined behavior; it is not a
            negative verdict or a claim from the app vendor.
          </p>
        </div>
        <div className="trial-sample-downloads">
          <div>
            <span>01 / ACCEPTANCE MATRIX</span>
            <h3>Current public facts and explicit unknowns.</h3>
            <p>CSV with no customer, merchant, product, supplier, or account data.</p>
            <a href="/shopify-stocky-alternative/workflow-acceptance-matrix.csv" download>
              Download the public matrix
            </a>
          </div>
          <div>
            <span>02 / TEST + ROLLBACK</span>
            <h3>Synthetic cases before live cutover.</h3>
            <p>A text checklist for preservation, testing, acceptance, and rollback.</p>
            <a href="/shopify-stocky-alternative/migration-test-and-rollback.txt" download>
              Download the test plan
            </a>
          </div>
        </div>
      </section>

      <section className="offer-section" id="scope">
        <div className="offer-section-heading">
          <span>FIXED FIT CHECK · USD 99 / CNY 700</span>
          <h2>One workflow, three paths, no production access.</h2>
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
          <h2>Your problem is a specific workflow, not an app directory.</h2>
          <ul>
            <li>You use Stocky for POs, reordering, receiving, counts, or transfers</li>
            <li>Generic feature lists do not answer your exact acceptance criteria</li>
            <li>You can describe scale and workflow using aggregate facts only</li>
            <li>A named owner can run or approve a synthetic test and cutover</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">STOP HERE</span>
          <h2>No live inventory, sensitive data, or continuity promise.</h2>
          <ul>
            <li>No Shopify or Stocky login, collaborator access, or app installation</li>
            <li>No exports, SKUs, products, supplier names, costs, or PO history</li>
            <li>No customers, orders, payments, credentials, or private links</li>
            <li>No guarantee of fit, migration, uptime, savings, profit, or revenue</li>
          </ul>
        </div>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">SCOPE CHECK · DO NOT ATTACH EXPORTS</span>
        <h2>Send seven aggregate answers. Keep the real catalog out.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Public storefront URL</li>
            <li>Approximate product count</li>
            <li>Approximate variant count</li>
            <li>Purchase orders per month</li>
            <li>Approximate vendor count</li>
            <li>Whether product tags are consistent</li>
            <li>Whether a test store is available</li>
          </ol>
          <div>
            <p>
              I confirm exclusions and acceptance criteria before payment. Do not
              attach exports, screenshots, or lists. Your email is not added to a
              marketing list.
            </p>
            <strong>USD 99 / CNY 700 · 3 paths · 24 hours · one revision</strong>
            <a className="offer-contact-cta" href={contactHref}>
              Email the aggregate facts
            </a>
            <a
              className="stocky-secondary-cta"
              href="https://github.com/icekree/million-revenue-os/issues/new?template=paid-diagnostic.yml"
              rel="noreferrer"
              target="_blank"
            >
              Or open a public, non-sensitive inquiry
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>
          Independent migration diagnosis, not Shopify support, app-vendor
          advice, bookkeeping, accounting, tax, audit, or a guarantee of fit,
          continuity, savings, profit, sales, or revenue.
        </p>
        <div className="offer-footer-links">
          <Link href="/shopify-shipping-cost-per-order">
            Shipping-cost reconciliation
          </Link>
          <Link href="/shopify-csv-checker">Free CSV checker</Link>
        </div>
      </footer>
    </main>
  );
}

