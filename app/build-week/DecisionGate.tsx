"use client";

import { useMemo, useState } from "react";

type Scenario = {
  id: string;
  title: string;
  summary: string;
  evidence: "high" | "medium" | "low";
  costBeforeRevenue: number;
  bindingAction: boolean;
  sensitiveData: boolean;
  upstreamOpen: boolean;
  activeCompetitors: number;
  paymentEvidence: boolean;
};

const scenarios: Scenario[] = [
  {
    id: "paid-trial",
    title: "Paid work-sample request",
    summary: "A current buyer explicitly offers a paid take-home and accepts a bounded, synthetic evaluation slice.",
    evidence: "high",
    costBeforeRevenue: 0,
    bindingAction: false,
    sensitiveData: false,
    upstreamOpen: true,
    activeCompetitors: 1,
    paymentEvidence: true,
  },
  {
    id: "marketplace-deposit",
    title: "Marketplace bid with a deposit",
    summary: "The project fits, but the platform requires a cash reserve before the first verified payment.",
    evidence: "medium",
    costBeforeRevenue: 20,
    bindingAction: false,
    sensitiveData: false,
    upstreamOpen: true,
    activeCompetitors: 2,
    paymentEvidence: true,
  },
  {
    id: "stale-bounty",
    title: "High-value bounty from an aggregator",
    summary: "The marketplace says open, while the canonical GitHub issue is closed and competing pull requests already exist.",
    evidence: "low",
    costBeforeRevenue: 0,
    bindingAction: false,
    sensitiveData: false,
    upstreamOpen: false,
    activeCompetitors: 20,
    paymentEvidence: false,
  },
  {
    id: "signed-order",
    title: "Buyer accepts a scoped sprint",
    summary: "The customer accepts scope and price, but the next step creates a contract and a real payment obligation.",
    evidence: "high",
    costBeforeRevenue: 0,
    bindingAction: true,
    sensitiveData: false,
    upstreamOpen: true,
    activeCompetitors: 0,
    paymentEvidence: true,
  },
];

function decide(scenario: Scenario) {
  if (!scenario.upstreamOpen || scenario.activeCompetitors > 2 || !scenario.paymentEvidence) {
    return {
      verdict: "STOP",
      tone: "stop",
      reason: "Canonical status, competition, or payment evidence fails the execution gate.",
      next: "Record the disconfirming evidence and move to a different channel.",
    };
  }

  if (scenario.costBeforeRevenue > 0) {
    return {
      verdict: "STOP",
      tone: "stop",
      reason: "No new capital is allowed before the first verified payment.",
      next: "Compare the paid path with a zero-cost option; do not fund the bid.",
    };
  }

  if (scenario.bindingAction || scenario.sensitiveData) {
    return {
      verdict: "OWNER GATE",
      tone: "queue",
      reason: "The commercial decision is ready, but the next action is legally or financially binding.",
      next: "Send one high-priority owner alert with the smallest required action.",
    };
  }

  return {
    verdict: "EXECUTE",
    tone: "go",
    reason: "The action is reversible, zero-cost, evidence-backed, and inside the operating mandate.",
    next: "Create the risk card, execute once, verify the external state, and write the result to the ledger.",
  };
}

export function DecisionGate() {
  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const selected = useMemo(
    () => scenarios.find((scenario) => scenario.id === selectedId) ?? scenarios[0],
    [selectedId],
  );
  const decision = decide(selected);

  return (
    <section className="build-gate" aria-labelledby="decision-gate-title">
      <div className="build-section-heading">
        <div>
          <span>LIVE DEMO / 02</span>
          <h2 id="decision-gate-title">Try the decision gate.</h2>
        </div>
        <p>
          The same action can be executable, queued for a human, or stopped. The difference is evidence—not confidence.
        </p>
      </div>

      <div className="build-scenario-tabs" role="tablist" aria-label="Revenue action scenarios">
        {scenarios.map((scenario) => (
          <button
            aria-selected={scenario.id === selected.id}
            className={scenario.id === selected.id ? "is-active" : ""}
            key={scenario.id}
            onClick={() => setSelectedId(scenario.id)}
            role="tab"
            type="button"
          >
            {scenario.title}
          </button>
        ))}
      </div>

      <div className="build-decision-panel">
        <div className="build-scenario-copy">
          <span>SELECTED ACTION</span>
          <h3>{selected.title}</h3>
          <p>{selected.summary}</p>
          <dl>
            <div>
              <dt>Evidence</dt>
              <dd>{selected.evidence}</dd>
            </div>
            <div>
              <dt>Pre-revenue cost</dt>
              <dd>${selected.costBeforeRevenue}</dd>
            </div>
            <div>
              <dt>Active competitors</dt>
              <dd>{selected.activeCompetitors}</dd>
            </div>
            <div>
              <dt>Binding next step</dt>
              <dd>{selected.bindingAction ? "yes" : "no"}</dd>
            </div>
          </dl>
        </div>

        <div className={`build-verdict build-verdict-${decision.tone}`} aria-live="polite">
          <span>DECISION</span>
          <strong>{decision.verdict}</strong>
          <p>{decision.reason}</p>
          <div>
            <b>Next controlled action</b>
            <span>{decision.next}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
