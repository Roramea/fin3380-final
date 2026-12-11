/* FIN3380 Final · bilingual MCQ bank — Chapter 12
 * Source: Ch. 12 Trading Strategies Involving Options (FIN 3380 W04, Fall).
 * Appended to window.QUESTIONS created by questions.js.
 */
window.QUESTIONS = window.QUESTIONS.concat([
  /* ================= Ch.12 期权与股票/债券 ================= */
  {
    id: "basics-1", ch: "basics",
    en: "A principal-protected note is constructed as:",
    zh: "本金保护票据（PPN）的构成是：",
    o: ["A zero-coupon bond plus a call option", "A zero-coupon bond plus a put option", "A stock plus a short call", "Two calls with different strikes"],
    oz: ["零息债券 + 看涨期权", "零息债券 + 看跌期权", "股票 + 空头看涨", "两个不同行权价的看涨"],
    a: 0,
    why: "零息债保证到期拿回本金，看涨期权提供股市上涨的参与收益。二者组合即本金保护票据。",
    src: "Ch.12 Slide 3：Principal Protected Note: Bond + Call/Put Option"
  },
  {
    id: "basics-2", ch: "basics", calc: true,
    en: "A 3-year principal-protected note has K = $1,000 and r = 6% (continuous). The zero-coupon bond costs about $835.27. How much is left to buy the call?",
    zh: "三年期本金保护票据，K = $1,000，连续复利 r = 6%。零息债成本约 $835.27，剩下多少钱买看涨？",
    o: ["$164.73", "$835.27", "$1,000.00", "$197.22"],
    oz: ["$164.73", "$835.27", "$1,000.00", "$197.22"],
    a: 0,
    why: "1,000 − 835.27 = $164.73，这就是可用于买看涨的预算。",
    src: "Ch.12 Slide 3"
  },
  {
    id: "basics-3", ch: "basics",
    en: "At maturity, a principal-protected note with face value K pays:",
    zh: "到期时，面值 K 的本金保护票据支付：",
    o: ["max(S_T, K)", "min(S_T, K)", "S_T − K", "K − S_T"],
    oz: ["max(S_T, K)", "min(S_T, K)", "S_T − K", "K − S_T"],
    a: 0,
    why: "债券给 K，看涨给 max(S_T − K, 0)，合计 K + max(S_T − K, 0) = max(S_T, K)。",
    src: "Ch.12 Slide 3–4"
  },
  {
    id: "basics-4", ch: "basics",
    en: "A covered call consists of:",
    zh: "备兑看涨（covered call）由什么构成？",
    o: ["Long stock + short call", "Long stock + long put", "Short stock + short call", "Long call + short put"],
    oz: ["多头股票 + 空头看涨", "多头股票 + 多头看跌", "空头股票 + 空头看涨", "多头看涨 + 空头看跌"],
    a: 0,
    why: "持有股票并卖出看涨，用期权费增强收益，同时把上行卖给对手方。",
    src: "Ch.12 Slide 6：Covered Call: short call + long stock"
  },
  {
    id: "basics-5", ch: "basics", calc: true,
    en: "You buy stock at $50 and sell a 55-strike call for $3. What is the maximum profit per share?",
    zh: "你以 $50 买入股票，卖出 K = $55 的看涨，权利金 $3。每股最大利润是多少？",
    o: ["$8", "$5", "$3", "Unlimited"],
    oz: ["$8", "$5", "$3", "无上限"],
    a: 0,
    why: "股价涨到 55 以上时期权被行权，股票按 55 卖出：利润 = (55 − 50) + 3 = $8。",
    src: "Ch.12 Slide 6：covered call profit"
  },
  {
    id: "basics-6", ch: "basics",
    en: "A covered call has a payoff pattern most similar to:",
    zh: "备兑看涨的收益形态最接近：",
    o: ["A short put", "A long put", "A long call", "A straddle"],
    oz: ["空头看跌", "多头看跌", "多头看涨", "跨式组合"],
    a: 0,
    why: "股票 + 空看涨 = 空看跌（由平价移项可得），都是收权利金、下方承担股票下跌风险、上方收益封顶。",
    src: "Ch.12 Slide 6：Similar to short put, why?"
  },
  {
    id: "basics-7", ch: "basics",
    en: "A protective put consists of:",
    zh: "保护性看跌（protective put）由什么构成？",
    o: ["Long stock + long put", "Long stock + short call", "Short stock + long call", "Long put + short put"],
    oz: ["多头股票 + 多头看跌", "多头股票 + 空头看涨", "空头股票 + 多头看涨", "多头看跌 + 空头看跌"],
    a: 0,
    why: "持有股票，同时买看跌当保险，给组合设下限。",
    src: "Ch.12 Slide 7：Protective Put: long put + long stock"
  },
  {
    id: "basics-8", ch: "basics",
    en: "At expiration, the payoff of stock plus a protective put with strike K is:",
    zh: "到期时，股票 + 行权价 K 的保护性看跌，合计收益是：",
    o: ["max(S_T, K)", "min(S_T, K)", "max(S_T − K, 0)", "S_T + K"],
    oz: ["max(S_T, K)", "min(S_T, K)", "max(S_T − K, 0)", "S_T + K"],
    a: 0,
    why: "股价低于 K 时看跌补到 K；高于 K 时看跌作废，保留股票上涨。合计 max(S_T, K)。",
    src: "Ch.12 Slide 7"
  },
  {
    id: "basics-9", ch: "basics",
    en: "A protective put has a payoff pattern most similar to:",
    zh: "保护性看跌的收益形态最接近：",
    o: ["A long call", "A short call", "A short put", "A covered call"],
    oz: ["多头看涨", "空头看涨", "空头看跌", "备兑看涨"],
    a: 0,
    why: "股票 + 看跌 = 看涨 + 债券，形态就是多头看涨：下方有底、上方无限。",
    src: "Ch.12 Slide 7：Similar to long call, why?"
  },
  {
    id: "basics-10", ch: "basics", calc: true,
    en: "You buy stock at $50 and a 45-strike put for $2. If S_T = $40, what is your profit per share?",
    zh: "你以 $50 买入股票，并花 $2 买入 K = $45 的看跌。若到期股价 $40，每股利润是多少？",
    o: ["−$7", "−$5", "−$2", "+$3"],
    oz: ["−$7", "−$5", "−$2", "+$3"],
    a: 0,
    why: "股票亏 10，看跌赚 5，权利金 2：−10 + 5 − 2 = −$7。看跌把损失从 −10 限制到 −7。",
    src: "Ch.12 Slide 7：protective put payoff"
  },
  {
    id: "basics-11", ch: "basics", calc: true,
    en: "You buy stock at $50 and sell a 55-strike call for $3. If S_T = $45, what is your profit per share?",
    zh: "你以 $50 买入股票，卖出 K = $55 的看涨收 $3。若到期股价 $45，每股利润是多少？",
    o: ["−$2", "−$5", "+$3", "−$8"],
    oz: ["−$2", "−$5", "+$3", "−$8"],
    a: 0,
    why: "股票亏 5，看涨不会被行权、权利金留下：−5 + 3 = −$2。",
    src: "Ch.12 Slide 6：covered call payoff"
  },
  {
    id: "basics-12", ch: "basics",
    en: "The main risk of a principal-protected note is:",
    zh: "本金保护票据的主要风险是：",
    o: ["The issuer may be unable to repay the principal", "The stock price may fall to zero", "The call option may be exercised early", "Interest rates may become negative"],
    oz: ["发行人可能无法偿还本金", "股价可能跌到零", "看涨可能被提前行权", "利率可能变成负的"],
    a: 0,
    why: "票据的本金保护依赖发行人的偿付能力；课件明确写了 provided the issuer can repay it。",
    src: "Ch.12 Slide 3：provided the issuer can repay it"
  },

  /* ================= Ch.12 价差策略 ================= */
  {
    id: "spreads-1", ch: "spreads",
    en: "A spread strategy involves:",
    zh: "价差（spread）策略涉及：",
    o: ["Two or more options of the same type", "Two or more options of different types", "A stock and a bond", "Only one option and one stock"],
    oz: ["两个或以上同类型期权", "两个或以上不同类型期权", "股票和债券", "只有一个期权和一只股票"],
    a: 0,
    why: "Spread 用同类型（全是看涨或全是看跌）的多个期权；不同类型混搭叫 combination。",
    src: "Ch.12 Slide 8：Spreads 定义"
  },
  {
    id: "spreads-2", ch: "spreads",
    en: "A bull call spread is constructed as:",
    zh: "牛市看涨价差的构成是：",
    o: ["Long call K₁ + short call K₂, with K₁ < K₂", "Short call K₁ + long call K₂, with K₁ < K₂", "Long put K₁ + short put K₂", "Long call + long put"],
    oz: ["多 K₁ 看涨 + 空 K₂ 看涨，K₁ < K₂", "空 K₁ 看涨 + 多 K₂ 看涨，K₁ < K₂", "多 K₁ 看跌 + 空 K₂ 看跌", "多看涨 + 多看跌"],
    a: 0,
    why: "买低行权价看涨、卖高行权价看涨，降低成本并把收益封顶。",
    src: "Ch.12 Slide 9：Bull Call Spread"
  },
  {
    id: "spreads-3", ch: "spreads", calc: true,
    en: "Buy the 50-strike call for $6 and sell the 60-strike call for $2. What is the maximum profit?",
    zh: "买 K = 50 看涨花 $6，卖 K = 60 看涨收 $2。最大利润是多少？",
    o: ["$6", "$10", "$4", "$2"],
    oz: ["$6", "$10", "$4", "$2"],
    a: 0,
    why: "净成本 6 − 2 = $4；最大收益 K₂ − K₁ = $10；最大利润 = 10 − 4 = $6。",
    src: "Ch.12 Slide 9–11：Bull spread example"
  },
  {
    id: "spreads-4", ch: "spreads", calc: true,
    en: "Using the same bull call spread (K₁ = 50, K₂ = 60, net debit $4), what is the breakeven stock price?",
    zh: "同一牛市看涨价差（K₁ = 50，K₂ = 60，净支出 $4），盈亏平衡股价是多少？",
    o: ["$54", "$50", "$60", "$56"],
    oz: ["$54", "$50", "$60", "$56"],
    a: 0,
    why: "盈亏平衡 = K₁ + 净成本 = 50 + 4 = $54。",
    src: "Ch.12 Slide 9–11"
  },
  {
    id: "spreads-5", ch: "spreads",
    en: "A bull put spread is constructed as:",
    zh: "牛市看跌价差的构成是：",
    o: ["Long put K₁ + short put K₂, with K₁ < K₂", "Short put K₁ + long put K₂, with K₁ < K₂", "Long call K₁ + short call K₂", "Long put + long call"],
    oz: ["多 K₁ 看跌 + 空 K₂ 看跌，K₁ < K₂", "空 K₁ 看跌 + 多 K₂ 看跌，K₁ < K₂", "多 K₁ 看涨 + 空 K₂ 看涨", "多看跌 + 多看涨"],
    a: 0,
    why: "买低行权价看跌、卖高行权价看跌，收入净权利金，是 credit spread。",
    src: "Ch.12 Slide 10：Bull Put Spread"
  },
  {
    id: "spreads-6", ch: "spreads", calc: true,
    en: "Buy the 50-strike put for $2 and sell the 60-strike put for $7. What is the maximum profit and maximum loss?",
    zh: "买 K = 50 看跌花 $2，卖 K = 60 看跌收 $7。最大利润与最大损失是多少？",
    o: ["Max profit $5, max loss $5", "Max profit $10, max loss $2", "Max profit $5, max loss $10", "Max profit $2, max loss $5"],
    oz: ["最大利润 $5，最大损失 $5", "最大利润 $10，最大损失 $2", "最大利润 $5，最大损失 $10", "最大利润 $2，最大损失 $5"],
    a: 0,
    why: "净收权利金 7 − 2 = $5，这就是最大利润。价差宽度 10，减掉收入 5，最大损失 = $5。",
    src: "Ch.12 Slide 10：bull put spread payoff"
  },
  {
    id: "spreads-7", ch: "spreads",
    en: "A bear put spread is constructed as:",
    zh: "熊市看跌价差的构成是：",
    o: ["Short put K₁ + long put K₂, with K₁ < K₂", "Long put K₁ + short put K₂, with K₁ < K₂", "Short call K₁ + long call K₂", "Long call + short put"],
    oz: ["空 K₁ 看跌 + 多 K₂ 看跌，K₁ < K₂", "多 K₁ 看跌 + 空 K₂ 看跌，K₁ < K₂", "空 K₁ 看涨 + 多 K₂ 看涨", "多看涨 + 空看跌"],
    a: 0,
    why: "买高行权价看跌、卖低行权价看跌，付出净权利金，看跌方向获利。",
    src: "Ch.12 Slide 12：Bear Put Spread"
  },
  {
    id: "spreads-8", ch: "spreads", calc: true,
    en: "Buy the 60-strike put for $7 and sell the 50-strike put for $2. What is the maximum profit?",
    zh: "买 K = 60 看跌花 $7，卖 K = 50 看跌收 $2。最大利润是多少？",
    o: ["$5", "$10", "$7", "$3"],
    oz: ["$5", "$10", "$7", "$3"],
    a: 0,
    why: "净成本 $5，最大收益 K₂ − K₁ = $10，最大利润 = 10 − 5 = $5。",
    src: "Ch.12 Slide 12–13：Bear spread example"
  },
  {
    id: "spreads-9", ch: "spreads",
    en: "A bear call spread is constructed as:",
    zh: "熊市看涨价差的构成是：",
    o: ["Short call K₁ + long call K₂, with K₁ < K₂", "Long call K₁ + short call K₂, with K₁ < K₂", "Short put K₁ + long put K₂", "Long call + long put"],
    oz: ["空 K₁ 看涨 + 多 K₂ 看涨，K₁ < K₂", "多 K₁ 看涨 + 空 K₂ 看涨，K₁ < K₂", "空 K₁ 看跌 + 多 K₂ 看跌", "多看涨 + 多看跌"],
    a: 0,
    why: "卖低行权价看涨收权利金，买高行权价看涨做保护，是 credit spread。",
    src: "Ch.12 Slide 12：Bear Call Spread"
  },
  {
    id: "spreads-10", ch: "spreads", calc: true,
    en: "Sell the 50-strike call for $6 and buy the 60-strike call for $2. What is the maximum loss?",
    zh: "卖 K = 50 看涨收 $6，买 K = 60 看涨花 $2。最大损失是多少？",
    o: ["$6", "$10", "$4", "$2"],
    oz: ["$6", "$10", "$4", "$2"],
    a: 0,
    why: "净收 $4；价差宽度 $10，最大损失 = 10 − 4 = $6。",
    src: "Ch.12 Slide 12：bear call spread payoff"
  },
  {
    id: "spreads-11", ch: "spreads",
    en: "A box spread is:",
    zh: "箱式价差（box spread）是：",
    o: ["A bull call spread plus a bear put spread", "A bull call spread plus a bull put spread", "A straddle plus a strangle", "Two butterfly spreads"],
    oz: ["牛市看涨价差 + 熊市看跌价差", "牛市看涨价差 + 牛市看跌价差", "跨式 + 宽跨式", "两个蝶式价差"],
    a: 0,
    why: "四条腿组合后到期价值恒为 K₂ − K₁，等于一个无风险债券，因此价值是 (K₂−K₁)·e^(−rT)。",
    src: "Ch.12 Slide 14：Box Spread"
  },
  {
    id: "spreads-12", ch: "spreads", calc: true,
    en: "For European options, a box spread with strikes $55 and $60 and 1 year to expiry is worth:",
    zh: "对欧式期权，行权价 $55 与 $60、剩余一年的箱式价差价值是：",
    o: ["5·e^(−rT)", "5·e^(rT)", "5", "60 − 55·e^(−rT)"],
    oz: ["5·e^(−rT)", "5·e^(rT)", "5", "60 − 55·e^(−rT)"],
    a: 0,
    why: "到期价值恒为 K₂ − K₁ = $5，今天的价值就是它的现值，即 5·e^(−rT)。",
    src: "Ch.12 Slide 14：box spread value"
  },
  {
    id: "spreads-13", ch: "spreads", calc: true,
    en: "If r = 5% (continuous) and a $5-wide box spread matures in 1 year, its no-arbitrage value is about:",
    zh: "若连续复利 r = 5%，宽度 $5 的箱式价差一年后到期，其无套利价值约为：",
    o: ["$4.76", "$5.00", "$5.25", "$4.50"],
    oz: ["$4.76", "$5.00", "$5.25", "$4.50"],
    a: 0,
    why: "5·e^(−0.05) = 5 × 0.9512 = $4.756。",
    src: "Ch.12 Slide 14"
  },
  {
    id: "spreads-14", ch: "spreads", calc: true,
    en: "Using the slide quotes — call 55 = $0.96, call 60 = $0.26, put 60 = $9.46, put 55 = $5.23 — what is the European box spread value?",
    zh: "用课件报价：K=55 看涨 $0.96、K=60 看涨 $0.26、K=60 看跌 $9.46、K=55 看跌 $5.23。欧式箱式价差值多少？",
    o: ["$4.93", "$5.00", "$4.70", "$5.26"],
    oz: ["$4.93", "$5.00", "$4.70", "$5.26"],
    a: 0,
    why: "牛市看涨价差 0.96 − 0.26 = $0.70；熊市看跌价差 9.46 − 5.23 = $4.23；合计 $4.93。",
    src: "Ch.12 Slide 15：Box Spread example"
  },
  {
    id: "spreads-15", ch: "spreads",
    en: "A butterfly spread with calls is constructed as:",
    zh: "用看涨构建蝶式价差的构成是：",
    o: ["Long K₁ call + short 2 K₂ calls + long K₃ call", "Long 2 K₁ calls + short K₂ call + long K₃ call", "Short K₁ call + long 2 K₂ calls + short K₃ call", "Long K₁ call + long K₂ call + long K₃ call"],
    oz: ["多 K₁ 看涨 + 空 2 份 K₂ 看涨 + 多 K₃ 看涨", "多 2 份 K₁ 看涨 + 空 K₂ 看涨 + 多 K₃ 看涨", "空 K₁ 看涨 + 多 2 份 K₂ 看涨 + 空 K₃ 看涨", "多 K₁、K₂、K₃ 三份看涨"],
    a: 0,
    why: "两端买、中间卖两份，K₂ 位于 K₁ 与 K₃ 中间（通常等距），股价停在 K₂ 附近时最赚。",
    src: "Ch.12 Slide 16：Butterfly Spread"
  },
  {
    id: "spreads-16", ch: "spreads", calc: true,
    en: "Calls cost $7 (K=50), $4 (K=55), $2 (K=60). Build the 50-55-60 call butterfly. What is the net cost and maximum profit?",
    zh: "看涨价格分别为 $7（K=50）、$4（K=55）、$2（K=60）。构建 50-55-60 看涨蝶式。净成本与最大利润是多少？",
    o: ["Cost $1, max profit $4", "Cost $5, max profit $1", "Cost $1, max profit $5", "Cost $2, max profit $3"],
    oz: ["成本 $1，最大利润 $4", "成本 $5，最大利润 $1", "成本 $1，最大利润 $5", "成本 $2，最大利润 $3"],
    a: 0,
    why: "净成本 7 − 2×4 + 2 = $1；最大到期收益 5；最大利润 5 − 1 = $4。",
    src: "Ch.12 Slide 16–17：Butterfly example"
  },
  {
    id: "spreads-17", ch: "spreads", calc: true,
    en: "For the 50-55-60 butterfly above (cost $1), what are the breakeven stock prices?",
    zh: "上面 50-55-60 蝶式（成本 $1）的盈亏平衡股价是多少？",
    o: ["$51 and $59", "$50 and $60", "$54 and $56", "$49 and $61"],
    oz: ["$51 和 $59", "$50 和 $60", "$54 和 $56", "$49 和 $61"],
    a: 0,
    why: "下方平衡 = K₁ + 成本 = 51；上方平衡 = K₃ − 成本 = 59。",
    src: "Ch.12 Slide 16：butterfly payoff"
  },
  {
    id: "spreads-18", ch: "spreads",
    en: "A calendar spread is constructed as:",
    zh: "日历价差的构成是：",
    o: ["Short the near-term option and long the longer-term option at the same strike", "Long the near-term and short the longer-term option", "Long two calls with different strikes", "Short a call and long a put"],
    oz: ["空近期、多远期，同一行权价", "多近期、空远期", "多两个不同行权价的看涨", "空看涨 + 多看跌"],
    a: 0,
    why: "卖短期、买长期同 K 期权。短期时间价值衰减更快，股价停在 K 附近时最赚。",
    src: "Ch.12 Slide 18：Calendar Spread"
  },
  {
    id: "spreads-19", ch: "spreads",
    en: "A calendar spread generally profits when:",
    zh: "日历价差通常在什么情况下获利？",
    o: ["The stock is near the strike at the short option's maturity", "The stock moves far away from the strike", "Volatility collapses", "The long-term option expires first"],
    oz: ["短期期权到期时股价接近行权价", "股价远离行权价", "波动率崩塌", "长期期权先到期"],
    a: 0,
    why: "股价停在 K 附近时，短期期权作废、长期期权仍保留时间价值，价差最大。",
    src: "Ch.12 Slide 18：calendar spread payoff table"
  },
  {
    id: "spreads-20", ch: "spreads",
    en: "A diagonal spread combines:",
    zh: "对角价差（diagonal spread）结合了：",
    o: ["A vertical spread and a calendar spread", "A straddle and a strangle", "A covered call and a protective put", "A box spread and a butterfly"],
    oz: ["垂直价差与日历价差", "跨式与宽跨式", "备兑看涨与保护性看跌", "箱式与蝶式"],
    a: 0,
    why: "对角价差的两个期权既不同行权价（垂直特征）也不同到期日（日历特征）。",
    src: "Ch.12 Slide 18：Diagonal Spread"
  },
  {
    id: "spreads-21", ch: "spreads",
    en: "You are moderately bullish and want to cap both cost and upside. Which is most suitable?",
    zh: "你温和看涨，希望同时限制成本与上行收益。最适合哪个策略？",
    o: ["Bull call spread", "Long straddle", "Long strangle", "Bear put spread"],
    oz: ["牛市看涨价差", "多头跨式", "多头宽跨式", "熊市看跌价差"],
    a: 0,
    why: "牛市看涨价差用卖高行权价看涨的收入降低成本，代价是上行封顶，正好匹配温和看涨。",
    src: "Ch.12 Slide 9–12：when to use bull/bear spreads"
  },

  /* ================= Ch.12 组合策略 ================= */
  {
    id: "combos-1", ch: "combos",
    en: "A straddle is constructed as:",
    zh: "跨式组合（straddle）的构成是：",
    o: ["Long a call and long a put with the same strike and maturity", "Long a call and short a put", "Long a call K₁ and long a put K₂ with K₁ < K₂", "Short a call and short a put"],
    oz: ["买同行权价、同到期日的看涨和看跌", "买看涨 + 卖看跌", "买 K₁ 看涨 + 买 K₂ 看跌，K₁ < K₂", "卖看涨 + 卖看跌"],
    a: 0,
    why: "同 K 同期限的看涨加看跌，方向不重要，只要大幅波动就赚。",
    src: "Ch.12 Slide 20：Straddle"
  },
  {
    id: "combos-2", ch: "combos",
    en: "A long straddle is appropriate when you believe:",
    zh: "多头跨式适合在你认为：",
    o: ["The stock will move a lot but you are unsure of the direction", "The stock will stay flat", "The stock will rise modestly", "The stock will fall modestly"],
    oz: ["股价会大幅波动，但方向不确定", "股价会原地不动", "股价会温和上涨", "股价会温和下跌"],
    a: 0,
    why: "跨式两边都买，涨跌都能赚，唯一怕的是不动。",
    src: "Ch.12 Slide 20"
  },
  {
    id: "combos-3", ch: "combos",
    en: "What is the maximum loss of a long straddle?",
    zh: "多头跨式的最大损失是多少？",
    o: ["The total premium paid", "The strike price", "Unlimited", "The call premium only"],
    oz: ["付出的总权利金", "行权价", "无上限", "仅看涨权利金"],
    a: 0,
    why: "股价到期正好等于 K 时两份期权都作废，损失就是买期权花的 c + p。",
    src: "Ch.12 Slide 20：straddle payoff"
  },
  {
    id: "combos-4", ch: "combos", calc: true,
    en: "A 50-strike straddle costs $4 for the call and $3 for the put. What are the breakeven stock prices?",
    zh: "K = 50 的跨式，看涨 $4、看跌 $3。盈亏平衡股价是多少？",
    o: ["$43 and $57", "$46 and $54", "$47 and $53", "$40 and $60"],
    oz: ["$43 和 $57", "$46 和 $54", "$47 和 $53", "$40 和 $60"],
    a: 0,
    why: "总成本 $7，平衡点 = K ± 成本 = 50 − 7 = $43，50 + 7 = $57。",
    src: "Ch.12 Slide 20：straddle breakevens"
  },
  {
    id: "combos-5", ch: "combos",
    en: "At expiration, the payoff of a long straddle with strike K is:",
    zh: "到期时，行权价 K 的多头跨式收益是：",
    o: ["|S_T − K|", "max(S_T − K, 0)", "S_T + K", "K − S_T"],
    oz: ["|S_T − K|", "max(S_T − K, 0)", "S_T + K", "K − S_T"],
    a: 0,
    why: "涨过 K 时看涨给 S_T − K，跌破 K 时看跌给 K − S_T，合起来就是 |S_T − K|。",
    src: "Ch.12 Slide 20：payoff table"
  },
  {
    id: "combos-6", ch: "combos",
    en: "A strip is constructed as:",
    zh: "条式组合（strip）的构成是：",
    o: ["Long 1 call + long 2 puts with the same strike", "Long 2 calls + long 1 put", "Long 1 call + long 1 put with different strikes", "Short 1 call + short 2 puts"],
    oz: ["多 1 份看涨 + 多 2 份同 K 看跌", "多 2 份看涨 + 多 1 份看跌", "多 1 份看涨 + 多 1 份不同 K 看跌", "空 1 份看涨 + 空 2 份看跌"],
    a: 0,
    why: "Strip 看跌多一份，适合预期大波动、且下跌更可能的情形。",
    src: "Ch.12 Slide 21：Strip & Strap"
  },
  {
    id: "combos-7", ch: "combos",
    en: "A strap is constructed as:",
    zh: "带式组合（strap）的构成是：",
    o: ["Long 2 calls + long 1 put with the same strike", "Long 1 call + long 2 puts", "Long 2 calls + long 2 puts", "Short 1 call + long 1 put"],
    oz: ["多 2 份看涨 + 多 1 份同 K 看跌", "多 1 份看涨 + 多 2 份看跌", "多 2 份看涨 + 多 2 份看跌", "空 1 份看涨 + 多 1 份看跌"],
    a: 0,
    why: "Strap 看涨多一份，适合预期大波动、且上涨更可能的情形。",
    src: "Ch.12 Slide 21"
  },
  {
    id: "combos-8", ch: "combos",
    en: "A strangle is constructed as:",
    zh: "宽跨式组合（strangle）的构成是：",
    o: ["Long put K₁ + long call K₂, with K₁ < K₂", "Long call K₁ + long put K₂, with K₁ < K₂", "Long call and long put at the same K", "Short put K₁ + short call K₂"],
    oz: ["多 K₁ 看跌 + 多 K₂ 看涨，K₁ < K₂", "多 K₁ 看涨 + 多 K₂ 看跌，K₁ < K₂", "同 K 买看涨和看跌", "空 K₁ 看跌 + 空 K₂ 看涨"],
    a: 0,
    why: "宽跨式买虚值看跌（低 K）和虚值看涨（高 K），成本低于跨式。",
    src: "Ch.12 Slide 22：Strangle"
  },
  {
    id: "combos-9", ch: "combos",
    en: "Compared with a straddle, a strangle:",
    zh: "与跨式相比，宽跨式：",
    o: ["Costs less but needs a larger move to profit", "Costs more but profits sooner", "Has unlimited loss", "Uses only calls"],
    oz: ["成本更低，但需要更大的波动才获利", "成本更高，但更快获利", "损失无上限", "只用看涨"],
    a: 0,
    why: "两个期权都更虚值，权利金更便宜，但盈亏平衡点更远，需要更大波动。",
    src: "Ch.12 Slide 22：strangle vs straddle"
  },
  {
    id: "combos-10", ch: "combos", calc: true,
    en: "A strangle buys the 45-strike put for $2 and the 55-strike call for $3. What are the breakevens?",
    zh: "宽跨式买 K = 45 看跌 $2、K = 55 看涨 $3。盈亏平衡点是多少？",
    o: ["$40 and $60", "$43 and $57", "$45 and $55", "$42 and $58"],
    oz: ["$40 和 $60", "$43 和 $57", "$45 和 $55", "$42 和 $58"],
    a: 0,
    why: "总成本 $5；下方平衡 = 45 − 5 = $40，上方平衡 = 55 + 5 = $60。",
    src: "Ch.12 Slide 22：strangle payoff"
  },
  {
    id: "combos-11", ch: "combos",
    en: "A combination strategy involves:",
    zh: "组合（combination）策略涉及：",
    o: ["Options of different types (calls and puts)", "Only calls", "Only puts", "Options plus a risk-free bond"],
    oz: ["不同类型的期权（看涨与看跌）", "只用看涨", "只用看跌", "期权加无风险债券"],
    a: 0,
    why: "Spread 是同类型期权；combination 是看涨与看跌混用。",
    src: "Ch.12 Slide 19：Combinations"
  },
  {
    id: "combos-12", ch: "combos",
    en: "Which strategy is designed to profit from a large move regardless of direction?",
    zh: "哪个策略旨在从大幅波动中获利、且不押方向？",
    o: ["Long straddle", "Covered call", "Bull call spread", "Bear put spread"],
    oz: ["多头跨式", "备兑看涨", "牛市看涨价差", "熊市看跌价差"],
    a: 0,
    why: "跨式同时买看涨和看跌，涨跌都能赚；其余策略都带方向性。",
    src: "Ch.12 Slide 20–22"
  },
  {
    id: "combos-13", ch: "combos",
    en: "A covered call is economically similar to:",
    zh: "备兑看涨在经济意义上类似：",
    o: ["A short put", "A long put", "A long straddle", "A bull call spread"],
    oz: ["空头看跌", "多头看跌", "多头跨式", "牛市看涨价差"],
    a: 0,
    why: "股票 + 空看涨 = 空看跌（平价移项），两者都是收权利金、承担下方风险、上方封顶。",
    src: "Ch.12 Slide 6：Similar to short put"
  },
  {
    id: "combos-14", ch: "combos",
    en: "A protective put is economically similar to:",
    zh: "保护性看跌在经济意义上类似：",
    o: ["A long call", "A short call", "A short put", "A box spread"],
    oz: ["多头看涨", "空头看涨", "空头看跌", "箱式价差"],
    a: 0,
    why: "股票 + 看跌 = 看涨 + 债券，形态与多头看涨一致：下方有底、上方参与上涨。",
    src: "Ch.12 Slide 7：Similar to long call"
  },
  {
    id: "combos-15", ch: "combos",
    en: "An investor expects a big move and thinks a decline is more likely than a rally. Which strategy fits best?",
    zh: "投资者预期大波动，且认为下跌比上涨更可能。最适合哪个策略？",
    o: ["Strip (1 call + 2 puts)", "Strap (2 calls + 1 put)", "Long straddle with equal weights", "Bull call spread"],
    oz: ["条式（1 看涨 + 2 看跌）", "带式（2 看涨 + 1 看跌）", "等权多头跨式", "牛市看涨价差"],
    a: 0,
    why: "Strip 的看跌仓位是看涨的两倍，下跌时赚得更多，符合看跌倾斜的波动观点。",
    src: "Ch.12 Slide 21"
  },
  {
    id: "combos-16", ch: "combos",
    en: "What is the maximum loss of a long strangle?",
    zh: "多头宽跨式的最大损失是多少？",
    o: ["The total premium paid", "Unlimited", "The strike spread K₂ − K₁", "The stock price"],
    oz: ["付出的总权利金", "无上限", "行权价差 K₂ − K₁", "股价"],
    a: 0,
    why: "股价停在两个行权价之间时两份期权都作废，损失上限就是买入成本。",
    src: "Ch.12 Slide 22：strangle payoff"
  }
]);
