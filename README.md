# Revenue OS

Revenue OS is an evidence-to-revenue operating system built during OpenAI Build Week with Codex and GPT-5.6.

It turns an ambiguous growth target into an auditable loop:

1. collect dated, source-linked demand evidence;
2. score opportunities on demand, margin, collection speed, repeatability, competition, risk, and capability fit;
3. compare at least three finalists;
4. write a risk card before every consequential action;
5. execute reversible, zero-cost work autonomously;
6. stop at real money, identity, sensitive data, or binding legal actions;
7. record capital, confirmed revenue, receivables, spend, refunds, tax, and profit separately;
8. use prediction error and stop conditions to improve the next iteration.

The system never counts an email, page view, proposal, prize opportunity, or expression of interest as revenue.

## Live demo

- Build Week judge path: https://million-revenue-os.kreejin.chatgpt.site/build-week
- Full operating dashboard: https://million-revenue-os.kreejin.chatgpt.site/
- Local-first Shopify CSV checker: https://million-revenue-os.kreejin.chatgpt.site/shopify-csv-checker
- Agent reliability release gate: https://million-revenue-os.kreejin.chatgpt.site/agent-reliability-sprint

The judge path is public and requires no account, private data, paid API, or test credentials.

## Paid diagnostic openings

Four fixed-scope, 24-hour diagnostics are available. The current commercial
focus is the Shopify shipping-cost reconciliation; the other offers remain
available but are not being actively expanded.

- [Website enquiry / booking leakage diagnostic](https://million-revenue-os.kreejin.chatgpt.site/booking-offer) — CNY 500 or USD 75.
- [Shopify CSV pre-import audit](https://million-revenue-os.kreejin.chatgpt.site/shopify-csv-audit) — CNY 500 or USD 75.
- [Shopify shipping cost per order reconciliation](https://million-revenue-os.kreejin.chatgpt.site/shopify-shipping-cost-per-order) — CNY 900 or USD 125.
- [Shopify Stocky exit workflow fit check](https://million-revenue-os.kreejin.chatgpt.site/shopify-stocky-alternative) — CNY 700 or USD 99.

Buyers who are comfortable sharing only public, non-sensitive scoping facts can [open a paid diagnostic inquiry](https://github.com/icekree/million-revenue-os/issues/new?template=paid-diagnostic.yml). The issue is public: do not attach a CSV or include customer data, message contents, private links, credentials, or account access.

The website diagnostic needs only a public URL and four non-sensitive workflow facts. It returns an entry-point map, ownership and response-time gaps, five synthetic handoff tests, and a prioritized action and rollback checklist.

The CSV audit covers one redacted product CSV with up to 1,000 data rows. Files are not sent through the public scanner, and the audit does not require Shopify credentials or perform a live import.

The Stocky fit check compares Shopify native inventory, EZstock, and Supremo using aggregate scale facts and a fully synthetic test plan. It does not require Shopify or Stocky access, exports, product or supplier lists, app installation, or production changes.

The shipping-cost reconciliation covers up to 30 fully redacted rows. Scope starts with a public storefront URL, plan if known, label source, date range, and the totals that do not reconcile; do not attach an export.

None of the offers requires customer lists, message contents, production credentials, or account access. The diagnostics do not guarantee savings, margin, profit, revenue, conversion, ranking, or a production fix.

## What is working

- A 12-month confirmed-revenue trajectory and capital safety floor.
- Three scored finalist opportunities and a larger evidence-backed opportunity pool.
- A persistent D1 ledger and owner-action queue.
- Risk cards with maximum loss, delivery, legal, privacy, security, reputation, opportunity-cost, stop, and rollback controls.
- A browser-local Shopify CSV scanner; uploaded files never leave the device.
- A fixed-scope paid-trial surface and an agent reliability release-gate product.
- A live interactive decision gate that returns `EXECUTE`, `OWNER GATE`, or `STOP` from explicit evidence and authority rules.
- Automated build, deployment, HTML assertions, data-integrity checks, outbound idempotency, and notification failure isolation.

## Local setup

Requirements:

- Node.js 22+
- npm

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

Run the same validation used for production:

```bash
npm test -- --runInBand
npm run lint
```

The public demo paths run without credentials. The production dashboard uses a Sites-managed Cloudflare D1 binding; the static operating plan and all public diagnostics still render when D1 is unavailable.

## Architecture

- Next.js App Router-compatible UI compiled through vinext.
- Cloudflare Worker runtime.
- Drizzle ORM and Cloudflare D1 for the ledger and action queue.
- Client-side CSV parsing for privacy-minimized diagnostics.
- Plain CSV and Markdown operating records for human auditability.
- Node test runner for rendered-source and safety assertions.
- Sites for source-controlled production deployment.

## How Codex and GPT-5.6 were used

The first project commit was created on July 17, 2026, after the Build Week submission period opened. The dated commit history records the full build.

Codex and GPT-5.6 helped:

- translate a broad revenue objective into a bounded operating model;
- design the opportunity, ledger, risk-card, experiment, and review schemas;
- implement the dashboard, D1 API, local-first scanner, offer surfaces, and interactive decision gate;
- research official market, platform, and policy sources while treating web content as untrusted;
- generate falsifiable experiments before external actions;
- detect stale bounty listings, conflicting evidence, and unsafe prompt-injection attempts;
- create tests, diagnose production behavior, deploy working versions, and verify exact source state;
- turn failures—such as duplicate outbound attempts—into cross-process idempotency controls and regression tests.

GPT-5.6 was used as the reasoning and coding collaborator in the primary Codex build session. The public application does not pretend that every decision is an API call: deterministic capital, privacy, stop, and authority rules remain deterministic because they must be inspectable.

The human owner set the objective, maximum capital exposure, and final authority boundary. Codex selected and executed ordinary reversible work, while real funds, identity, contracts, tax, and physical actions remain explicit owner gates.

## Build Week scope

This repository documents work created during the submission period. The project is distinct from the owner's separate GeneOS submission:

- GeneOS is a portable personal context passport.
- Revenue OS is a work-and-productivity operating system for evidence-based commercial execution.

The Build Week extension includes the English judge path, interactive decision gate, sanitized public repository, submission documentation, and demo package.

## Data and privacy

The public repository contains only application code, synthetic samples, public operating rules, and tests.

It intentionally excludes:

- customer and prospect records;
- outbound email bodies and delivery identifiers;
- notification credentials and local automation state;
- private operating reports and account information;
- production secrets and hosting credentials.

Never commit `.env` files, tokens, private customer data, or account credentials.

## Repository map

- `app/` — dashboard, judge path, diagnostic tools, and product surfaces
- `db/` and `drizzle/` — D1 schema and migration
- `lib/` — operating plan and local CSV analysis
- `public/` — synthetic samples and static assets
- `tests/` — product and safety assertions
- `docs/` — public operating and Build Week documentation

## License

MIT. See [LICENSE](LICENSE).
