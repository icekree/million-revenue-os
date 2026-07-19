import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "$150 Evidence-First Reliability Trial",
  description:
    "A fixed-scope, human-reviewed audit of one public or non-sensitive staging flow, delivered within 24 hours of scope confirmation.",
  openGraph: {
    title: "$150 Evidence-First Reliability Trial",
    description:
      "One path. Evidence-tagged failure modes. Three prioritized fixes. Acceptance, rollback, and one verification rerun.",
    images: ["/paid-trial-og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "$150 Evidence-First Reliability Trial",
    description: "One bounded path, delivered within 24 hours of scope confirmation.",
    images: ["/paid-trial-og.png"],
  },
};

const deliverables = [
  {
    number: "01",
    title: "Evidence map",
    copy: "A reproducible path with observed states, failure modes, and clear separation between verified facts and hypotheses.",
  },
  {
    number: "02",
    title: "Three fixes",
    copy: "Three prioritized recommendations, each paired with an acceptance check, stop condition, and rollback path.",
  },
  {
    number: "03",
    title: "One rerun",
    copy: "One verification rerun after an agreed scoped change, with the before-and-after evidence kept explicit.",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "$150 reliability trial — scope check",
)}&body=${encodeURIComponent(`Public or non-sensitive staging URL:
One critical user flow:
Highest-risk outcome to check:
Target date:

Please do not send production credentials, customer or attendee data, private logs, payment data, or unknown attachments.`)}`;

export default function PaidTrialPage() {
  return (
    <main className="offer-shell reliability-trial-shell" lang="en">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">$</span>
          <span>Evidence-first reliability</span>
        </Link>
        <nav aria-label="Paid trial navigation">
          <a href="#deliverables">Deliverables</a>
          <a href="#sample">Sample</a>
          <a href="#fit">Fit</a>
          <a className="offer-nav-cta" href="#start">
            Check fit
          </a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>One bounded path</span>
          <b>FIXED PAID TRIAL · $150</b>
        </div>
        <h1>
          Test the path
          <br />
          that cannot fail quietly.
        </h1>
        <div className="offer-hero-bottom">
          <p>
            An AI-assisted, human-reviewed reliability audit for one public or
            non-sensitive staging flow. No production credentials, no live changes,
            and no invented confidence.
          </p>
          <a className="offer-main-cta" href="#start">
            See the boundary <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Trial summary">
        <span>Fixed price · $150</span>
        <span>Within 24 hours of scope confirmation</span>
        <span>One public or staging path</span>
        <span>One scoped verification rerun</span>
      </section>

      <section className="offer-section" id="deliverables">
        <div className="offer-section-heading">
          <span>WHAT YOU GET</span>
          <h2>A small, inspectable result—not an open-ended consulting engagement.</h2>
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

      <section className="offer-section trial-sample" id="sample">
        <div className="offer-section-heading">
          <span>INSPECT THE FORMAT</span>
          <h2>Weak, stale, and duplicate signals stay visible—not padded into leads.</h2>
        </div>
        <div className="trial-sample-notice">
          <b>FULLY SYNTHETIC</b>
          <p>
            These are invented `.invalid` sources, not customer data, real buyers,
            portfolio results, or a claim of completed client work.
          </p>
        </div>
        <div className="trial-sample-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Signal</th>
                <th>Current evidence</th>
                <th>Decision</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>SIG-002</td>
                <td>Current, unanswered founder request</td>
                <td><span className="trial-decision keep">Keep</span></td>
                <td>Primary buyer signal, deadline, and decision-maker evidence align.</td>
              </tr>
              <tr>
                <td>SIG-003</td>
                <td>Aggregator says open; primary page is closed</td>
                <td><span className="trial-decision reject">Reject</span></td>
                <td>The current primary state overrides the stale listing.</td>
              </tr>
              <tr>
                <td>SIG-005</td>
                <td>Recent expansion, no stated purchase need</td>
                <td><span className="trial-decision hold">Hold</span></td>
                <td>Context is real, but buyer intent is still missing.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="trial-sample-downloads">
          <div>
            <span>01 / REVIEW MATRIX</span>
            <h3>Five rows: keep, reject, hold, and duplicate.</h3>
            <p>Plain-text CSV with the complete evidence and decision schema.</p>
            <a href="/paid-trial-sample/intent-signal-review.csv" download>
              Download the synthetic signal matrix
            </a>
          </div>
          <div>
            <span>02 / CONTROL SHEET</span>
            <h3>Acceptance, stop conditions, and rollback.</h3>
            <p>A compact text checklist for preventing weak rows from entering outreach.</p>
            <a href="/paid-trial-sample/acceptance-and-rollback.txt" download>
              Download acceptance and rollback
            </a>
          </div>
        </div>
      </section>

      <section className="offer-section offer-fit" id="fit">
        <div>
          <span className="offer-label">GOOD FIT</span>
          <h2>One critical flow with a visible outcome.</h2>
          <ul>
            <li>AI-generated app build, preview, change, or deploy</li>
            <li>Signup, onboarding, import, booking, or check-in</li>
            <li>Agentic workflow with human review points</li>
            <li>A public URL or sanitized staging environment</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">STOP HERE</span>
          <h2>Production access or sensitive data is required.</h2>
          <ul>
            <li>Customer, attendee, lead, health, or financial data</li>
            <li>Production credentials, remote control, or live changes</li>
            <li>Unknown code, executables, or untrusted attachments</li>
            <li>A guarantee of uptime, conversion, revenue, or security</li>
          </ul>
        </div>
      </section>

      <section className="offer-process offer-section">
        <div className="offer-section-heading">
          <span>24-HOUR PROCESS</span>
          <h2>Four gates keep the trial small, safe, and verifiable.</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <b>Send four facts</b>
            <p>A public/staging URL, one flow, the highest-risk outcome, and target date.</p>
          </li>
          <li>
            <span>02</span>
            <b>Confirm scope</b>
            <p>I confirm fit and exclusions before any payment or testing begins.</p>
          </li>
          <li>
            <span>03</span>
            <b>Run the audit</b>
            <p>I observe one path and record evidence without changing production.</p>
          </li>
          <li>
            <span>04</span>
            <b>Deliver and rerun</b>
            <p>You receive the evidence, three fixes, and one scoped verification rerun.</p>
          </li>
        </ol>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">SCOPE CHECK · NO FILE UPLOAD</span>
        <h2>Start with four facts. Keep every credential and private record out.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Public or sanitized staging URL</li>
            <li>One critical user flow</li>
            <li>Highest-risk outcome to check</li>
            <li>Target date</li>
          </ol>
          <div>
            <p>
              The email link pre-fills only those four fields. I will confirm fit,
              exclusions, and the decision-maker before payment. If the path needs
              production access, sensitive data, or more than four hours, I stop or
              propose a smaller boundary. Your email is not added to a marketing list.
            </p>
            <strong>$150 / one path / 24 hours / one verification rerun</strong>
            <a className="offer-contact-cta" href={contactHref}>
              Email the four facts
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>
          This is a paid validation offer, not a customer case, employment application,
          real lead list, security certification, or guarantee of uptime, conversion,
          or revenue.
        </p>
        <Link href="/playbook">Inspect the operating playbook</Link>
      </footer>
    </main>
  );
}
