import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "500元预约漏损诊断",
  description:
    "面向婚礼、室内设计等高客单本地服务：24小时梳理预约进入、分派、首次联系与到店路径。",
  openGraph: {
    title: "24小时预约漏损诊断",
    description: "首批1家，固定价500元。只梳理路径、漏损点与三项最小改造。",
    images: ["/booking-offer-og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "24小时预约漏损诊断",
    description: "首批1家 · ¥500",
    images: ["/booking-offer-og.png"],
  },
};

const deliverables = [
  {
    number: "01",
    title: "预约路径图",
    copy: "把官网、LINE、WhatsApp、社交平台到专人联系与到店的路径画清楚。",
  },
  {
    number: "02",
    title: "漏损点清单",
    copy: "标出入口分散、字段不足、重复跟进、响应等待和预约未到等待验证问题。",
  },
  {
    number: "03",
    title: "三项最小改造",
    copy: "只给能在现有工具上执行的动作，写明负责人、指标、停止和回滚方式。",
  },
];

const contactHref = `mailto:icekree@gmail.com?subject=${encodeURIComponent(
  "申请500元预约漏损诊断",
)}&body=${encodeURIComponent(`企业官网：
主要预约或咨询入口：
最近30天大致咨询量：
最想缩短的一个环节：

请勿发送客户姓名、LINE ID、电话、聊天记录、平面图、预算、账号或其他隐私资料。`)}`;

export default function BookingOfferPage() {
  return (
    <main className="offer-shell booking-offer-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">¥</span>
          <span>预约漏损诊断</span>
        </Link>
        <nav aria-label="预约诊断导航">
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
          <b>BOOKING DIAGNOSTIC · ¥500</b>
        </div>
        <h1>
          24小时，
          <br />
          找出一处正在流失的预约机会。
        </h1>
        <div className="offer-hero-bottom">
          <p>
            不重做网站，不替换预约系统，不接触客户姓名、聊天记录或隐私资料。
            只梳理咨询进入、负责人分派、首次联系和到店路径，交付一页可执行诊断。
          </p>
          <a className="offer-main-cta" href="#start">
            看看怎么开始 <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="offer-strip" aria-label="服务概要">
        <span>固定价 ¥500</span>
        <span>确认范围后 24 小时</span>
        <span>1 次 15 分钟访谈</span>
        <span>不承诺收入结果</span>
      </section>

      <section className="offer-section" id="deliverables">
        <div className="offer-section-heading">
          <span>WHAT YOU GET</span>
          <h2>不是营销方案。只交付能马上核验的三样东西。</h2>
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
      </section>

      <section className="offer-section offer-fit" id="fit">
        <div>
          <span className="offer-label">适合</span>
          <h2>单笔服务价值高，预约却散落在多个入口。</h2>
          <ul>
            <li>婚礼、室内设计、摄影或专业咨询团队</li>
            <li>单笔服务价值通常高于1000元</li>
            <li>每月已有约10条以上咨询</li>
            <li>官网、LINE或社交平台有两个以上入口</li>
          </ul>
        </div>
        <div className="offer-not-fit">
          <span className="offer-label">暂不适合</span>
          <h2>还没有咨询，或希望自动替你承诺价格。</h2>
          <ul>
            <li>要求群发、抓取私人联系方式</li>
            <li>需要代收客户隐私或完整聊天记录</li>
            <li>医疗、法律、金融等受监管服务</li>
            <li>要求保证预约量、成交率或收入</li>
          </ul>
        </div>
      </section>

      <section className="offer-process offer-section">
        <div className="offer-section-heading">
          <span>24-HOUR PROCESS</span>
          <h2>四步结束，不把诊断拖成改造项目。</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <b>发送申请邮件</b>
            <p>发送官网、主要预约渠道与大致月咨询量。</p>
          </li>
          <li>
            <span>02</span>
            <b>15分钟访谈</b>
            <p>只讲最近一条咨询经过，不提供客户身份或聊天正文。</p>
          </li>
          <li>
            <span>03</span>
            <b>确认范围与付款</b>
            <p>固定500元；不适合时会在付款前直接说明。</p>
          </li>
          <li>
            <span>04</span>
            <b>24小时交付</b>
            <p>收到一页路径、漏损假设和三项优先动作。</p>
          </li>
        </ol>
      </section>

      <section className="offer-start" id="start">
        <span className="offer-label">首批实验价 · 仅1家</span>
        <h2>先发四项信息，不需要发任何客户隐私。</h2>
        <div className="offer-start-grid">
          <ol>
            <li>企业官网链接</li>
            <li>主要预约或咨询入口</li>
            <li>最近30天大致咨询量</li>
            <li>最想缩短的一个环节</li>
          </ol>
          <div>
            <p>
              点击下方按钮会打开你的邮件客户端并预填四项信息。确认问题、范围和决策人后再进入付款；
              不合适就停止，不推销实施，也不会把来信加入营销订阅。
            </p>
            <strong>¥500 / 1次诊断 / 24小时交付</strong>
            <a className="offer-contact-cta" href={contactHref}>
              邮件申请首批诊断
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>这是付费需求验证，不是收益保证。公开页面观察不代表企业内部一定存在问题。</p>
        <Link href="/shopify-csv-audit">查看Shopify CSV导入前体检</Link>
      </footer>
    </main>
  );
}
