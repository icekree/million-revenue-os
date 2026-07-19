import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "执行手册",
  description: "风险卡、三方案比较、资金申请与复盘的标准流程。",
};

const gates = [
  {
    title: "发现",
    rule: "每天更新市场、政策、竞品和客户反馈，机会池不少于20项。",
  },
  {
    title: "比较",
    rule: "初筛至少6项，终选至少3项；同时给出保守、基准、进取测算。",
  },
  {
    title: "风险",
    rule: "记录资金、市场、交付、法律、平台、隐私、声誉和机会成本。",
  },
  {
    title: "批准",
    rule: "真实发布、报价、签约、付款和投资进入人工确认队列。",
  },
  {
    title: "验证",
    rule: "只用真实回款、毛利、交付时间和复购意愿判断成败。",
  },
  {
    title: "淘汰",
    rule: "假设失效就停止；不因为投入过时间或金钱继续加码。",
  },
];

export default function PlaybookPage() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">¥</span>
          <span>百万营收驾驶舱</span>
        </Link>
        <nav aria-label="主导航">
          <Link href="/">驾驶舱</Link>
          <Link href="/demos">三条赛道</Link>
          <Link href="/playbook">执行手册</Link>
        </nav>
      </header>

      <section className="page-intro">
        <span className="eyebrow">OPERATING PLAYBOOK</span>
        <h1>快做实验，<br />慢做资本决定。</h1>
        <p>执行速度和投资谨慎并不矛盾：可逆动作当天完成，不可逆动作必须留下证据链。</p>
      </section>

      <section className="gate-grid">
        {gates.map((gate, index) => (
          <article key={gate.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{gate.title}</h2>
            <p>{gate.rule}</p>
          </article>
        ))}
      </section>

      <section className="risk-template">
        <div>
          <span className="eyebrow">RISK CARD</span>
          <h2>每次执行前，先回答八个问题</h2>
        </div>
        <ol>
          <li>最坏会损失多少钱？</li>
          <li>需求证据来自哪里，多久以前？</li>
          <li>如果不做，机会成本是什么？</li>
          <li>是否触碰平台、合同、税务或隐私规则？</li>
          <li>交付失败时，退款和声誉成本是多少？</li>
          <li>保守、基准、进取三种结果分别是什么？</li>
          <li>什么证据会证明当前判断错误？</li>
          <li>停止后如何恢复资金、数据和客户关系？</li>
        </ol>
      </section>

      <section className="approval-map">
        <h2>权限边界</h2>
        <div>
          <article>
            <span>自动完成</span>
            <p>研究、分析、开发、测试、演示、报价草稿、销售话术和经营报表。</p>
          </article>
          <article>
            <span>需要确认</span>
            <p>对外发布、客户承诺、签约、实名、收付款、追加资金和真实金融交易。</p>
          </article>
          <article>
            <span>明确禁止</span>
            <p>杠杆、借款扩张、期货期权、非法跨境投资和代管他人资金。</p>
          </article>
        </div>
      </section>
    </main>
  );
}
