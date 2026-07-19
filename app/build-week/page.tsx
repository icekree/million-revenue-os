import type { Metadata } from "next";
import Link from "next/link";
import { DecisionGate } from "./DecisionGate";

export const metadata: Metadata = {
  title: "Revenue OS · OpenAI Build Week",
  description:
    "An evidence-to-revenue operating system built with Codex and GPT-5.6.",
};

const operatingLayers = [
  {
    index: "01",
    title: "Evidence ledger",
    copy: "Every market claim keeps its source, publication date, retrieval date, confidence, and decision consequence.",
  },
  {
    index: "02",
    title: "Opportunity scoring",
    copy: "Ideas compete on demand, margin, collection speed, repeatability, competition, risk, and capability fit.",
  },
  {
    index: "03",
    title: "Risk cards",
    copy: "Every action is bounded by maximum loss, privacy, delivery, legal, reputation, stop, and rollback rules.",
  },
  {
    index: "04",
    title: "Audited revenue",
    copy: "Capital, confirmed revenue, receivables, spend, refunds, tax, and profit remain separate. Intent is never revenue.",
  },
];

export default function BuildWeekPage() {
  return (
    <main className="build-week-page">
      <header className="build-header">
        <Link className="build-brand" href="/build-week">
          <span>¥</span>
          <b>Revenue OS</b>
        </Link>
        <nav aria-label="Build Week navigation">
          <a href="#system">System</a>
          <a href="#demo">Decision gate</a>
          <a href="#proof">Proof</a>
          <Link href="/">Live dashboard</Link>
        </nav>
      </header>

      <section className="build-hero">
        <div className="build-kicker">OPENAI BUILD WEEK · WORK &amp; PRODUCTIVITY</div>
        <h1>
          A revenue system
          <br />
          that refuses to
          <br />
          count hope.
        </h1>
        <div className="build-hero-bottom">
          <p>
            Revenue OS turns uncertain opportunities into small, falsifiable experiments—then separates evidence,
            risk, human authority, and real cash before anything can be called growth.
          </p>
          <a className="build-primary-link" href="#demo">
            Run the decision gate <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="build-snapshot" aria-label="Build Week snapshot">
        <article>
          <span>Evidence records</span>
          <strong>89</strong>
          <small>source + date + implication</small>
        </article>
        <article>
          <span>Falsifiable experiments</span>
          <strong>28</strong>
          <small>prediction before action</small>
        </article>
        <article>
          <span>Opportunity pool</span>
          <strong>23</strong>
          <small>three scored finalists</small>
        </article>
        <article className="build-snapshot-honest">
          <span>Unverified intent counted</span>
          <strong>0</strong>
          <small>cash is the truth boundary</small>
        </article>
      </section>

      <section className="build-system" id="system">
        <div className="build-section-heading">
          <div>
            <span>SYSTEM / 01</span>
            <h2>Four layers prevent fake progress.</h2>
          </div>
          <p>
            Most growth dashboards start after the decision. Revenue OS makes the decision itself inspectable.
          </p>
        </div>
        <div className="build-layer-grid">
          {operatingLayers.map((layer) => (
            <article key={layer.index}>
              <span>{layer.index}</span>
              <h3>{layer.title}</h3>
              <p>{layer.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <div id="demo">
        <DecisionGate />
      </div>

      <section className="build-proof" id="proof">
        <div className="build-section-heading">
          <div>
            <span>PROOF / 03</span>
            <h2>Working surfaces, not presentationware.</h2>
          </div>
          <p>
            Judges can test the production system without an account, private data, or paid API access.
          </p>
        </div>
        <div className="build-proof-grid">
          <Link href="/">
            <span>01</span>
            <h3>Operating dashboard</h3>
            <p>Revenue trajectory, finalist comparison, approval queue, ledger, and capital safety floor.</p>
            <b>Open live surface ↗</b>
          </Link>
          <Link href="/shopify-csv-checker">
            <span>02</span>
            <h3>Local-first CSV audit</h3>
            <p>A working browser-side scanner: the merchant&apos;s file never leaves the device.</p>
            <b>Test with sample data ↗</b>
          </Link>
          <Link href="/agent-reliability-sprint">
            <span>03</span>
            <h3>Agent release gate</h3>
            <p>A bounded evaluation product with failure taxonomy, acceptance, stop, and rollback controls.</p>
            <b>Inspect the product ↗</b>
          </Link>
        </div>
      </section>

      <section className="build-codex">
        <span>BUILT JULY 17–19, 2026</span>
        <h2>Codex turned a goal into an operating loop.</h2>
        <p>
          GPT-5.6 and Codex helped translate an ambiguous revenue target into schemas, scoring rules, risk controls,
          browser-local diagnostics, deployment automation, tests, and evidence-driven iteration. The human set the
          capital boundary and authority model; the system documents every consequential decision and stops at real
          money, identity, or binding legal action.
        </p>
        <div>
          <span>20 automated tests</span>
          <span>dated commit history</span>
          <span>synthetic demo data</span>
          <span>production deployment</span>
        </div>
      </section>

      <footer className="build-footer">
        <div>
          <b>Revenue OS</b>
          <p>Evidence first. Cash verified. Risk bounded.</p>
        </div>
        <Link href="/">Open the full production system ↗</Link>
      </footer>
    </main>
  );
}
