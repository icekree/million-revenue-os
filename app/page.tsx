import Link from "next/link";
import { RevenueConsole } from "./components/RevenueConsole";
import { opportunities, revenueTargets } from "@/lib/plan";

export default function Home() {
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
          <Link href="/offer">首单诊断</Link>
          <Link href="/shopify-csv-audit">CSV体检</Link>
          <Link href="/build-week">Build Week</Link>
          <Link href="/agent-reliability-sprint">$1.5k Agent Gate</Link>
          <Link href="/paid-trial">$150 Trial</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="eyebrow">12 MONTH OPERATING SYSTEM</div>
        <h1>
          不是押注一个点子。
          <br />
          是每天淘汰错误答案。
        </h1>
        <p className="hero-copy">
          从1000元开始，以100万元已确认营收为终点。每次资金动作先比较至少三个方案，
          每次执行先过风险闸门。
        </p>
        <div className="hero-rules" aria-label="核心规则">
          <span>目标 100万营收</span>
          <span>安全线 50%</span>
          <span>追加上限 10万</span>
          <span>拒绝杠杆</span>
        </div>
      </section>

      <RevenueConsole
        opportunities={opportunities}
        revenueTargets={revenueTargets}
      />

      <footer>
        <p>目标是经营挑战，不是收益承诺。真实付款、签约与资金操作始终需要人工确认。</p>
        <div>
          <Link href="/shopify-csv-audit">Shopify CSV导入前体检</Link>
          <Link href="/shopify-products-active-not-showing">Shopify商品缺失诊断</Link>
          <Link href="/shopify-shipping-cost-per-order">Shopify逐单运费成本</Link>
          <Link href="/shopify-stocky-alternative">Stocky退出迁移清单</Link>
          <Link href="/build-week">OpenAI Build Week demo</Link>
          <Link href="/agent-reliability-sprint">$1,500 agent reliability sprint</Link>
          <Link href="/paid-trial">$150 evidence-first reliability trial</Link>
        </div>
      </footer>
    </main>
  );
}
