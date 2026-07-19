"use client";

import { useMemo, useState } from "react";

type Choice = {
  value: string;
  label: string;
};

type Question = {
  id: string;
  number: string;
  title: string;
  note: string;
  choices: Choice[];
};

const questions: Question[] = [
  {
    id: "direct",
    number: "01",
    title: "Does one affected product load at its direct URL?",
    note: "Use the same market and browser session as the affected storefront view.",
    choices: [
      { value: "loads", label: "Loads normally" },
      { value: "missing", label: "404 or redirects" },
      { value: "untested", label: "Not tested" },
    ],
  },
  {
    id: "dawn",
    number: "02",
    title: "Does a clean Dawn preview show the full collection?",
    note: "Do not publish or edit the live theme. Compare the same public collection in preview.",
    choices: [
      { value: "complete", label: "Dawn is complete" },
      { value: "missing", label: "Still missing" },
      { value: "untested", label: "Not tested" },
    ],
  },
  {
    id: "market",
    number: "03",
    title: "Is the problem limited to one market or catalog?",
    note: "Shopify product publishing per market affects storefront listings and search.",
    choices: [
      { value: "one", label: "One market only" },
      { value: "all", label: "All tested markets" },
      { value: "unchecked", label: "Not checked" },
    ],
  },
  {
    id: "collection",
    number: "04",
    title: "Does the collection page itself show the expected products?",
    note: "Do not use storefront search count as the only visibility test.",
    choices: [
      { value: "complete", label: "Collection is complete" },
      { value: "missing", label: "Collection is incomplete" },
      { value: "unchecked", label: "Not checked" },
    ],
  },
  {
    id: "filter",
    number: "05",
    title: "Do filter counts change after a refresh?",
    note: "Record the URL, selected filters, count, and timestamp before changing anything.",
    choices: [
      { value: "changes", label: "Yes, it changes" },
      { value: "stable", label: "No, it is stable" },
      { value: "na", label: "No filter / unknown" },
    ],
  },
];

const initialAnswers = Object.fromEntries(
  questions.map((question) => [question.id, ""]),
) as Record<string, string>;

function labelFor(questionId: string, value: string) {
  const question = questions.find((item) => item.id === questionId);
  return question?.choices.find((choice) => choice.value === value)?.label ?? "Not answered";
}

export function DiagnosticTree() {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers);

  const diagnosis = useMemo(() => {
    const checks: string[] = [];
    let lane = "Start with one direct product URL";
    let explanation =
      "The first comparison separates publication and market availability from collection, theme, app, and search behavior.";

    if (answers.direct === "missing") {
      lane = "Publication, market, or catalog availability first";
      explanation =
        "A direct product URL that 404s or redirects is not yet evidence of a theme listing bug. Verify Online Store publication, product status, and the catalog assigned to the current market before touching theme code.";
      checks.push(
        "Filter the product by Online Store sales channel and current region catalog.",
        "Confirm the product is Active rather than Unlisted.",
        "Repeat the direct URL in the affected market after recording the result.",
      );
    } else if (answers.direct === "loads" && answers.dawn === "complete") {
      lane = "Current theme, app embed, or filter layer first";
      explanation =
        "The product is publicly reachable and a clean Dawn preview shows the full set. That makes the current theme or an app running inside its collection/search path the highest-value comparison.";
      checks.push(
        "Duplicate the live theme and keep production unchanged.",
        "Compare the affected collection with app embeds disabled one at a time.",
        "Inspect custom availability, pagination, and filter conditions before editing code.",
      );
    } else if (answers.direct === "loads" && answers.dawn === "missing") {
      lane = "Collection, market, or storefront index evidence first";
      explanation =
        "If the direct product loads but the same collection remains incomplete in Dawn, the current theme alone is not a sufficient explanation. Preserve the two URLs and escalate with a minimal reproduction.";
      checks.push(
        "Compare the collection conditions with one known missing product.",
        "Check the same product and collection in each affected market.",
        "Give Shopify Support the direct URL, collection URL, market, timestamp, and Dawn result.",
      );
    } else if (answers.direct === "loads") {
      lane = "Run the Dawn comparison before editing production";
      explanation =
        "The direct product URL proves the item is reachable in this context, but it does not distinguish collection logic from the current theme or an app.";
      checks.push(
        "Preview the same collection in Dawn without publishing it.",
        "Record whether the direct product appears in the collection.",
        "Keep the live theme unchanged until the comparison is repeatable.",
      );
    } else {
      checks.push(
        "Open one affected product by its exact public handle.",
        "Record whether it loads, redirects, or returns 404.",
        "Then compare the same collection in an unpublished Dawn preview.",
      );
    }

    if (answers.market === "one") {
      checks.unshift(
        "Compare the product's assigned catalog with the one market where it is missing.",
      );
    }

    if (answers.collection === "complete") {
      checks.push(
        "Treat a smaller search result count as search relevance evidence, not proof that products are unpublished.",
      );
    }

    if (answers.filter === "changes") {
      checks.push(
        "Capture two refresh results before disabling one filter or search variable; changing counts raise the priority of the app/index path.",
      );
    }

    return { lane, explanation, checks: [...new Set(checks)].slice(0, 5) };
  }, [answers]);

  const answeredCount = Object.values(answers).filter(Boolean).length;
  const mailBody = `Public store URL:
Current theme name/version:
Filter or search app (if any):
One affected public collection or vendor URL:

Direct product URL: ${labelFor("direct", answers.direct)}
Dawn comparison: ${labelFor("dawn", answers.dawn)}
Market scope: ${labelFor("market", answers.market)}
Collection result: ${labelFor("collection", answers.collection)}
Filter count: ${labelFor("filter", answers.filter)}

Do not send Shopify admin access, credentials, customer/order data, theme archives, or other sensitive information.`;
  const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
    "Request: $75 Shopify storefront visibility diagnosis",
  )}&body=${encodeURIComponent(mailBody)}`;

  return (
    <section className="visibility-tree" id="diagnostic" aria-labelledby="diagnostic-title">
      <div className="visibility-tree-heading">
        <div>
          <span className="offer-label">FREE DECISION TREE</span>
          <h2 id="diagnostic-title">Five observations. One safest next test.</h2>
        </div>
        <span>{answeredCount}/5 answered</span>
      </div>

      <div className="visibility-question-list">
        {questions.map((question) => (
          <fieldset className="visibility-question" key={question.id}>
            <legend>
              <span>{question.number}</span>
              {question.title}
            </legend>
            <p>{question.note}</p>
            <div className="visibility-options">
              {question.choices.map((choice) => (
                <button
                  aria-pressed={answers[question.id] === choice.value}
                  className={answers[question.id] === choice.value ? "is-selected" : ""}
                  key={choice.value}
                  onClick={() =>
                    setAnswers((current) => ({
                      ...current,
                      [question.id]: choice.value,
                    }))
                  }
                  type="button"
                >
                  {choice.label}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="visibility-result" aria-live="polite">
        <span className="offer-label">FIRST DIAGNOSTIC LANE</span>
        <h3>{diagnosis.lane}</h3>
        <p>{diagnosis.explanation}</p>
        <ol>
          {diagnosis.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ol>
        <div className="visibility-result-actions">
          <a className="offer-contact-cta" href={contactHref}>
            Request the $75 fixed diagnosis
          </a>
          <button onClick={() => setAnswers(initialAnswers)} type="button">
            Reset answers
          </button>
        </div>
        <small>
          Your selections stay in this browser tab. Nothing is uploaded, saved, or sent until
          you choose to open the prefilled email.
        </small>
      </div>
    </section>
  );
}
