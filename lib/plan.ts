export type RevenueTarget = {
  month: number;
  revenueWan: number;
  cumulativeWan: number;
};

export type Opportunity = {
  slug: string;
  title: string;
  score: number;
  wedge: string;
  payback: string;
  risk: string;
  status: string;
};

export const revenueTargets: RevenueTarget[] = [
  { month: 1, revenueWan: 0.5, cumulativeWan: 0.5 },
  { month: 2, revenueWan: 1.5, cumulativeWan: 2 },
  { month: 3, revenueWan: 3, cumulativeWan: 5 },
  { month: 4, revenueWan: 5, cumulativeWan: 10 },
  { month: 5, revenueWan: 7, cumulativeWan: 17 },
  { month: 6, revenueWan: 9, cumulativeWan: 26 },
  { month: 7, revenueWan: 10, cumulativeWan: 36 },
  { month: 8, revenueWan: 11, cumulativeWan: 47 },
  { month: 9, revenueWan: 12, cumulativeWan: 59 },
  { month: 10, revenueWan: 13, cumulativeWan: 72 },
  { month: 11, revenueWan: 14, cumulativeWan: 86 },
  { month: 12, revenueWan: 14, cumulativeWan: 100 },
];

export const opportunities: Opportunity[] = [
  {
    slug: "manufacturing",
    title: "制造与贸易",
    score: 82,
    wedge: "从多语言询盘、自动报价和客户跟进切入，直接缩短成交周期。",
    payback: "中等",
    risk: "销售周期",
    status: "首轮优先验证 · 尚未投入",
  },
  {
    slug: "local-services",
    title: "本地服务",
    score: 78,
    wedge: "用预约、报价和回访闭环替代只做展示页，突出可测量的线索价值。",
    payback: "较快",
    risk: "预算分化",
    status: "并行验证 · 尚未投入",
  },
  {
    slug: "ecommerce",
    title: "电商与内容",
    score: 76,
    wedge: "围绕商品素材、客服知识库和活动复盘构建轻量运营工作台。",
    payback: "较快",
    risk: "平台依赖",
    status: "并行验证 · 尚未投入",
  },
];
