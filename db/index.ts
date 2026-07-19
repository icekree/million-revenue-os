import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export function getD1() {
  if (!env.DB) {
    throw new Error("Cloudflare D1 binding `DB` is unavailable.");
  }
  return env.DB;
}

export function getDb() {
  return drizzle(getD1(), { schema });
}

export async function ensureDb() {
  const d1 = getD1();
  await d1.batch([
    d1.prepare(`
      CREATE TABLE IF NOT EXISTS ledger_entries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        occurred_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        type TEXT NOT NULL,
        amount_cents INTEGER NOT NULL,
        description TEXT NOT NULL,
        project TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `),
    d1.prepare(`
      CREATE TABLE IF NOT EXISTS action_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        risk_level TEXT NOT NULL DEFAULT 'medium',
        approval_required INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'pending',
        due_date TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `),
    d1.prepare(`
      CREATE INDEX IF NOT EXISTS ledger_entries_occurred_at_idx
      ON ledger_entries (occurred_at)
    `),
    d1.prepare(`
      CREATE INDEX IF NOT EXISTS action_items_status_idx
      ON action_items (status)
    `),
    d1
      .prepare(`
        INSERT OR IGNORE INTO ledger_entries
          (id, occurred_at, type, amount_cents, description, project)
        VALUES (1, '2026-07-17', 'capital', 100000, '项目初始本金', 'Revenue OS')
      `),
    d1
      .prepare(`
        INSERT OR IGNORE INTO action_items
          (id, title, risk_level, approval_required, status, due_date)
        VALUES (1, '批准首轮三个行业演示用于一对一需求访谈', 'low', 1, 'pending', 'Day 7')
      `),
    d1
      .prepare(`
        INSERT OR IGNORE INTO action_items
          (id, title, risk_level, approval_required, status, due_date)
        VALUES (2, '确认制造业与贸易赛道的首批目标客户画像', 'medium', 1, 'pending', 'Day 10')
      `),
  ]);
}
