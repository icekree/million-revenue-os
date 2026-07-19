import type { Metadata } from "next";
import Link from "next/link";
import { opportunities } from "@/lib/plan";

export const metadata: Metadata = {
  title: "三条赛道",
  description: "制造贸易、本地服务与电商内容团队的首轮产品演示。",
};

const demos = [
  {
    slug: "manufacturing",
    code: "MFG / 01",
    title: "询盘到报价，不再靠手工搬运",
    audience: "制造业与外贸企业",
    outcome: "将官网询盘、产品参数、报价单和跟进节奏串成一个可追踪流程。",
    modules: ["多语言产品页", "询盘自动归类", "报价草稿生成", "跟进提醒"],
    offer: "诊断 ¥4,980 · 实施 ¥29,800 起",
  },
  {
    slug: "local-services",
    code: "LOCAL / 02",
    title: "每一个咨询，都有下一步",
    audience: "家装、摄影、维修与企业服务",
    outcome: "让广告、朋友圈和转介绍进入统一的预约、报价和回访路径。",
    modules: ["场景化获客页", "在线需求采集", "自动报价区间", "回访与转介绍"],
    offer: "诊断 ¥2,980 · 实施 ¥19,800 起",
  },
  {
    slug: "ecommerce",
    code: "ECOM / 03",
    title: "内容生产不是堆人，是建系统",
    audience: "电商与内容运营团队",
    outcome: "统一商品资料、内容生成、客服知识和活动复盘，减少重复工作。",
    modules: ["商品资料中台", "多渠道内容草稿", "客服知识库", "活动数据复盘"],
    offer: "诊断 ¥3,980 · 实施 ¥24,800 起",
  },
];

export default function DemosPage() {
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
        <span className="eyebrow">THREE FINALISTS, ONE WINNER</span>
        <h1>先让市场投票，<br />再决定往哪里下注。</h1>
        <p>三个方案使用同一套评分标准。首笔真实付款出现前，任何一个都不被称为“主赛道”。</p>
      </section>

      <section className="demo-list">
        {demos.map((demo, index) => {
          const opportunity = opportunities.find((item) => item.slug === demo.slug);
          return (
            <article className="demo-card" key={demo.slug}>
              <div className="demo-number">{demo.code}</div>
              <div className="demo-main">
                <span>{demo.audience}</span>
                <h2>{demo.title}</h2>
                <p>{demo.outcome}</p>
                <div className="module-list">
                  {demo.modules.map((module) => <span key={module}>{module}</span>)}
                </div>
              </div>
              <aside>
                <div className="score-circle">{opportunity?.score}</div>
                <strong>{demo.offer}</strong>
                <small>{opportunity?.status}</small>
              </aside>
              <div className={`demo-accent accent-${index + 1}`} />
            </article>
          );
        })}
      </section>

      <section className="decision-note">
        <div>
          <span>首轮淘汰规则</span>
          <h2>30天没有付费，换方向；<br />不是追加预算。</h2>
        </div>
        <ul>
          <li>需求证据不足：停止</li>
          <li>毛利连续低于50%：停止</li>
          <li>回款周期超过30天：降级</li>
          <li>有真实预付款：进入下一阶段</li>
        </ul>
      </section>
    </main>
  );
}
