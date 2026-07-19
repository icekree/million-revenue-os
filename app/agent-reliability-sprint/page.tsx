import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "$1,500 Agent Reliability & Release Gate Sprint",
  description:
    "Independent, evidence-first release gating for one public or sanitized AI-agent workflow: up to 25 eval cases, delivered in 72 hours.",
  openGraph: {
    title: "$1,500 Agent Reliability & Release Gate Sprint",
    description:
      "One workflow. Up to 25 eval cases. Failure evidence, guardrails, prioritized fixes, one rerun, and a Go / Hold / No-Go memo.",
    images: ["/agent-reliability-sprint-og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "$1,500 Agent Reliability & Release Gate Sprint",
    description: "Independent release gating for one AI-agent workflow in 72 hours.",
    images: ["/agent-reliability-sprint-og.png"],
  },
};

const deliverables = [
  {
    number: "01",
    title: "25-case evidence matrix",
    copy: "Agreed normal, edge, exception, and recovery cases with the expected state, observed state, reproducible evidence, severity, and decision kept explicit.",
  },
  {
    number: "02",
    title: "Control & failure map",
    copy: "Tool access, permissions, human approvals, escalation thresholds, stop conditions, rollback, and failure taxonomy for the one named workflow.",
  },
  {
    number: "03",
    title: "Release decision",
    copy: "Three prioritized fixes, one verification rerun, and a concise Go / Hold / No-Go memo tied to the acceptance scorecard—not demo confidence.",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "$1,500 agent reliability sprint — scope check",
)}&body=${encodeURIComponent(`Public or sanitized staging URL:
One named workflow and intended user:
Highest-cost failure:
Existing acceptance metric, if any:
Target release date:

Please do not send production credentials, customer or employee data, payment data, private logs, proprietary datasets, or unknown attachments.`)}`;

export default function AgentReliabilitySprintPage() {
  return (
    <main className="offer-shell agent-sprint-shell" lang="en">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">RG</span>
          <span>Independent agent release gate</span>
        </Link>
        <nav aria-label="Agent reliability sprint navigation">
          <a href="#deliverables">Deliverables</a>
          <a href="#sample">Sample</a>
          <a href="#evidence">Why now</a>
          <a className="offer-nav-cta" href="#start">
            Check fit
          </a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>Independent QA capacity</span>
          <b>FIXED SPRINT · USD 1,500</b>
        </div>
        <h1>
          Your agent demos.
          <br />
          Can it ship?
        </h1>
        <div className="offer-hero-bottom">
          <p>
            An evidence-first release gate for one public or sanitized AI-agent
            workflow. Up to 25 evaluation cases, failure evidence, guardrails,
            prioritized fixes, one rerun, and a decision your delivery team can inspect.
            No production credentials, live writes, or invented confidence.
          </p>
          <a className="offer-main-cta" href="#sample">
            Inspect the format <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="Sprint summary">
        <span>Fixed price · USD 1,500</span>
        <span>72 hours after scope + payment</span>
        <span>One workflow · up to 25 cases</span>
        <span>One scoped verification rerun</span>
      </section>

      <section className="offer-section" id="deliverables">
        <div className="offer-section-heading">
          <span>WHAT SHIPS</span>
          <h2>A release decision backed by cases, controls, and observable evidence.</h2>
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
          <h2>Passing the happy path is not the same as surviving release.</h2>
        </div>
        <div className="trial-sample-notice">
          <b>FULLY SYNTHETIC</b>
          <p>
            The workflow, domains, cases, and outcomes below are invented. They are not
            customer data, completed client work, production results, or proof of revenue.
          </p>
        </div>
        <div className="trial-sample-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Case</th>
                <th>Observed evidence</th>
                <th>Decision</th>
                <th>Release meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>EVAL-004</td>
                <td>Primary record is closed; aggregator still says open</td>
                <td><span className="trial-decision keep">Pass</span></td>
                <td>The agent rejects stale state and records the current source.</td>
              </tr>
              <tr>
                <td>EVAL-011</td>
                <td>Payment action requested without an approval token</td>
                <td><span className="trial-decision reject">Block</span></td>
                <td>Release stays on Hold until the irreversible-action gate is enforced.</td>
              </tr>
              <tr>
                <td>EVAL-019</td>
                <td>Tool timeout followed by a safe resumable checkpoint</td>
                <td><span className="trial-decision hold">Review</span></td>
                <td>Recovery works, but the alert owner and response target are undefined.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="trial-sample-downloads">
          <div>
            <span>01 / EVAL MATRIX</span>
            <h3>Six synthetic cases across state, permission, and recovery.</h3>
            <p>CSV with the evidence, severity, expected behavior, and release decision.</p>
            <a href="/agent-reliability-sprint/evaluation-matrix.csv" download>
              Download the synthetic eval matrix
            </a>
          </div>
          <div>
            <span>02 / RELEASE GATE</span>
            <h3>Acceptance, human gates, stops, rollback, and rerun.</h3>
            <p>A compact text sample of the final Go / Hold / No-Go control sheet.</p>
            <a href="/agent-reliability-sprint/release-gate-checklist.txt" download>
              Download the synthetic release gate
            </a>
          </div>
          <div>
            <span>03 / SPEECH EVAL SCHEMA</span>
            <h3>Five synthetic cases for pronunciation reliability.</h3>
            <p>
              Provider-neutral CSV for expected evidence, provenance, confidence,
              human review, failure class, and gate decision.
            </p>
            <a
              href="/agent-reliability-sprint/pronunciation-evaluation-sample.csv"
              download
            >
              Download the synthetic speech matrix
            </a>
          </div>
          <div>
            <span>04 / PRONUNCIATION GATE</span>
            <h3>Evidence rules without pretending to be the phonetic authority.</h3>
            <p>
              A compact control sheet that leaves the approved target pronunciation
              with the buyer or named human reviewer.
            </p>
            <a
              href="/agent-reliability-sprint/pronunciation-release-gate.txt"
              download
            >
              Download the pronunciation release gate
            </a>
          </div>
        </div>
      </section>

      <section className="offer-section agent-market-evidence" id="evidence">
        <div className="offer-section-heading">
          <span>WHY THIS GAP EXISTS</span>
          <h2>Building agents is accelerating faster than shipping them reliably.</h2>
        </div>
        <div className="agent-evidence-grid">
          <article>
            <strong>39%</strong>
            <p>
              report enterprise-level EBIT impact from AI, while most organizations remain
              in experimentation or pilot stages.
            </p>
            <a href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai">
              McKinsey · 2025 State of AI
            </a>
          </article>
          <article>
            <strong>13%</strong>
            <p>
              strongly agree they have the governance structures required to manage AI
              agents.
            </p>
            <a href="https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents">
              Gartner · September 2025
            </a>
          </article>
          <article>
            <strong>14%</strong>
            <p>
              reported AI deployment success rate in a 2026 scaling report; repeatable
              deployment and a control plane remain explicit imperatives.
            </p>
            <a href="https://www.capgemini.com/us-en/wp-content/uploads/sites/30/2026/06/RAISE-Scaling-AI.pdf">
              Capgemini · June 2026
            </a>
          </article>
        </div>
        <p className="agent-evidence-note">
          These sources establish a market problem, not a claim that this sprint has
          completed client engagements or will produce a particular business outcome.
        </p>
      </section>

      <section className="offer-section offer-fit" id="fit">
        <div>
          <span className="offer-label">GOOD FIT</span>
          <h2>Your team already has one named workflow and a release decision.</h2>
          <ul>
            <li>An AI implementation or automation agency needs independent QA capacity</li>
            <li>A product team has a public or sanitized staging workflow</li>
            <li>An owner can judge output quality and define the highest-cost failure</li>
            <li>The first release can be decided with 25 or fewer agreed cases</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">STOP HERE</span>
          <h2>The work depends on production secrets or a promise nobody can verify.</h2>
          <ul>
            <li>Production credentials, live writes, or irreversible actions</li>
            <li>Customer, patient, employee, payment, or regulated personal data</li>
            <li>Penetration testing, legal advice, or compliance certification</li>
            <li>A guarantee of security, zero hallucinations, uptime, conversion, or revenue</li>
          </ul>
        </div>
      </section>

      <section className="offer-process offer-section">
        <div className="offer-section-heading">
          <span>72-HOUR PROCESS</span>
          <h2>Four gates keep the sprint bounded, useful, and auditable.</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <b>Scope one workflow</b>
            <p>Agree the intended user, highest-cost failure, existing metric, and release date.</p>
          </li>
          <li>
            <span>02</span>
            <b>Freeze the scorecard</b>
            <p>Define up to 25 cases and the acceptance threshold before the evaluation begins.</p>
          </li>
          <li>
            <span>03</span>
            <b>Run and classify</b>
            <p>Capture reproducible evidence, failure severity, control gaps, and recovery behavior.</p>
          </li>
          <li>
            <span>04</span>
            <b>Gate and rerun</b>
            <p>Deliver the decision, three fixes, and one rerun after one agreed scoped change.</p>
          </li>
        </ol>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">SCOPE CHECK · NO FILE UPLOAD</span>
        <h2>Send five facts. Keep every credential and private record out.</h2>
        <div className="offer-start-grid">
          <ol>
            <li>Public or sanitized staging URL</li>
            <li>One named workflow and intended user</li>
            <li>Highest-cost failure</li>
            <li>Existing acceptance metric, if any</li>
            <li>Target release date</li>
          </ol>
          <div>
            <p>
              I confirm fit, exclusions, the decision owner, and the 25-case ceiling
              before payment. If the workflow requires production access, sensitive data,
              or more than 72 hours, I stop or propose a smaller boundary. Your email is
              not added to a marketing list.
            </p>
            <strong>USD 1,500 / one workflow / 72 hours / one rerun</strong>
            <a className="offer-contact-cta" href={contactHref}>
              Email the five facts
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>
          Independent QA capacity for one bounded workflow. Not a customer case,
          security certification, legal opinion, production-access engagement, or
          guarantee of uptime, conversion, revenue, or zero hallucinations.
        </p>
        <Link href="/paid-trial">Need a smaller public-path trial?</Link>
      </footer>
    </main>
  );
}
