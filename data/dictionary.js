/**
 * Shopee English Console — 单词查询词典
 * ==========================================
 * key: 小写英文单词
 * value: [中文释义, 词性标注（可选）]
 *
 * 添加新词: 直接在 DICT 对象里加一行即可。
 * 后续可以拆分出多个文件（如 business.js、daily.js）。
 */

const DICT = {
  // ─── 冠词 / 代词 · 不显示释义 ───
  // 这些词太基础，点击时不弹窗
  __skip: new Set([
    "a", "an", "the", "this", "that", "these", "those",
    "i", "you", "he", "she", "it", "we", "they",
    "me", "him", "her", "us", "them",
    "my", "your", "his", "its", "our", "their",
    "mine", "yours", "hers", "its", "ours", "theirs",
    "myself", "yourself", "himself", "herself", "itself", "ourselves", "themselves",
    "am", "is", "are", "was", "were", "been", "being",
    "do", "does", "did", "done", "doing",
    "have", "has", "had", "having",
    "can", "could", "will", "would", "shall", "should", "may", "might", "must",
    "to", "of", "in", "on", "at", "by", "for", "with", "from", "about",
    "into", "through", "during", "before", "after", "above", "below", "between",
    "and", "or", "but", "nor", "yet", "so", "if", "because",
    "as", "than", "then", "just", "also", "very", "too", "not", "no",
    "up", "down", "out", "off", "over", "under", "again", "further",
    "here", "there", "when", "where", "why", "how",
    "all", "each", "every", "both", "few", "more", "most", "other", "some", "such",
    "only", "own", "same", "what", "which", "who", "whom", "whose",
  ]),

  // ─── 业务常用词 (Business) ───
  let: ["让；允许", "v."],
  here: ["这里；在这里", "adv."],
  walk: ["带（某人）过一遍", "v."],
  through: ["从头到尾；通过"],
  week: ["周；星期", "n."],
  performance: ["表现；业绩；绩效", "n."],
  quick: ["快速的；简短的", "adj."],
  overview: ["概览；综述", "n."],
  key: ["关键的；核心的", "adj."],
  metrics: ["指标（metric的复数）", "n."],
  metric: ["指标", "n."],
  start: ["开始；启动", "v."],
  overall: ["整体的；全面的", "adj."],
  numbers: ["数据；数字（number的复数）", "n."],
  number: ["数字；数量", "n."],
  break: ["打破；拆分", "v."],
  break_down: ["细分；拆解", "v."],
  category: ["品类；类别", "n."],
  increased: ["增长了（increase的过去式）", "v."],
  increase: ["增长；增加", "v./n."],
  compared: ["比较（compare的过去式）", "v."],
  compare: ["比较；对比", "v."],
  conversion: ["转化；转换", "n."],
  rate: ["率；比率", "n."],
  dropped: ["下降了（drop的过去式）", "v."],
  drop: ["下降；掉落", "v./n."],
  slightly: ["轻微地；略微", "adv."],
  traffic: ["流量；交通", "n."],
  trending: ["呈趋势（trend的现在分词）", "v."],
  trend: ["趋势；走向", "n."],
  upward: ["向上的；上升的", "adj./adv."],
  since: ["自从；因为", "prep./conj."],
  last: ["上一次的；最后的", "adj."],
  campaign: ["活动；战役；营销活动", "n."],
  significant: ["显著的；重要的", "adj."],
  improvement: ["提升；改进", "n."],
  remained: ["保持（remain的过去式）", "v."],
  remain: ["保持；仍然", "v."],
  relatively: ["相对地", "adv."],
  flat: ["平的；持平的", "adj."],

  // CH.2
  growth: ["增长；成长", "n."],
  mainly: ["主要地", "adv."],
  driven: ["驱动（drive的过去分词）", "v."],
  drive: ["驱动；推动", "v."],
  flash: ["闪光的；快速的；限时", "adj."],
  sale: ["销售；促销", "n."],
  due: ["由于；到期的", "adj./adv."],
  competitor: ["竞争对手", "n."],
  pricing: ["定价；价格策略", "n."],
  believe: ["相信；认为", "v."],
  seasonal: ["季节性的", "adj."],
  effect: ["效果；影响", "n."],
  possible: ["可能的", "adj."],
  reason: ["原因；理由", "n."],
  delay: ["延迟；推迟", "n./v."],
  restocking: ["补货；重新进货", "n."],
  covers: ["覆盖；涵盖（cover的第三人称单数）", "v."],
  cover: ["覆盖；涵盖", "v."],
  happy: ["高兴的；乐意的", "adj."],
  questions: ["问题（question的复数）", "n."],

  // CH.3
  propose: ["建议；提议", "v."],
  shift: ["转移；转向；切换", "v./n."],
  budget: ["预算", "n."],
  product: ["产品；商品", "n."],
  suggestion: ["建议；提议", "n."],
  focus: ["聚焦；专注", "v./n."],
  market: ["市场", "n./v."],
  first: ["首先；第一", "adv./adj."],
  think: ["认为；想；思考", "v."],
  consider: ["考虑", "v."],
  running: ["运行；开展（run的现在分词）", "v."],
  bundle: ["捆绑；组合包", "n./v."],
  promotion: ["促销；推广；晋升", "n."],
  agree: ["同意；赞同", "v."],
  sense: ["道理；意义；感觉", "n."],
  given: ["考虑到（give的过去分词）", "prep."],
  current: ["当前的；目前的", "adj."],
  see: ["明白；看见", "v."],
  point: ["观点；点；要点", "n."],
  bit: ["一点；少量", "n."],
  concerned: ["担心的；关切的", "adj."],
  cost: ["成本；花费", "n./v."],
  fully: ["完全地；充分地", "adv."],
  convinced: ["确信的；信服的", "adj."],
  convince: ["说服；使确信", "v."],
  work: ["起作用；工作；有效", "v./n."],
  alternative: ["替代的；另选的", "adj./n."],
  approach: ["方法；途径；接近", "n./v."],
  instead: ["代替；反而", "adv."],

  // CH.4
  clarify: ["澄清；阐明", "v."],
  mean: ["意思是；意味着", "v."],
  underperforming: ["表现不佳的", "adj."],
  timeline: ["时间线；时间安排", "n."],
  support: ["支持；支撑", "v./n."],
  decision: ["决定；决策", "n."],
  assign: ["分配；指派", "v."],
  team: ["团队", "n."],
  follow: ["跟随；跟进", "v."],
  report: ["汇报；报告", "v./n."],
  back: ["回来；返回", "adv./v."],
  next: ["下一个的；接下来的", "adj."],
  ownership: ["所有权；主人翁意识", "n."],
  update: ["更新；汇报最新情况", "v./n."],
  everyone: ["每个人", "pron."],
  recap: ["回顾；概括", "v./n."],
  takeaways: [" takeaways 要点；收获（takeaway的复数）", "n."],
  meeting: ["会议；会面", "n."],

  // CH.5
  sorry: ["抱歉的；对不起的", "adj."],
  again: ["再次；又", "adv."],
  rephrase: ["换种说法；重新措辞", "v."],
  second: ["秒；片刻；第二", "n./adj."],
  check: ["核对；检查", "v./n."],
  exact: ["确切的；精确的", "adj."],
  double_check: ["复核；再次确认", "v."],
  get_back: ["回复；回来", "v."],
  meaning: ["意思；含义", "n."],
  context: ["语境；上下文；背景", "n."],

  // ─── 扩展商务词汇 ───
  revenue: ["收入；营收", "n."],
  profit: ["利润；盈利", "n."],
  margin: ["利润率；差额", "n."],
  loss: ["亏损；损失", "n."],
  target: ["目标；指标", "n./v."],
  achieve: ["达成；实现", "v."],
  exceeded: ["超出（exceed的过去式）", "v."],
  exceed: ["超过；超出", "v."],
  forecast: ["预测；预估", "n./v."],
  actual: ["实际的；真实的", "adj."],
  variance: ["差异；偏差", "n."],
  analysis: ["分析", "n."],
  analyze: ["分析", "v."],
  insight: ["洞察；见解", "n."],
  optimize: ["优化", "v."],
  optimization: ["优化", "n."],
  leverage: ["利用；杠杆", "v./n."],
  scale: ["规模化；扩大规模", "v./n."],
  strategy: ["策略；战略", "n."],
  execution: ["执行", "n."],
  initiative: ["倡议；举措", "n."],
  stakeholder: ["利益相关方", "n."],
  alignment: ["对齐；一致", "n."],
  deliverable: ["可交付成果", "n."],
  milestone: ["里程碑", "n."],
  deadline: ["截止时间；最后期限", "n."],
  prioritize: ["优先处理", "v."],
  priority: ["优先级；优先事项", "n."],
  roadmap: ["路线图", "n."],
  pipeline: ["管道；储备（如项目储备）", "n."],
  backlog: ["积压工作；待办事项", "n."],
  KPI: ["KPI（关键绩效指标）", "n."],
  benchmark: ["基准；标杆", "n./v."],
  dashboard: ["仪表盘；看板", "n."],

  // ─── 电商 / Shopee 相关 ───
  GMV: ["GMV（商品交易总额）", "n."],
  listing: ["列表；商品上架", "n."],
  // campaign 已在 CH.1 定义
  voucher: ["优惠券；代金券", "n."],
  discount: ["折扣", "n./v."],
  rebate: ["返利；回扣", "n."],
  commission: ["佣金", "n."],
  subsidy: ["补贴；津贴", "n."],
  logistics: ["物流", "n."],
  shipment: ["发货；装运", "n."],
  delivery: ["配送；交付", "n."],
  fulfillment: ["履约；订单履行", "n."],
  warehouse: ["仓库；仓储", "n."],
  inventory: ["库存", "n."],
  stock: ["库存；存货", "n./v."],
  SKU: ["SKU（库存单位）", "n."],
  return: ["退货；返回", "n./v."],
  refund: ["退款", "n./v."],
  dispute: ["争议；纠纷", "n./v."],
  cancellation: ["取消", "n."],
  checkout: ["结账；结算", "n."],
  payment: ["支付；付款", "n."],
  installment: ["分期付款", "n."],
  COD: ["COD（货到付款）", "n."],
  shipping: ["运费；运输", "n."],
  tracking: ["追踪；物流追踪", "n."],
  seller: ["卖家；商家", "n."],
  buyer: ["买家；购买者", "n."],
  merchant: ["商家；商户", "n."],
  affiliate: ["联盟；附属", "n./adj."],
  influencer: ["网红；意见领袖", "n."],
  livestream: ["直播", "n./v."],
  engagement: ["互动；参与度", "n."],
  ad: ["广告", "n."],
  ads: ["广告（ad的复数）", "n."],
  impression: ["曝光量", "n."],
  click: ["点击", "n./v."],
  clicks: ["点击量", "n."],
  spend: ["花费；支出", "n./v."],
  bid: ["出价；竞价", "n./v."],
  ROAS: ["ROAS（广告支出回报率）", "n."],

  // ─── 形容词/副词 · 常用 ───
  actionable: ["可执行的；可操作的", "adj."],
  aggressive: ["激进的；进取的", "adj."],
  conservative: ["保守的；稳健的", "adj."],
  consistent: ["一致的；持续的", "adj."],
  sustainable: ["可持续的", "adj."],
  scalable: ["可扩展的", "adj."],
  efficient: ["高效的", "adj."],
  effective: ["有效的", "adj."],
  feasible: ["可行的", "adj."],
  aligned: ["对齐的；一致的", "adj."],
  comprehensive: ["全面的；综合的", "adj."],
  preliminary: ["初步的", "adj."],
  tentative: ["暂定的", "adj."],
  definitive: ["最终的；确定的", "adj."],

  // ─── 动词扩展 ───
  implement: ["实施；执行", "v."],
  roll_out: ["推出；推广", "v."],
  launch: ["推出；上线；发布", "v./n."],
  monitor: ["监控；监测", "v./n."],
  evaluate: ["评估；评价", "v."],
  assess: ["评估；评定", "v."],
  validate: ["验证；确认", "v."],
  collaborate: ["协作；合作", "v."],
  coordinate: ["协调", "v."],
  delegate: ["委派；授权", "v."],
  escalate: ["升级；上报", "v."],
  troubleshoot: ["排查问题", "v."],
  resolve: ["解决", "v."],
  mitigate: ["缓解；减轻", "v."],
  allocate: ["分配；拨付", "v."],
  consolidate: ["合并；整合", "v."],
  streamline: ["精简；简化流程", "v."],

  // ─── 会议用语 ───
  agenda: ["议程", "n."],
  minutes: ["会议纪要", "n."],
  sync: ["同步会；同步", "n./v."],
  catch_up: [" 碰头会；跟进", "n./v."],
  kick_off: ["启动会；开始", "n./v."],
  QBR: ["QBR（季度业务回顾）", "n."],
  retrospective: ["复盘会；回顾", "n./adj."],
  brainstorm: ["头脑风暴", "n./v."],
  roundtable: ["圆桌讨论", "n."],
  poll: ["投票；调研", "n./v."],
  feedback: ["反馈", "n."],
  input: ["输入；意见", "n."],
  output: ["输出；成果", "n."],
  outcome: ["结果；成果", "n."],
  next_steps: ["下一步行动", "n."],
  action_item: ["待办事项", "n."],
  blocker: ["阻碍；障碍", "n."],
  dependency: ["依赖（事项）", "n."],
  risk: ["风险", "n./v."],
  assumption: ["假设；前提", "n."],

  // ─── 其他常见词 ───
  basically: ["基本上；说白了", "adv."],
  essentially: ["本质上", "adv."],
  eventually: ["最终；终于", "adv."],
  roughly: ["大概；粗略地", "adv."],
  approximately: ["大约", "adv."],
  absolutely: ["绝对地；完全地", "adv."],
  definitely: ["肯定地；当然", "adv."],
  typically: ["通常", "adv."],
  normally: ["正常情况下", "adv."],
  currently: ["目前", "adv."],
  previously: ["之前；此前", "adv."],
  originally: ["最初；原本", "adv."],
  gradually: ["逐渐地", "adv."],
  consistently: ["持续地；一贯地", "adv."],
  potentially: ["潜在地；可能", "adv."],
  presumably: ["大概；想必", "adv."],
  ultimately: ["最终；归根到底", "adv."],
  frankly: ["坦白说", "adv."],
  honestly: ["诚实地说", "adv."],
  hopefully: ["希望；但愿", "adv."],
};

/**
 * 查询单词释义
 * @param {string} word 原文单词（大小写均可）
 * @returns {string|null} 释义文本，查不到返回 null
 */
function lookupWord(word) {
  let w = word.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "").toLowerCase();
  if (!w) return null;
  if (DICT.__skip.has(w)) return null;

  // ── 尝试一个变形链，命中即返回 ──
  const forms = [];

  // 1. 原形
  forms.push(w);

  // 2. 词缀剥离
  //   don't / doesn't / didn't → do / does / did
  if (w.endsWith("n't")) forms.push(w.slice(0, -3));
  //   let's → let
  if (w.endsWith("'s")) forms.push(w.slice(0, -2));
  //   I'm → i (skip); I'll → will? 分别处理
  if (w.endsWith("'m")) forms.push(w.slice(0, -2));
  if (w.endsWith("'re")) forms.push(w.slice(0, -3));
  if (w.endsWith("'ve")) forms.push(w.slice(0, -3));
  if (w.endsWith("'ll")) forms.push(w.slice(0, -3));
  if (w.endsWith("'d")) forms.push(w.slice(0, -2));

  // 3. -ly → （调节副词）
  if (w.endsWith("ly")) {
    const stem = w.slice(0, -2);
    forms.push(stem);
    // -ily → -y (easily → easy)
    if (stem.endsWith("i")) forms.push(stem.slice(0, -1) + "y");
    // -ally → -al (typically → typical)
    if (stem.endsWith("al")) forms.push(stem);
  }

  // 4. -ed / -ied →
  if (w.endsWith("ed")) {
    forms.push(w.slice(0, -1));      // increased → increase
    forms.push(w.slice(0, -2));      // walked → walk
    if (w.endsWith("ied")) forms.push(w.slice(0, -3) + "y");  // studied → study
  }

  // 5. -ing
  if (w.endsWith("ing")) {
    forms.push(w.slice(0, -3));      // trending → trend
    forms.push(w.slice(0, -3) + "e"); // making → make
  }

  // 6. -s / -es / -ies
  if (w.endsWith("ies")) forms.push(w.slice(0, -3) + "y");  // categories → category
  if (w.endsWith("es")) forms.push(w.slice(0, -2));         // boxes → box
  if (w.endsWith("s") && !w.endsWith("ss")) forms.push(w.slice(0, -1)); // metrics → metric

  // 7. -tion / -sion → -t / -de
  const tionMatch = w.match(/^(.+)tion$/);
  if (tionMatch) forms.push(tionMatch[1] + "te"); // conversion → convert
  const sionMatch = w.match(/^(.+)sion$/);
  if (sionMatch) forms.push(sionMatch[1] + "de"); // explosion → explode

  // 8. -er / -or 名词化
  if (w.endsWith("er")) forms.push(w.slice(0, -2));
  if (w.endsWith("or")) forms.push(w.slice(0, -2));

  // 遍历所有变形，去重
  const seen = new Set();
  for (const f of forms) {
    if (seen.has(f)) continue;
    seen.add(f);
    if (f === w) continue; // 原形在上面已经查过了
    if (DICT[f] !== undefined) {
      return Array.isArray(DICT[f]) ? DICT[f].join(" ") : DICT[f];
    }
  }

  // 没有匹配到
  return null;
}
