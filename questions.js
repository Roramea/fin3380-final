/* FIN3380 Final · bilingual MCQ bank — Chapter 11
 * Source: Ch. 11 Properties of Stock Options (FIN 3380 W04, Fall), plus
 * Chapter 11 practice handout.
 * Format: en / zh question, o[] English options, oz[] Chinese options,
 * a = correct index (options are shuffled at runtime), why = Chinese explanation.
 */
window.CHAPTERS = [
  { id: "factors",  en: "Ch. 11 · Price Factors & Bounds", zh: "期权价格：影响因素与上下界" },
  { id: "parity",   en: "Ch. 11 · Put-Call Parity",       zh: "看跌看涨平价与合成" },
  { id: "exercise", en: "Ch. 11 · Early Exercise & Dividends", zh: "提前行权与股息" },
  { id: "basics",   en: "Ch. 12 · Option + Stock/Bond",    zh: "期权与股票/债券组合" },
  { id: "spreads",  en: "Ch. 12 · Spreads",                zh: "价差策略" },
  { id: "combos",   en: "Ch. 12 · Combinations",           zh: "组合策略" }
];

window.QUESTIONS = [
  /* ================= Ch.11 影响因素与上下界 ================= */
  {
    id: "factors-1", ch: "factors",
    en: "All else equal, how does an increase in the strike price affect the price of a European call?",
    zh: "其他条件不变，行权价上升会怎样影响欧式看涨期权价格？",
    o: ["It decreases", "It increases", "It is unaffected", "It increases only if the option is American"],
    oz: ["下降", "上升", "不受影响", "只有美式看涨才上升"],
    a: 0,
    why: "行权价越高，看涨期权到期时能低价买入股票的好处越小。欧式与美式看涨价格都随 K 上升而下降。",
    src: "Ch.11 Slide 9：Factors Affecting Option Prices 表格第 2 行"
  },
  {
    id: "factors-2", ch: "factors",
    en: "All else equal, how does an increase in the strike price affect the price of a European put?",
    zh: "其他条件不变，行权价上升会怎样影响欧式看跌期权价格？",
    o: ["It increases", "It decreases", "It stays the same", "It increases only for American puts"],
    oz: ["上升", "下降", "不变", "只有美式看跌才上升"],
    a: 0,
    why: "行权价越高，看跌期权按高价卖出股票的权利越值钱。欧式、美式看跌价格都随 K 上升而上升。",
    src: "Ch.11 Slide 9：Factors Affecting Option Prices 表格第 2 行"
  },
  {
    id: "factors-3", ch: "factors",
    en: "All else equal, an increase in the current stock price will:",
    zh: "其他条件不变，当前股价上升会使：",
    o: ["Raise a call and lower a put", "Raise both a call and a put", "Lower a call and raise a put", "Lower both a call and a put"],
    oz: ["看涨升、看跌降", "看涨看跌都升", "看涨降、看跌升", "看涨看跌都降"],
    a: 0,
    why: "股价上升让看涨更可能处于实值、看跌更可能处于虚值，所以 c、C 上升，p、P 下降。",
    src: "Ch.11 Slide 9：股价对期权价格的影响"
  },
  {
    id: "factors-4", ch: "factors",
    en: "All else equal, an increase in stock price volatility will:",
    zh: "其他条件不变，股价波动率上升会使：",
    o: ["Increase both call and put prices", "Increase calls but decrease puts", "Decrease both call and put prices", "Have no effect on European options"],
    oz: ["看涨和看跌都上升", "看涨升、看跌降", "看涨看跌都下降", "对欧式期权没有影响"],
    a: 0,
    why: "期权收益是单边截断的：波动越大，极端有利结果的概率越高，而最坏也只会不行权。因此看涨、看跌（欧式、美式）都随波动率上升。",
    src: "Ch.11 Slide 7 与 Slide 9：volatility 一行全为 +"
  },
  {
    id: "factors-5", ch: "factors",
    en: "All else equal, an increase in the risk-free interest rate generally:",
    zh: "其他条件不变，无风险利率上升通常会使：",
    o: ["Raise a call and lower a put", "Raise a put and lower a call", "Raise both", "Lower both"],
    oz: ["看涨升、看跌降", "看跌升、看涨降", "两者都升", "两者都降"],
    a: 0,
    why: "利率上升降低了行权价 K 的现值，看涨受益；看跌的行权收益折现后变便宜，价格下降。",
    src: "Ch.11 Slide 8 与 Slide 9：interest rate 一行 c +、p −"
  },
  {
    id: "factors-6", ch: "factors",
    en: "All else equal, an increase in dividends paid before expiration will:",
    zh: "其他条件不变，到期前股息增加会使：",
    o: ["Lower a call and raise a put", "Raise a call and lower a put", "Raise both", "Lower both"],
    oz: ["看涨降、看跌升", "看涨升、看跌降", "两者都升", "两者都降"],
    a: 0,
    why: "股息会让除息后股价下跌。看涨因此变便宜，看跌因此变贵。",
    src: "Ch.11 Slide 9 与 Slide 26：dividend 一行 c −、p +"
  },
  {
    id: "factors-7", ch: "factors",
    en: "For American options on a non-dividend-paying stock, increasing the time to expiration:",
    zh: "对无股息股票的美式期权，延长到期时间会：",
    o: ["Increase both the American call and the American put", "Increase the call but not the put", "Decrease both", "Have no effect"],
    oz: ["美式看涨与看跌都升值", "只有看涨升值", "两者都贬值", "没有影响"],
    a: 0,
    why: "美式期权可以提前行权，更长的期限包含原来那个到期日作为特例，选择更多，价值不会更低。",
    src: "Ch.11 Slide 6 与 Slide 9：time to expiration 对美式为 +"
  },
  {
    id: "factors-8", ch: "factors",
    en: "For European options, what is the effect of a longer time to expiration?",
    zh: "对欧式期权，延长到期时间的影响是？",
    o: ["Ambiguous in general", "Always increases the price", "Always decreases the price", "Always leaves the price unchanged"],
    oz: ["一般而言不确定", "一定升值", "一定贬值", "一定不变"],
    a: 0,
    why: "欧式期权不能提前行权。更长期限一方面给波动更多时间，另一方面也推迟了行权收益；若期间有大额股息，欧式看涨甚至可能因期限变长而贬值。",
    src: "Ch.11 Slide 6：Exception for European options 提到大额股息"
  },
  {
    id: "factors-9", ch: "factors",
    en: "Which is the correct upper bound for a European call on a non-dividend-paying stock?",
    zh: "无股息股票欧式看涨期权的正确上界是？",
    o: ["c ≤ S₀", "c ≤ K", "c ≤ S₀ − K", "c ≤ K·e^(−rT)"],
    oz: ["c ≤ S₀", "c ≤ K", "c ≤ S₀ − K", "c ≤ K·e^(−rT)"],
    a: 0,
    why: "看涨期权最多值一股股票：持有期权的收益永远不会超过直接持有股票。美式看涨同样有 C ≤ S₀。",
    src: "Ch.11 Slide 11：Upper Bounds for Call Options"
  },
  {
    id: "factors-10", ch: "factors",
    en: "Which is the correct upper bound for an American put?",
    zh: "美式看跌期权的正确上界是？",
    o: ["P ≤ K", "P ≤ K·e^(−rT)", "P ≤ S₀", "P ≤ K − S₀"],
    oz: ["P ≤ K", "P ≤ K·e^(−rT)", "P ≤ S₀", "P ≤ K − S₀"],
    a: 0,
    why: "美式看跌可以立刻行权拿到 K，所以价值不可能超过 K。欧式看跌的上界才是 K·e^(−rT)。",
    src: "Ch.11 Slide 14–16：Upper Bounds for Put Options"
  },
  {
    id: "factors-11", ch: "factors",
    en: "What is the lower bound for a European call on a non-dividend-paying stock?",
    zh: "无股息股票欧式看涨期权的下界是？",
    o: ["max(S₀ − K·e^(−rT), 0)", "max(S₀ − K, 0)", "max(K·e^(−rT) − S₀, 0)", "max(K − S₀, 0)"],
    oz: ["max(S₀ − K·e^(−rT), 0)", "max(S₀ − K, 0)", "max(K·e^(−rT) − S₀, 0)", "max(K − S₀, 0)"],
    a: 0,
    why: "把 K·e^(−rT) 的现金与看涨组成组合，到期至少得到 max(S_T, K)，所以今天 c ≥ S₀ − K·e^(−rT)。",
    src: "Ch.11 Slide 17：Lower Bounds for European Options"
  },
  {
    id: "factors-12", ch: "factors",
    en: "What is the lower bound for a European put on a non-dividend-paying stock?",
    zh: "无股息股票欧式看跌期权的下界是？",
    o: ["max(K·e^(−rT) − S₀, 0)", "max(K − S₀, 0)", "max(S₀ − K·e^(−rT), 0)", "max(S₀ − K, 0)"],
    oz: ["max(K·e^(−rT) − S₀, 0)", "max(K − S₀, 0)", "max(S₀ − K·e^(−rT), 0)", "max(S₀ − K, 0)"],
    a: 0,
    why: "欧式看跌的下界用行权价现值：p ≥ K·e^(−rT) − S₀，且价格不能为负。",
    src: "Ch.11 Slide 17：Lower Bounds for European Options"
  },
  {
    id: "factors-13", ch: "factors", calc: true,
    en: "A non-dividend stock trades at $20. A 1-year European call has K = $18 and r = 5% (continuous). Which call price violates the lower bound?",
    zh: "无股息股票现价 $20，一年期欧式看涨 K = $18，连续复利 r = 5%。哪个看涨价格违反下界？",
    o: ["$2.50", "$2.90", "$3.00", "$3.40"],
    oz: ["$2.50", "$2.90", "$3.00", "$3.40"],
    a: 0,
    why: "下界 = 20 − 18·e^(−0.05) = 20 − 17.122 = $2.878。价格 $2.50 低于下界，存在套利：买看涨、卖空股票、把 17.122 投资到无风险资产。",
    src: "Ch.11 Slide 17–20：Lower bounds and arbitrage"
  },
  {
    id: "factors-14", ch: "factors", calc: true,
    en: "A stock trades at $30. A 6-month European put has K = $35 and r = 4% (continuous). Which put price violates the lower bound?",
    zh: "股票现价 $30，半年期欧式看跌 K = $35，连续复利 r = 4%。哪个看跌价格违反下界？",
    o: ["$3.90", "$4.31", "$4.50", "$5.00"],
    oz: ["$3.90", "$4.31", "$4.50", "$5.00"],
    a: 0,
    why: "K·e^(−rT) = 35·e^(−0.02) = 34.307，下界 = 34.307 − 30 = $4.307。$3.90 低于下界。",
    src: "Ch.11 Slide 17：Lower bound for a European put"
  },
  {
    id: "factors-15", ch: "factors",
    en: "What is the lower bound for an American call on a non-dividend-paying stock?",
    zh: "无股息股票美式看涨期权的下界是？",
    o: ["S₀ − K", "S₀ − K·e^(−rT)", "K − S₀", "0 only"],
    oz: ["S₀ − K", "S₀ − K·e^(−rT)", "K − S₀", "只有 0"],
    a: 0,
    why: "美式看涨可立即行权，立刻得到 S₀ − K，所以 C ≥ S₀ − K。欧式下界才折现 K。",
    src: "Ch.11 Slide 28：Upper and Lower Bounds for Calls"
  },
  {
    id: "factors-16", ch: "factors",
    en: "Why can a European call never be worth more than the stock itself?",
    zh: "为什么欧式看涨的价格不可能高于股票本身？",
    o: ["Its payoff is at most S_T, so owning the call can never beat owning the share", "Because the strike price is always below the stock price", "Because interest rates are positive", "Because the option can be exercised early"],
    oz: ["到期收益最多是 S_T，持有看涨不可能比持有股票更好", "因为行权价总低于股价", "因为利率为正", "因为可以提前行权"],
    a: 0,
    why: "看涨到期收益 max(S_T − K, 0) ≤ S_T。若 c > S₀，卖看涨买股票可锁定无风险利润，因此 c ≤ S₀。",
    src: "Ch.11 Slide 11–12：Upper bound for a European call"
  },

  /* ================= Ch.11 平价公式与合成 ================= */
  {
    id: "parity-1", ch: "parity",
    en: "Which equation is put-call parity for European options on a non-dividend-paying stock?",
    zh: "无股息股票欧式期权的看跌看涨平价公式是？",
    o: ["c + K·e^(−rT) = p + S₀", "c + S₀ = p + K·e^(−rT)", "c − p = K·e^(−rT) − S₀", "c + p = S₀ + K·e^(−rT)"],
    oz: ["c + K·e^(−rT) = p + S₀", "c + S₀ = p + K·e^(−rT)", "c − p = K·e^(−rT) − S₀", "c + p = S₀ + K·e^(−rT)"],
    a: 0,
    why: "组合 A：看涨 + 现金 K·e^(−rT)；组合 B：看跌 + 股票。两者到期价值都是 max(S_T, K)，所以今天必须同价。",
    src: "Ch.11 Slide 21–22：Put-Call Parity"
  },
  {
    id: "parity-2", ch: "parity", calc: true,
    en: "S₀ = $50, K = $50, r = 5% (continuous), T = 1 year, and the European call costs $4. What is the European put price?",
    zh: "S₀ = $50，K = $50，连续复利 r = 5%，T = 1 年，欧式看涨价格 $4。欧式看跌价格是多少？",
    o: ["$1.56", "$4.00", "$2.44", "$6.56"],
    oz: ["$1.56", "$4.00", "$2.44", "$6.56"],
    a: 0,
    why: "p = c + K·e^(−rT) − S₀ = 4 + 50·e^(−0.05) − 50 = 4 + 47.561 − 50 = $1.561。",
    src: "Ch.11 Slide 22：Put-call parity rearrangement"
  },
  {
    id: "parity-3", ch: "parity", calc: true,
    en: "A non-dividend stock is at $42. A 6-month European put with K = $40 costs $3, and r = 5% (continuous). What is the European call price?",
    zh: "无股息股票现价 $42，半年期欧式看跌 K = $40、价格 $3，连续复利 r = 5%。欧式看涨价格是多少？",
    o: ["$5.99", "$3.00", "$1.99", "$8.01"],
    oz: ["$5.99", "$3.00", "$1.99", "$8.01"],
    a: 0,
    why: "c = p + S₀ − K·e^(−rT) = 3 + 42 − 40·e^(−0.025) = 45 − 39.012 = $5.988 ≈ $5.99。",
    src: "Chapter 11 practice handout, Question 2(a)"
  },
  {
    id: "parity-4", ch: "parity", calc: true,
    en: "S₀ = $19, K = $20, r = 4% (continuous), T = 3 months, and the European call costs $1. What is the European put price?",
    zh: "S₀ = $19，K = $20，连续复利 r = 4%，T = 3 个月，欧式看涨价格 $1。欧式看跌价格是多少？",
    o: ["$1.80", "$1.00", "$2.00", "$0.80"],
    oz: ["$1.80", "$1.00", "$2.00", "$0.80"],
    a: 0,
    why: "p = c + K·e^(−rT) − S₀ = 1 + 20·e^(−0.01) − 19 = 1 + 19.801 − 19 = $1.801 ≈ $1.80。",
    src: "Chapter 11 practice handout, Question 1(a)"
  },
  {
    id: "parity-5", ch: "parity", calc: true,
    en: "Using the data in Question 1 (S₀ = 19, K = 20, c = 1, p ≈ 1.80), Portfolio A is stock + put and Portfolio B is call + a zero-coupon bond paying $20. At expiration with S_T = $25 and with S_T = $15:",
    zh: "用第 1 题数据（S₀ = 19，K = 20，c = 1，p ≈ 1.80），组合 A 为股票 + 看跌，组合 B 为看涨 + 到期付 $20 的零息债。到期股价 $25 与 $15 时：",
    o: ["Both portfolios are worth $25 at S_T = 25 and $20 at S_T = 15", "A is worth more than B in both cases", "B is worth more than A in both cases", "A and B differ when S_T = 15"],
    oz: ["S_T = 25 时两者都值 $25；S_T = 15 时两者都值 $20", "两种情况下 A 都更值钱", "两种情况下 B 都更值钱", "S_T = 15 时 A、B 不相等"],
    a: 0,
    why: "A：25 时股票 25、看跌作废 → 25；15 时股票 15、看跌 5 → 20。B：25 时看涨 5 + 债券 20 = 25；15 时看涨作废 + 债券 20 = 20。两者完全相同。",
    src: "Chapter 11 practice handout, Question 1(b)"
  },
  {
    id: "parity-6", ch: "parity",
    en: "Which portfolio synthesizes a share of stock?",
    zh: "哪个组合可以合成一股股票？",
    o: ["Long call + short put + invest K·e^(−rT)", "Long call + long put", "Short call + short put", "Long call + short stock"],
    oz: ["多头看涨 + 空头看跌 + 投资 K·e^(−rT)", "多头看涨 + 多头看跌", "空头看涨 + 空头看跌", "多头看涨 + 空头股票"],
    a: 0,
    why: "由 c − p + K·e^(−rT) = S₀：买看涨、卖看跌、把 K·e^(−rT) 投资出去，到期价值恒为 S_T。",
    src: "Ch.11 Slide 23–24：Synthetic positions from parity"
  },
  {
    id: "parity-7", ch: "parity",
    en: "A purchased call plus a written put on the same stock and strike creates:",
    zh: "同一股票、同一行权价上买入看涨并卖出看跌，合成的是：",
    o: ["A long forward contract", "A short forward contract", "A risk-free bond", "A covered call"],
    oz: ["多头远期合约", "空头远期合约", "无风险债券", "备兑看涨"],
    a: 0,
    why: "到期收益：看涨给 max(S_T−K,0)，空看跌给 −max(K−S_T,0)，两者合计恒为 S_T − K，正是多头远期的收益。",
    src: "Ch.11 Slide 24 第 1 题：forward = purchased call + written put"
  },
  {
    id: "parity-8", ch: "parity",
    en: "If a call and a put have the same strike and maturity, the forward price implied by parity is:",
    zh: "若看涨与看跌的行权价、到期日相同，由平价关系推出的远期价格是：",
    o: ["F = K + (c − p)·e^(rT)", "F = K − (c − p)·e^(rT)", "F = K + c + p", "F = S₀ − K"],
    oz: ["F = K + (c − p)·e^(rT)", "F = K − (c − p)·e^(rT)", "F = K + c + p", "F = S₀ − K"],
    a: 0,
    why: "由 c − p = S₀ − K·e^(−rT)，两边乘 e^(rT)：F = S₀·e^(rT) = K + (c − p)·e^(rT)。",
    src: "Ch.11 Slide 24：synthetic forward price"
  },
  {
    id: "parity-9", ch: "parity", calc: true,
    en: "A synthetic forward with forward price $50 is created by buying a call and selling a put with no net premium. The call costs $4.06. What are the put premium P and strike K?",
    zh: "用买看涨、卖看跌合成一个远期价格 $50、零净成本的远期。看涨价格 $4.06。看跌价格 P 与行权价 K 是多少？",
    o: ["P = $4.06, K = $50", "P = $4.06, K = $54.06", "P = $0, K = $50", "P = $4.06, K = $45.94"],
    oz: ["P = $4.06，K = $50", "P = $4.06，K = $54.06", "P = $0，K = $50", "P = $4.06，K = $45.94"],
    a: 0,
    why: "零成本合成远期意味着 c = p，所以 P = $4.06。此时 c − p = 0，F = K = $50。",
    src: "Ch.11 Slide 24 第 2 题"
  },
  {
    id: "parity-10", ch: "parity", calc: true,
    en: "S = $90, r = 6% (continuous), T = 6 months. An 80-strike call costs $15 and a 100-strike put costs $12. Find c(100) − p(80).",
    zh: "S = $90，连续复利 r = 6%，T = 6 个月。行权价 80 的看涨 $15，行权价 100 的看跌 $12。求 c(100) − p(80)。",
    o: ["$2.32", "$3.00", "$0.68", "$4.93"],
    oz: ["$2.32", "$3.00", "$0.68", "$4.93"],
    a: 0,
    why: "c(100) = 12 + 90 − 100·e^(−0.03) = 4.955；p(80) = 15 + 80·e^(−0.03) − 90 = 2.636；差额 = 2.320。",
    src: "Ch.11 Slide 24 第 3 题"
  },
  {
    id: "parity-11", ch: "parity", calc: true,
    en: "At strike K, c − p = $19.608. At strike 1.05K, p − c = $29.412. The effective interest rate to expiration is 2%. Find K and S₀.",
    zh: "行权价 K 处 c − p = $19.608；行权价 1.05K 处 p − c = $29.412。到期前有效利率为 2%。求 K 与 S₀。",
    o: ["K = $1,000 and S₀ = $1,000", "K = $1,000 and S₀ = $980", "K = $1,050 and S₀ = $1,000", "K = $1,000 and S₀ = $1,020"],
    oz: ["K = $1,000，S₀ = $1,000", "K = $1,000，S₀ = $980", "K = $1,050，S₀ = $1,000", "K = $1,000，S₀ = $1,020"],
    a: 0,
    why: "S₀ − K/1.02 = 19.608；S₀ − 1.05K/1.02 = −29.412。相减：(1.05K − K)/1.02 = 49.020 → K = 1,000；代回 S₀ = 19.608 + 1,000/1.02 = 1,000。",
    src: "Ch.11 Slide 24 第 4 题"
  },
  {
    id: "parity-12", ch: "parity",
    en: "If c + K·e^(−rT) > p + S₀, which arbitrage trade locks in a profit today?",
    zh: "若 c + K·e^(−rT) > p + S₀，今天应怎样套利？",
    o: ["Short the call, buy the put and the stock, and borrow K·e^(−rT)", "Buy the call, short the put and the stock, and invest K·e^(−rT)", "Buy both the call and the put", "Short both the call and the put"],
    oz: ["卖看涨、买看跌和股票、借入 K·e^(−rT)", "买看涨、卖看跌和股票、贷出 K·e^(−rT)", "同时买看涨和看跌", "同时卖看涨和看跌"],
    a: 0,
    why: "左边相对高估。卖出看涨收 c，买入看跌与股票支出 p + S₀，再借入 K·e^(−rT)，今天净流入 c − p − S₀ + K·e^(−rT) > 0，到期两腿抵消。",
    src: "Ch.11 Slide 23：Example: Arbitrage Opportunity"
  },
  {
    id: "parity-13", ch: "parity",
    en: "If c + K·e^(−rT) < p + S₀, the correct arbitrage is:",
    zh: "若 c + K·e^(−rT) < p + S₀，正确套利是：",
    o: ["Buy the call, short the put and the stock, and invest K·e^(−rT)", "Short the call, buy the put and the stock, and borrow K·e^(−rT)", "Buy the call and the put", "Short the stock only"],
    oz: ["买看涨、卖看跌和股票、贷出 K·e^(−rT)", "卖看涨、买看跌和股票、借入 K·e^(−rT)", "买看涨和看跌", "只卖空股票"],
    a: 0,
    why: "右边相对高估。买看涨花 c，卖看跌和股票收 p + S₀，把 K·e^(−rT) 贷出；今天净流入 p + S₀ − c − K·e^(−rT) > 0。",
    src: "Ch.11 Slide 23：Arbitrage when parity is violated"
  },
  {
    id: "parity-14", ch: "parity",
    en: "Which combination creates a risk-free zero-coupon bond?",
    zh: "哪个组合合成无风险零息债？",
    o: ["Long stock + long put + short call", "Long stock + short put + long call", "Long call + long put", "Short stock + short put"],
    oz: ["多股票 + 多看跌 + 空看涨", "多股票 + 空看跌 + 多看涨", "多看涨 + 多看跌", "空股票 + 空看跌"],
    a: 0,
    why: "股票 + 看跌 = 看涨 + 债券（保护性看跌等价于看涨加债券），移项得债券 = 股票 + 看跌 − 看涨。到期价值恒为 K。",
    src: "Ch.11 Slide 22：parity as portfolio equivalence"
  },
  {
    id: "parity-15", ch: "parity",
    en: "Put-call parity in the form c + K·e^(−rT) = p + S₀ holds:",
    zh: "c + K·e^(−rT) = p + S₀ 这一平价关系适用于：",
    o: ["European options only", "American options only", "Both European and American options", "Only options on dividend-paying stocks"],
    oz: ["仅欧式期权", "仅美式期权", "欧式与美式都适用", "仅分红股票的期权"],
    a: 0,
    why: "平价依赖到期日现金流完全匹配，欧式期权不能提前行权才能保证。美式期权只有不等式关系。",
    src: "Ch.11 Slide 21–22：stated for European options"
  },
  {
    id: "parity-16", ch: "parity",
    en: "With a known dividend before expiration, the parity relation for European options becomes:",
    zh: "到期前有确定股息时，欧式期权的平价关系变为：",
    o: ["c + K·e^(−rT) = p + S₀ − PV(D)", "c + K = p + S₀", "c + K·e^(−rT) = p + S₀ + PV(D)", "c − p = S₀ + PV(D)"],
    oz: ["c + K·e^(−rT) = p + S₀ − PV(D)", "c + K = p + S₀", "c + K·e^(−rT) = p + S₀ + PV(D)", "c − p = S₀ + PV(D)"],
    a: 0,
    why: "股票组合要扣掉股息现值：把 S₀ 换成 S₀ − PV(D)，其余不变。",
    src: "Ch.11 Slide 26：Effect of Dividends"
  },
  {
    id: "parity-17", ch: "parity", calc: true,
    en: "S₀ = $100, K = $105, r = 4% (continuous), T = 1 year, and the European call costs $2. What is the European put price?",
    zh: "S₀ = $100，K = $105，连续复利 r = 4%，T = 1 年，欧式看涨 $2。欧式看跌价格是多少？",
    o: ["$2.88", "$7.00", "$2.00", "$4.88"],
    oz: ["$2.88", "$7.00", "$2.00", "$4.88"],
    a: 0,
    why: "p = 2 + 105·e^(−0.04) − 100 = 2 + 100.884 − 100 = $2.884。",
    src: "Ch.11 Slide 22：parity calculation"
  },
  {
    id: "parity-18", ch: "parity",
    en: "The difference c − p for European options equals:",
    zh: "欧式期权的 c − p 等于：",
    o: ["S₀ − K·e^(−rT)", "S₀ − K", "K·e^(−rT) − S₀", "S₀ + K·e^(−rT)"],
    oz: ["S₀ − K·e^(−rT)", "S₀ − K", "K·e^(−rT) − S₀", "S₀ + K·e^(−rT)"],
    a: 0,
    why: "由平价直接移项：c − p = S₀ − K·e^(−rT)，也就是远期价格减去行权价现值。",
    src: "Ch.11 Slide 22：rearranged parity"
  },

  /* ================= Ch.11 提前行权与股息 ================= */
  {
    id: "exercise-1", ch: "exercise",
    en: "For an American call on a non-dividend-paying stock, early exercise is:",
    zh: "对无股息股票的美式看涨，提前行权：",
    o: ["Never optimal", "Always optimal when deep in the money", "Optimal only at expiration", "Optimal when volatility is high"],
    oz: ["永远不是最优", "深度实值时总是最优", "只在到期时最优", "波动率高时最优"],
    a: 0,
    why: "提前行权要付出 K、放弃时间价值与保险；继续持有至少不差，所以无股息美式看涨不应提前行权。",
    src: "Ch.11 Slide 26–27：Early Exercise of American Calls"
  },
  {
    id: "exercise-2", ch: "exercise",
    en: "Why is early exercise of an American call on a non-dividend stock suboptimal?",
    zh: "为什么无股息股票的美式看涨提前行权不是最优？",
    o: ["You lose interest on K and the insurance against S_T < K", "The strike price rises over time", "The option loses all time value at expiration", "Dividends are paid to option holders"],
    oz: ["你会损失 K 的利息，以及股价跌破 K 的保险", "行权价会随时间上升", "到期时期权会失去全部时间价值", "期权持有人会收到股息"],
    a: 0,
    why: "持到期再行权可以多赚 K 的利息，还保留股价低于 K 时不行权的保险；提前行权把这两样都扔掉。",
    src: "Ch.11 Slide 27"
  },
  {
    id: "exercise-3", ch: "exercise",
    en: "If you hold an in-the-money American call but do not plan to hold the stock until expiration, the better move is usually to:",
    zh: "如果你持有实值美式看涨，但不打算把股票持有到期，通常更好的做法是：",
    o: ["Sell the option rather than exercise it", "Exercise immediately", "Exercise only if the stock pays no dividend", "Wait until the last trading minute and exercise"],
    oz: ["卖出期权，而不是行权", "立刻行权", "只有不分红时才行权", "等到最后一刻行权"],
    a: 0,
    why: "期权仍有时间价值，直接卖出能收回时间价值；行权会把它销毁。无股息时尤其如此。",
    src: "Ch.11 Slide 27：early exercise destroys time value"
  },
  {
    id: "exercise-4", ch: "exercise",
    en: "Early exercise of an American put on a non-dividend stock:",
    zh: "无股息股票的美式看跌提前行权：",
    o: ["Can be optimal, especially when deep in the money", "Is never optimal", "Is always optimal immediately", "Is impossible"],
    oz: ["可能最优，尤其在深度实值时", "永远不是最优", "总是应该立刻行权", "不可能发生"],
    a: 0,
    why: "深度实值时，提前行权拿到 K 可以赚利息，而此时剩余保险与时间价值很小，可能抵不过利息收益。",
    src: "Ch.11 Slide 29–31：Bounds for Puts / early exercise"
  },
  {
    id: "exercise-5", ch: "exercise",
    en: "A large dividend before expiration can make early exercise of an American call optimal because:",
    zh: "到期前的大额股息可能让美式看涨提前行权变最优，因为：",
    o: ["Exercising just before the ex-dividend date captures the dividend", "The strike price falls on the ex-dividend date", "Dividends increase the call's time value", "The risk-free rate falls after the dividend"],
    oz: ["在除息日前行权可以拿到股息", "除息日行权价会下降", "股息会提高看涨的时间价值", "除息后无风险利率会下降"],
    a: 0,
    why: "只有股票持有人才拿得到股息。若股息足够大，提前行权放弃的时间价值可能小于拿到股息的收益。",
    src: "Ch.11 Slide 30：Effect of Dividends on early exercise"
  },
  {
    id: "exercise-6", ch: "exercise",
    en: "With a dividend D paid before expiration, the lower bound for a European call becomes:",
    zh: "若到期前支付股息 D，欧式看涨的下界变为：",
    o: ["max(S₀ − PV(D) − K·e^(−rT), 0)", "max(S₀ − K, 0)", "max(S₀ + PV(D) − K·e^(−rT), 0)", "max(K·e^(−rT) − S₀ + PV(D), 0)"],
    oz: ["max(S₀ − PV(D) − K·e^(−rT), 0)", "max(S₀ − K, 0)", "max(S₀ + PV(D) − K·e^(−rT), 0)", "max(K·e^(−rT) − S₀ + PV(D), 0)"],
    a: 0,
    why: "股息会让股价除息下跌，股票部分的价值要扣掉 PV(D)，下界相应降低。",
    src: "Ch.11 Slide 26：Effect of Dividends"
  },
  {
    id: "exercise-7", ch: "exercise",
    en: "Exercising an American option early always:",
    zh: "提前行使美式期权总是会：",
    o: ["Destroy the remaining time value", "Increase the option's time value", "Remove the strike price obligation", "Guarantee a higher profit than selling the option"],
    oz: ["销毁剩余时间价值", "提高期权时间价值", "免除行权价义务", "保证比卖出期权赚得更多"],
    a: 0,
    why: "行权后期权消失，剩余的时间价值归零；而市场卖出可以把时间价值变现。",
    src: "Ch.11 Slide 27"
  },
  {
    id: "exercise-8", ch: "exercise",
    en: "An American put is deep in the money. Which force can justify exercising now?",
    zh: "美式看跌深度实值时，哪个因素可能支持现在就行权？",
    o: ["Earning interest on the strike K received today", "Avoiding the loss of time value", "Capturing a dividend paid to put holders", "The put's delta turning positive"],
    oz: ["今天拿到 K 并赚取利息", "避免时间价值损失", "拿到支付给看跌持有人的股息", "看跌的 delta 变正"],
    a: 0,
    why: "立即行权得到 K，可投资赚息；代价是放弃剩余保险和时间价值。深度实值时后者很小，利息可能占上风。",
    src: "Ch.11 Slide 29–31"
  },
  {
    id: "exercise-9", ch: "exercise",
    en: "The lower bound C ≥ S₀ − K applies to:",
    zh: "C ≥ S₀ − K 这个下界适用于：",
    o: ["American calls on non-dividend stocks", "European calls on non-dividend stocks", "European puts", "American puts only"],
    oz: ["无股息股票的美式看涨", "无股息股票的欧式看涨", "欧式看跌", "仅美式看跌"],
    a: 0,
    why: "美式看涨可立即行权得到 S₀ − K，所以这是它的下界；欧式看涨要用 K·e^(−rT)。",
    src: "Ch.11 Slide 28：Upper and Lower Bounds for Calls"
  },
  {
    id: "exercise-10", ch: "exercise",
    en: "Which statement about dividends and European calls is correct?",
    zh: "关于股息与欧式看涨，哪句正确？",
    o: ["A large dividend can make a longer-dated European call worth less than a shorter-dated one", "Dividends never affect European call values", "Dividends raise European call values", "European calls can be exercised early to capture the dividend"],
    oz: ["大额股息可能让期限更长的欧式看涨反而更便宜", "股息从不影响欧式看涨", "股息会提高欧式看涨价值", "欧式看涨可以提前行权拿股息"],
    a: 0,
    why: "欧式不能提前行权，股息只会压低到期股价。若中间有大额股息，更长期限反而可能更不值钱，这正是课件提到的例外。",
    src: "Ch.11 Slide 6：Exception for European options"
  }
];
