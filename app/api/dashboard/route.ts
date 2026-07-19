import { ensureDb, getD1 } from "@/db";

const ledgerTypes = new Set(["capital", "revenue", "expense", "refund", "tax"]);
const actionStatuses = new Set(["approved", "rejected"]);

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureDb();
    const d1 = getD1();
    const [ledgerResult, actionResult] = await Promise.all([
      d1
        .prepare(`
          SELECT
            id,
            occurred_at AS occurredAt,
            type,
            amount_cents AS amountCents,
            description,
            project
          FROM ledger_entries
          ORDER BY occurred_at DESC, id DESC
          LIMIT 200
        `)
        .all(),
      d1
        .prepare(`
          SELECT
            id,
            title,
            risk_level AS riskLevel,
            approval_required AS approvalRequired,
            status,
            due_date AS dueDate
          FROM action_items
          ORDER BY
            CASE status WHEN 'pending' THEN 0 ELSE 1 END,
            id DESC
          LIMIT 50
        `)
        .all(),
    ]);

    return Response.json({
      entries: ledgerResult.results ?? [],
      actions: actionResult.results ?? [],
    });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Dashboard unavailable" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    const payload = (await request.json()) as Record<string, unknown>;
    const d1 = getD1();

    if (payload.kind === "ledger") {
      const type = String(payload.type ?? "");
      const amountCents = Number(payload.amountCents);
      const description = String(payload.description ?? "").trim();
      const project = String(payload.project ?? "").trim();

      if (
        !ledgerTypes.has(type) ||
        !Number.isInteger(amountCents) ||
        amountCents <= 0 ||
        !description ||
        description.length > 240 ||
        project.length > 120
      ) {
        return Response.json({ error: "Invalid ledger entry" }, { status: 400 });
      }

      const result = await d1
        .prepare(`
          INSERT INTO ledger_entries
            (occurred_at, type, amount_cents, description, project)
          VALUES (DATE('now'), ?, ?, ?, ?)
          RETURNING id
        `)
        .bind(type, amountCents, description, project)
        .first();

      return Response.json({ id: result?.id }, { status: 201 });
    }

    if (payload.kind === "action") {
      const id = Number(payload.id);
      const status = String(payload.status ?? "");
      if (!Number.isInteger(id) || id <= 0 || !actionStatuses.has(status)) {
        return Response.json({ error: "Invalid action update" }, { status: 400 });
      }

      await d1
        .prepare("UPDATE action_items SET status = ? WHERE id = ?")
        .bind(status, id)
        .run();
      return Response.json({ ok: true });
    }

    return Response.json({ error: "Unsupported operation" }, { status: 400 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Write failed" },
      { status: 500 },
    );
  }
}
