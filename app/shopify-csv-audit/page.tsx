import type { Metadata } from "next";
import Link from "next/link";
import { CsvRiskScanner } from "./CsvRiskScanner";

export const metadata: Metadata = {
  title: "500元Shopify CSV导入前体检",
  description:
    "面向准备新增或覆盖商品的Shopify商家：24小时检查CSV依赖、试导范围和备份回滚清单，不登录后台、不代执行导入。",
  openGraph: {
    title: "Shopify CSV导入前体检",
    description: "首批1家，固定价500元。先发现依赖和覆盖风险，再决定是否导入。",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify CSV导入前体检",
    description: "首批1家 · ¥500 · 24小时",
    images: ["/og.png"],
  },
};

const deliverables = [
  {
    number: "01",
    title: "逐行风险报告",
    copy: "对单个脱敏商品CSV、最多1000个资料行逐行标出字段、严重性、证据和建议动作。",
  },
  {
    number: "02",
    title: "人工复核安全副本",
    copy: "只修正无歧义的机械问题；不确定的Handle、变体、图片和依赖不猜测，全部移入待确认清单。",
  },
  {
    number: "03",
    title: "待确认行清单",
    copy: "把不能安全自动判断的行独立列出，说明需要店主确认的事实，避免问题行混入试导。",
  },
  {
    number: "04",
    title: "试导与回滚清单",
    copy: "给出最多20行的首轮试导、验收和停止步骤；试导后在原范围内修订一次，不代替店主点击导入。",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "申请500元Shopify CSV导入前体检",
)}&body=${encodeURIComponent(`店铺公开网址：
商品与变体大致数量：
这是新增商品还是覆盖现有商品：
希望完成导入的日期：

请勿发送后台账号、API密钥、客户/订单资料、供应商底价或其他敏感信息。CSV只在确认范围后提供脱敏样本。`)}`;

export default function ShopifyCsvAuditPage() {
  return (
    <main className="offer-shell shopify-offer-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">¥</span>
          <span>CSV导入前体检</span>
        </Link>
        <nav aria-label="CSV体检导航">
          <a href="#free-check">免费自检</a>
          <a href="#deliverables">交付物</a>
          <a href="#fit">适合谁</a>
          <a className="offer-nav-cta" href="#start">
            申请首批名额
          </a>
        </nav>
      </header>

      <section className="offer-hero">
        <div className="offer-kicker">
          <span>首批仅接 1 家</span>
          <b>PRE-IMPORT AUDIT · ¥500</b>
        </div>
        <h1>
          导入之前，
          <br />
          先找出最贵的一次覆盖风险。
        </h1>
        <div className="offer-hero-bottom">
          <p>
            不登录你的Shopify后台，不代为执行导入，不接触客户或订单资料。
            只检查脱敏CSV、字段依赖与小批量试导计划，24小时交付一份可执行体检。
          </p>
          <a className="offer-main-cta" href="#start">
            看看怎么开始 <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="服务概要">
        <span>固定价 ¥500</span>
        <span>确认范围后 24 小时</span>
        <span>单文件最多1000个资料行</span>
        <span>不代执行真实导入</span>
      </section>

      <CsvRiskScanner />

      <section className="offer-section" id="deliverables">
        <div className="offer-section-heading">
          <span>WHAT YOU GET</span>
          <h2>四个能逐项检查的文件，而不是一份泛泛建议。</h2>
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
        <div className="sample-package-cta">
          <div>
            <span className="offer-label">完全虚构的公开样例</span>
            <h3>购买前先看交付物长什么样。</h3>
            <p>样例没有真实商家、客户或供应商资料，也不是成功案例或导入保证。</p>
          </div>
          <Link className="offer-contact-cta" href="/shopify-csv-audit-sample">
            查看并下载样例四件套
          </Link>
        </div>
      </section>

      <section className="offer-section offer-fit" id="fit">
        <div>
          <span className="offer-label">适合</span>
          <h2>准备批量新增，或覆盖现有商品资料。</h2>
          <ul>
            <li>已有商品CSV，计划在7天内导入</li>
            <li>包含多选项、多变体、图片或库存字段</li>
            <li>需要更新现有商品而非只新建</li>
            <li>希望先用小样本验证字段映射和回滚</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">暂不适合</span>
          <h2>希望交出后台，或让我直接完成导入。</h2>
          <ul>
            <li>要求提供或代管管理员账号、API密钥</li>
            <li>需要处理客户、订单或供应商底价资料</li>
            <li>要求对排名、销量、转化或收入作结果承诺</li>
            <li>没有可脱敏的代表性CSV样本</li>
          </ul>
        </div>
      </section>

      <section className="offer-process offer-section">
        <div className="offer-section-heading">
          <span>24-HOUR PROCESS</span>
          <h2>四步结束，真实导入仍由店主掌控。</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <b>发送申请邮件</b>
            <p>只发公开店铺网址、规模、更新类型和目标日期。</p>
          </li>
          <li>
            <span>02</span>
            <b>确认脱敏范围</b>
            <p>只接单个商品CSV、最多1000个资料行；超过50条待确认行时先补事实，不猜测。</p>
          </li>
          <li>
            <span>03</span>
            <b>付款与体检</b>
            <p>固定500元；只分析CSV和公开平台规则，不登录后台。</p>
          </li>
          <li>
            <span>04</span>
            <b>24小时交付</b>
            <p>收到逐行报告、安全副本、待确认行和试导回滚清单；试导后可修订一次。</p>
          </li>
        </ol>
      </section>

      <section className="shopify-evidence" aria-labelledby="evidence-title">
        <span className="offer-label">为什么先体检</span>
        <h2 id="evidence-title">官方说明：导入开始后不能取消，也没有导入历史。</h2>
        <p>
          Shopify还提示，覆盖空白值可能清除现有数据，修改商品选项可能重建变体并影响依赖。
          这些是需要先验证的风险，不代表你的店铺已经发生问题。
        </p>
        <div>
          <a
            href="https://help.shopify.com/en/manual/products/import-export/import-products"
            rel="noreferrer"
            target="_blank"
          >
            查看Shopify导入说明
          </a>
          <a
            href="https://help.shopify.com/en/manual/products/import-export/using-csv"
            rel="noreferrer"
            target="_blank"
          >
            查看CSV字段说明
          </a>
        </div>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">首批实验价 · 仅1家</span>
        <h2>先发四项公开信息，不要直接附上CSV。</h2>
        <div className="offer-start-grid">
          <ol>
            <li>店铺公开网址</li>
            <li>商品与变体大致数量</li>
            <li>新增商品或覆盖现有商品</li>
            <li>希望完成导入的日期</li>
          </ol>
          <div>
            <p>
              点击下方按钮会打开你的邮件客户端并预填四项信息。先确认适配性和脱敏范围，再决定是否提供代表性样本；
              不合适就停止，不登录后台，也不会把来信加入营销订阅。
            </p>
            <strong>¥500 / 最多1000行 / 4个交付物 / 1次修订</strong>
            <a className="offer-contact-cta" href={contactHref}>
              邮件申请CSV体检
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>这是导入风险体检，不是Shopify官方服务，也不保证搜索、销量或收入结果。</p>
        <div className="offer-footer-links">
          <Link href="/shopify-csv-checker">English checker</Link>
          <Link href="/shopify-shipping-cost-per-order">
            Shipping cost per order
          </Link>
          <Link href="/offer">查看制造业询盘诊断</Link>
        </div>
      </footer>
    </main>
  );
}
