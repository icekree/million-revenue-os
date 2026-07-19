"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import type { Opportunity, RevenueTarget } from "@/lib/plan";

type LedgerType = "capital" | "revenue" | "expense" | "refund" | "tax";

type LedgerEntry = {
  id: number;
  occurredAt: string;
  type: LedgerType;
  amountCents: number;
  description: string;
  project: string;
};

type ActionItem = {
  id: number;
  title: string;
  riskLevel: string;
  approvalRequired: number;
  status: string;
  dueDate: string;
};

type DashboardResponse = {
  entries: LedgerEntry[];
  actions: ActionItem[];
};

const typeLabels: Record<LedgerType, string> = {
  capital: "用户投入",
  revenue: "已确认收入",
  expense: "经营支出",
  refund: "退款",
  tax: "税费",
};

function money(cents: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function RevenueConsole({
  opportunities,
  revenueTargets,
}: {
  opportunities: Opportunity[];
  revenueTargets: RevenueTarget[];
}) {
  const [dashboard, setDashboard] = useState<DashboardResponse>({
    entries: [],
    actions: [],
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      const response = await fetch("/api/dashboard", { cache: "no-store" });
      if (!response.ok) throw new Error("台账暂时不可用");
      setDashboard((await response.json()) as DashboardResponse);
    } catch {
      setMessage("台账连接尚未就绪；经营框架仍可正常查看。");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/dashboard", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("台账暂时不可用");
        return response.json() as Promise<DashboardResponse>;
      })
      .then((data) => {
        if (active) setDashboard(data);
      })
      .catch(() => {
        if (active) setMessage("台账连接尚未就绪；经营框架仍可正常查看。");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const metrics = useMemo(() => {
    let capital = 0;
    let revenue = 0;
    let outflow = 0;
    for (const entry of dashboard.entries) {
      if (entry.type === "capital") capital += entry.amountCents;
      if (entry.type === "revenue") revenue += entry.amountCents;
      if (["expense", "refund", "tax"].includes(entry.type)) {
        outflow += entry.amountCents;
      }
    }
    const netAssets = capital + revenue - outflow;
    const safetyFloor = capital * 0.5;
    return { capital, revenue, outflow, netAssets, safetyFloor };
  }, [dashboard.entries]);

  async function addEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const amount = Number(form.get("amount"));
    const description = String(form.get("description") ?? "").trim();
    const type = String(form.get("type")) as LedgerType;
    const project = String(form.get("project") ?? "").trim();

    if (!Number.isFinite(amount) || amount <= 0 || !description) {
      setMessage("请填写有效金额和摘要。");
      return;
    }

    setMessage("正在记录…");
    const response = await fetch("/api/dashboard", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        kind: "ledger",
        amountCents: Math.round(amount * 100),
        description,
        project,
        type,
      }),
    });
    if (!response.ok) {
      setMessage("记录失败，请稍后重试。");
      return;
    }
    event.currentTarget.reset();
    setMessage("已写入经营台账。");
    await loadDashboard();
  }

  async function updateAction(id: number, status: "approved" | "rejected") {
    setMessage("正在更新审批队列…");
    const response = await fetch("/api/dashboard", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "action", id, status }),
    });
    if (!response.ok) {
      setMessage("更新失败，请稍后重试。");
      return;
    }
    setMessage(status === "approved" ? "动作已批准。" : "动作已拒绝。");
    await loadDashboard();
  }

  const progress = Math.min((metrics.revenue / 100_000_000) * 100, 100);
  const floorBreached =
    metrics.capital > 0 && metrics.netAssets <= metrics.safetyFloor;

  return (
    <>
      <section className="metric-grid" aria-label="经营指标">
        <article className="metric-card metric-primary">
          <span>已确认营收</span>
          <strong>{loading ? "—" : money(metrics.revenue)}</strong>
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <small>{progress.toFixed(2)}% / ¥1,000,000</small>
        </article>
        <article className="metric-card">
          <span>当前净资产</span>
          <strong>{loading ? "—" : money(metrics.netAssets)}</strong>
          <small>投入 + 收入 − 全部流出</small>
        </article>
        <article className={`metric-card ${floorBreached ? "metric-alert" : ""}`}>
          <span>50%安全线</span>
          <strong>{loading ? "—" : money(metrics.safetyFloor)}</strong>
          <small>{floorBreached ? "已触发：停止扩张" : "当前未触发"}</small>
        </article>
        <article className="metric-card">
          <span>累计经营流出</span>
          <strong>{loading ? "—" : money(metrics.outflow)}</strong>
          <small>支出、退款与税费</small>
        </article>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="section-index">01</span>
            <h2>12个月收入路径</h2>
          </div>
          <p>每个月按真实收款复盘；落后不自动追加资金。</p>
        </div>
        <div className="trajectory" aria-label="月度营收目标图">
          {revenueTargets.map((target) => (
            <div className="trajectory-column" key={target.month}>
              <div className="bar-shell">
                <div
                  className="bar"
                  style={{ height: `${Math.max(target.revenueWan * 5, 4)}%` }}
                />
              </div>
              <strong>{target.revenueWan}万</strong>
              <span>M{target.month}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="section-index">02</span>
            <h2>首轮赛道终选</h2>
          </div>
          <LinkButton href="/demos">查看行业演示</LinkButton>
        </div>
        <div className="opportunity-grid">
          {opportunities.map((item, index) => (
            <article className="opportunity-card" key={item.slug}>
              <div className="card-topline">
                <span>0{index + 1}</span>
                <strong>{item.score}</strong>
              </div>
              <h3>{item.title}</h3>
              <p>{item.wedge}</p>
              <div className="score-row">
                <span>回款速度</span>
                <b>{item.payback}</b>
              </div>
              <div className="score-row">
                <span>主要风险</span>
                <b>{item.risk}</b>
              </div>
              <small>{item.status}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="two-column">
        <div className="section-block">
          <div className="section-heading compact">
            <div>
              <span className="section-index">03</span>
              <h2>确认队列</h2>
            </div>
          </div>
          <div className="action-list">
            {dashboard.actions.length === 0 ? (
              <p className="empty-state">暂无待确认动作。</p>
            ) : (
              dashboard.actions.map((action) => (
                <article className="action-item" key={action.id}>
                  <div>
                    <span className={`risk-tag risk-${action.riskLevel}`}>
                      {action.riskLevel === "low"
                        ? "低风险"
                        : action.riskLevel === "medium"
                          ? "中风险"
                          : "高风险"}
                    </span>
                    <h3>{action.title}</h3>
                    <small>{action.dueDate} · {action.status}</small>
                  </div>
                  {action.status === "pending" && (
                    <div className="action-buttons">
                      <button
                        className="button-secondary"
                        onClick={() => void updateAction(action.id, "rejected")}
                        type="button"
                      >
                        拒绝
                      </button>
                      <button
                        className="button-primary"
                        onClick={() => void updateAction(action.id, "approved")}
                        type="button"
                      >
                        批准
                      </button>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        </div>

        <div className="section-block">
          <div className="section-heading compact">
            <div>
              <span className="section-index">04</span>
              <h2>新增流水</h2>
            </div>
          </div>
          <form className="ledger-form" onSubmit={addEntry}>
            <label>
              类型
              <select name="type" defaultValue="revenue">
                {Object.entries(typeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <div className="form-row">
              <label>
                金额（元）
                <input min="0.01" name="amount" placeholder="2980" step="0.01" type="number" />
              </label>
              <label>
                项目
                <input name="project" placeholder="制造业诊断" />
              </label>
            </div>
            <label>
              摘要
              <input name="description" placeholder="客户首笔诊断费已收款" />
            </label>
            <button className="button-primary full-width" type="submit">
              写入台账
            </button>
            <p className="form-message" aria-live="polite">{message}</p>
          </form>
        </div>
      </section>

      <section className="section-block rule-band">
        <div>
          <span className="section-index">05</span>
          <h2>资金闸门</h2>
        </div>
        <ol>
          <li><b>首笔回款前</b><span>不追加</span></li>
          <li><b>付费订单 + 30天回本</b><span>建议 ¥1,000</span></li>
          <li><b>累计回款 ¥20,000 + 毛利&gt;50%</b><span>建议 ¥2,000–5,000</span></li>
          <li><b>累计营收 ¥100,000 + 连续2月正现金流</b><span>建议 ¥5,000–10,000</span></li>
        </ol>
      </section>
    </>
  );
}

function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="text-link" href={href}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}
