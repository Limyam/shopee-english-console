/**
 * Shopee English Console — 跟读句子数据
 * ==========================================
 * 如何使用：
 *   1. 在下面 DATA 数组里加一个新 section（tag, title, sub, items）
 *   2. 每一条 = [英文, 中文翻译]
 *   3. 直接刷新页面就能看到
 *
 * 完整用法见 HOW_TO_ADD.md
 */

const PHRASES = [
  // ──────────────────────────────────────────
  // CH.1  数据汇报 · Data Reporting
  // ──────────────────────────────────────────
  {
    tag: "CH.1",
    title: "数据汇报",
    sub: "Data Reporting · 开场与趋势",
    items: [
      ["Let me walk you through this week's performance.", "我来给大家过一遍这周的数据表现。"],
      ["Here's a quick overview of our key metrics.", "这是我们核心指标的简要概览。"],
      ["I'll start with the overall numbers, then break it down by category.", "我先说整体数据，再按品类拆分。"],
      ["Our GMV increased by 15% compared to last month.", "我们的GMV比上月增长了15%。"],
      ["Conversion rate dropped slightly, from 3.2% to 2.8%.", "转化率略有下降，从3.2%降到2.8%。"],
      ["Traffic has been trending upward since the last campaign.", "自上次活动以来，流量一直呈上升趋势。"],
      ["This is a significant improvement compared to Q2.", "相比第二季度，这是一个明显的提升。"],
      ["The numbers remained relatively flat this week.", "这周数据基本持平。"],
    ],
  },

  // ──────────────────────────────────────────
  // CH.2  数据归因 · Explaining the Why
  // ──────────────────────────────────────────
  {
    tag: "CH.2",
    title: "数据归因",
    sub: "Explaining the Why",
    items: [
      ["This growth was mainly driven by the flash sale campaign.", "这次增长主要是由限时秒杀活动带动的。"],
      ["The drop in conversion is likely due to increased competitor pricing.", "转化率下降可能是因为竞品降价了。"],
      ["We believe this is a seasonal effect.", "我们认为这是季节性因素影响。"],
      ["One possible reason is the delay in restocking.", "一个可能的原因是补货延迟。"],
      ["That covers the key numbers — happy to take any questions.", "数据部分讲完了，欢迎提问。"],
    ],
  },

  // ──────────────────────────────────────────
  // CH.3  策略讨论 · Strategy Discussion
  // ──────────────────────────────────────────
  {
    tag: "CH.3",
    title: "策略讨论",
    sub: "Strategy Discussion · 提出与回应",
    items: [
      ["I'd like to propose that we shift more budget to Product A.", "我建议把更多预算转向A产品。"],
      ["My suggestion would be to focus on the Indonesia market first.", "我的建议是先聚焦印尼市场。"],
      ["I think we should consider running a bundle promotion.", "我认为我们应该考虑做组合促销。"],
      ["I agree, that makes sense given the current trend.", "我同意，考虑到目前的趋势这样做说得通。"],
      ["I see your point, but I'm a bit concerned about the cost.", "我理解你的意思，但我有点担心成本问题。"],
      ["I'm not fully convinced this will work for our category.", "我不太确定这个方法适合我们的品类。"],
      ["Could we consider an alternative approach instead?", "我们能不能考虑一个替代方案？"],
    ],
  },

  // ──────────────────────────────────────────
  // CH.4  提问与分工 · Clarify & Assign
  // ──────────────────────────────────────────
  {
    tag: "CH.4",
    title: "提问与分工",
    sub: "Clarify & Assign",
    items: [
      ["Could you clarify what you mean by 'underperforming'?", "能具体说说“表现不佳”是指什么吗？"],
      ["What's the timeline for this campaign?", "这个活动的时间线是什么？"],
      ["Do we have data to support this decision?", "有数据支持这个决定吗？"],
      ["Let's assign this to the marketing team by Friday.", "我们把这个任务分给市场团队，周五前完成。"],
      ["Can you follow up on this and report back next week?", "你能跟进一下，下周汇报吗？"],
      ["I'll take ownership of this and update everyone by Wednesday.", "我来负责这个，周三前更新给大家。"],
      ["Let's recap the key takeaways from today's meeting.", "我们回顾一下今天会议的要点。"],
    ],
  },

  // ──────────────────────────────────────────
  // CH.5  救场句 · Rescue Phrases
  // ──────────────────────────────────────────
  {
    tag: "CH.5",
    title: "救场句",
    sub: "Rescue Phrases · 卡壳时用",
    items: [
      ["Sorry, could you say that again?", "抱歉，能再说一遍吗？"],
      ["Let me rephrase that.", "我换个方式说。"],
      ["Give me a second to check the exact number.", "给我一点时间核对一下具体数字。"],
      ["I'll need to double-check and get back to you on that.", "我需要再确认一下，之后回复你。"],
      ["Sorry, what does that mean in this context?", "抱歉，这个在这里是什么意思？"],
    ],
  },

  // ── 以后加新的 section 在这里复制上面的结构 ──
  // {
  //   tag: "CH.6",
  //   title: "你的新分类",
  //   sub: "English Subtitle",
  //   items: [
  //     ["English sentence.", "中文翻译。"],
  //   ],
  // },
];

/**
 * 词汇表 — 在页面底部展示
 * 格式：[英文术语, 中文解释]
 */
const VOCAB = [
  ["impressions", "曝光量"],
  ["CTR (click-through rate)", "点击率"],
  ["conversion rate", "转化率"],
  ["AOV (average order value)", "客单价"],
  ["repeat purchase rate", "复购率"],
  ["return rate", "退货率"],
  ["ACOS (advertising cost of sale)", "广告花费占比"],
  ["inventory turnover", "库存周转"],
  ["GMV (gross merchandise volume)", "商品交易总额"],
  ["ROI (return on investment)", "投资回报率"],
];
