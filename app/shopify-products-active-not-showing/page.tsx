import type { Metadata } from "next";
import Link from "next/link";
import { DiagnosticTree } from "./DiagnosticTree";

export const metadata: Metadata = {
  title: "Shopify Products Active but Not Showing — Free Diagnostic",
  description:
    "Use direct product URLs, a Dawn preview, market catalogs, collections, and filter behavior to choose the safest first test when active Shopify products are missing from the storefront.",
  alternates: {
    canonical: "/shopify-products-active-not-showing",
  },
  openGraph: {
    title: "Shopify Products Active but Not Showing",
    description: "Five observations. One safest next test. No admin access or file upload.",
    images: ["/shopify-products-active-not-showing-og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Products Active but Not Showing",
    description: "Free storefront visibility decision tree · No login · No upload",
    images: ["/shopify-products-active-not-showing-og.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Shopify Storefront Visibility Diagnostic",
      url: "https://million-revenue-os.kreejin.chatgpt.site/shopify-products-active-not-showing",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "A browser-local decision tree for choosing the first safe check when active Shopify products are missing from collections, search, or filters.",
    },
    {
      "@type": "Service",
      name: "Shopify storefront visibility diagnosis",
      provider: { "@type": "Person", name: "Kree" },
      offers: { "@type": "Offer", price: "75", priceCurrency: "USD" },
      description:
        "A fixed-scope public-surface diagnosis of one affected collection or vendor path, delivered within 24 hours after scope confirmation.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Why can an active Shopify product be missing from the storefront?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Active status alone does not prove availability in the current sales channel and market catalog. Unlisted status, collection conditions, theme code, apps, and search or filter behavior can also change where a product appears.",
          },
        },
        {
          "@type": "Question",
          name: "Does this tool access Shopify admin or fix the store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. It processes five observations in the browser and suggests the first diagnostic lane. It does not access admin, upload files, inspect theme code, or modify production.",
          },
        },
      ],
    },
  ],
};

export default function ShopifyProductsActiveNotShowingPage() {
  return (
    <main className="offer-shell shopify-offer-shell visibility-shell" lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <Link className="brand" href="/shopify-products-active-not-showing">
          <span className="brand-mark">?</span>
          <span>Storefront Visibility</span>
        </Link>
        <nav aria-label="Storefront visibility navigation">
          <a href="#diagnostic">Free diagnosis</a>
          <a href="#evidence">Official boundaries</a>
          <a href="#scope">Human review</a>
          <a className="offer-nav-cta" href="#diagnostic">Start with one URL</a>
        </nav>
      </header>

      <section className="offer-hero visibility-hero">
        <div className="offer-kicker">
          <span>SHOPIFY STOREFRONT DIAGNOSTIC</span>
          <b>NO LOGIN · NO UPLOAD · NO PRODUCTION CHANGE</b>
        </div>
        <h1>
          Products active.
          <br />
          Storefront missing them.
        </h1>
        <div className="offer-hero-bottom">
          <p>
            Test one direct product URL, one clean Dawn preview, and one affected
            collection before editing theme code or disabling apps.
          </p>
          <a className="offer-main-cta" href="#diagnostic">
            Choose the first test <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Diagnostic summary">
        <span>Five browser-only choices</span>
        <span>Evidence before theme edits</span>
        <span>No Shopify admin access</span>
        <span>Independent guidance</span>
      </section>

      <DiagnosticTree />

      <section className="shopify-evidence" id="evidence" aria-labelledby="evidence-title">
        <span className="offer-label">OFFICIAL BOUNDARIES</span>
        <h2 id="evidence-title">“Active” is only one part of storefront visibility.</h2>
        <p>
          Shopify documents separate filters for product status, sales channel,
          region catalog, and collection. Product publishing per market affects
          online-store listings and search. Shopify also says Unlisted products
          are hidden from Shopify-powered collections and search, while
          storefront filters require a compatible theme. These are diagnostic
          boundaries, not proof of your store&apos;s root cause.
        </p>
        <div>
          <a
            href="https://help.shopify.com/en/manual/products/searching-filtering"
            rel="noreferrer"
            target="_blank"
          >
            Product status and channel filters
          </a>
          <a
            href="https://help.shopify.com/en/manual/markets/customizations/catalogs"
            rel="noreferrer"
            target="_blank"
          >
            Market catalog availability
          </a>
          <a
            href="https://help.shopify.com/en/manual/online-store/storefront-search/managing-searchability"
            rel="noreferrer"
            target="_blank"
          >
            Storefront searchability
          </a>
          <a
            href="https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters"
            rel="noreferrer"
            target="_blank"
          >
            Search &amp; Discovery filters
          </a>
        </div>
      </section>

      <section className="offer-section offer-fit" id="scope">
        <div>
          <span className="offer-label">FIXED HUMAN DIAGNOSIS · $75</span>
          <h2>One affected public collection. Three inspectable outputs.</h2>
          <ul>
            <li>Evidence map across collection, search, and direct product path</li>
            <li>Ranked theme, app, market, collection, and index hypotheses</li>
            <li>One-variable test plan with acceptance, stop, and rollback checks</li>
            <li>Delivery within 24 hours after scope confirmation</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">BOUNDARIES</span>
          <h2>No store login. No theme archive. No root-cause promise.</h2>
          <ul>
            <li>No Shopify admin, collaborator access, passwords, or API keys</li>
            <li>No customer, order, supplier, or pricing data</li>
            <li>No production theme edits or app changes</li>
            <li>No guarantee of repair, ranking, conversion, sales, or revenue</li>
          </ul>
        </div>
      </section>

      <footer>
        <p>
          Independent diagnostic guidance, not Shopify support. A public result can
          narrow the next test; it cannot see private store configuration.
        </p>
        <div className="offer-footer-links">
          <Link href="/shopify-csv-checker">Free CSV checker</Link>
          <Link href="/paid-trial">$150 reliability trial</Link>
        </div>
      </footer>
    </main>
  );
}
