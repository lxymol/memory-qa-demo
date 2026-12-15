/* Memory Handoff Paradox — interactive explainer.
 * Pure static, no network requests. All numbers are rounded display values
 * from controlled evaluations (see README). Kyoto trip = original synthetic example. */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * 1. Bilingual copy
   * ------------------------------------------------------------------ */
  var CONTENT = {
    zh: {
      docTitle: "记忆交接悖论 · 2 分钟互动演示",
      skip: "跳到第一幕",
      brand: "记忆交接悖论",
      nav1: "① 交接悖论",
      nav2: "② 真实赛跑",
      nav3: "③ 如何破局",

      heroEyebrow: "AI 记忆智能体研究 · 2 分钟互动演示",
      heroTitle: "检索到了正确记忆，<br class=\"br-wide\">AI 就会好好回答吗？",
      heroQuote: "一段检索历史既在告诉 AI「<b class=\"ink-emerald\">已经查过什么</b>」，也在悄悄教 AI「<b class=\"ink-terra\">下一步接着怎么查</b>」。",
      heroSub: "过去大家都在卷「能不能找对记忆」；我们发现，找对之后<b>怎么递给模型</b>，同样会彻底改写 AI 的决策和开销。",
      pipe1: "存入记忆",
      pipe2: "检索证据",
      pipe3: "交给模型",
      pipeFocus: "本研究核心",
      pipe4: "回答用户",
      legendPlain: "纯文本 / 回执",
      legendGrouped: "合并的工具历史",
      legendSerial: "逐条工具历史",
      heroCta: "动手试试看 ↓",

      a1Kicker: "第一幕 · 问题是什么",
      a1Heading: "一字不差的记忆，换种递法，AI 判若两人",
      a1Lead: "假设你让 AI 助手查看下周的京都参会行程，记忆库已经找齐了全部 3 条信息。<br>点击下方三种递交方式，看看 AI 的反应如何剧变：",
      pgQuestion: "🙋 用户提问：「我下周去京都开会，订的酒店离会场有多远？含不含早餐？」",
      tabPlain: "① 纯文本笔记",
      tabReceipt: "② 纯文本 + 查完回执",
      tabSerial: "③ 逐条工具历史",
      badgeBest: "推荐",
      badgeDefault: "常见默认",
      seesTitle: "AI 看到的输入",
      lockPill: "🔒 3 条核心证据 100% 相同",
      doesTitle: "AI 的内心反应与下一步",
      illustrative: "示意",
      fact1: "📅 日程：学术会议地点在京都国际会馆（下周三–周五）",
      fact2: "📧 邮件：已订宝池王子酒店，步行至会馆 3 分钟",
      fact3: "🧾 订单：房费含免费双人自助早餐（06:30–10:00）",
      notesLabel: "[参考资料]",
      questionLine: "用户问题：酒店离会场多远？含早餐吗？",
      receiptLine: "✓ 已为你检索日历、邮件与订单库（共找到 3 条最新记录）",
      callWord: "🔧 AI 调用：",
      returnWord: "↩ 返回：",
      call1: "search_calendar(\"京都\")",
      call2: "search_email(\"酒店\")",
      call3: "read_booking(\"订单\")",
      sigChecked: "「已经查过了」信号",
      sigHabit: "「接着调工具」惯性",
      verdict_plain: "没人告诉它「查过了」，它拿不准。",
      verdict_receipt: "停止信号清晰，又没有任何调工具的示范。",
      verdict_serial: "两股信号相撞，一步步调工具的节奏占了上风。",
      status_plain: "⚠️ 犹豫：常会多搜一遍",
      status_receipt: "✅ 干脆直接回答",
      status_serial: "🔄 陷入模仿：继续一步步查",
      thought_plain: "「这些笔记看着挺全，但不确定有没有漏掉更新的邮件……我先再搜一下吧。」",
      thought_receipt: "「系统已经帮我查齐了全部来源，直接用现有证据作答！」",
      thought_serial: "「前面的对话全是一步步调工具的格式……按这个节奏，我应该再单独调一次工具确认！」",
      actionLabel: "下一步动作",
      answerLabel: "回答预览",
      action_plain: "🔍 search_email(\"京都酒店最新确认\")",
      action_receipt: "「酒店步行 3 分钟即达会场，房费包含免费自助早餐（06:30–10:00）。」",
      action_serial: "🔍 search_email(\"早餐\") → ⏳ 一次只查一条…",

      proofTitle: "在真实模型上，这两股力量真的会把同一个 AI 拉向相反方向",
      flipTitle: "同一个 AI，跨任务彻底反转",
      flipSub: "把纯文本换成工具历史后，AI 主动调用工具的比例变化",
      flipLess: "← 更少调用",
      flipMore: "更多调用 →",
      taskTool: "多步工具任务",
      taskChat: "长对话记忆问答",
      ptsUnit: " 个百分点",
      flipTake: "同一模型、同一格式切换，因两股力量胜负不同，行为完全反号。",
      dblTitle: "同一道题，纯靠换包装来回翻转两次",
      dblSub: "一个开源模型（Ministral-3）· 120 道真实长对话记忆题 · 发起搜索的题数",
      dblNode1: "纯文本",
      dblNode2: "纯文本 + 回执",
      dblNode3: "工具历史",
      dblArrow1: "加一行回执",
      dblArrow2: "换成工具历史",
      dblUnit: "题发起搜索",
      dblUnit3: "题又去搜索！",
      dblPill: "✨ 38 道完全相同的题目，经历了「搜 → 直接答 → 又去搜」双翻转",

      a2Kicker: "第二幕 · 为什么重要（最反直觉的发现）",
      a2Heading: "准确率完全一样，为什么多跑了近 2 倍轮次？",
      a2Lead: "我们在旗舰商业模型（Gemini）上测试了 83 道真实多步工具任务。<br>点击下方按钮，看三种交接方式的真实执行赛跑：",
      racePlay: "▶ 播放真实赛跑动画",
      raceReplay: "↻ 重新赛跑",
      raceRunning: "⏳ 赛跑中…",
      raceLegend: "每个方块 = 一轮对话 · 🔍 = 一次工具调用（示意，终点数字为 83 题实测平均）",
      lane_plain: "纯文本交接",
      lane_grouped: "合并工具历史（哪怕只合并 1 对！）",
      lane_serial: "逐条工具历史（最常见默认日志）",
      ctx_plain: "背景：直接贴纯文本",
      ctx_grouped: "历史：[🔍] [🔍] [🔍+🔍] [🔍] ← 仅合并 1 对",
      ctx_serial: "历史：[🔍] [🔍] [🔍] [🔍] [🔍] ← 5 次拆成 5 轮",
      mRounds: "轮次",
      mCost: "阅读开销",
      mAcc: "正确率",
      tokensNote: "≈ {k} 词元 / 题",
      blockDone: "✅ 完成作答",
      blockDoneSerial: "✅ 作答 · ⚠️ 5 题超时",
      laneFinished: "🏁 已完成",
      laneStill: "⏳ 还在一条条查…",
      laneWaiting: "等待发令",
      timeouts0: "0 题超时",
      timeouts5: "5 题耗尽轮次上限",
      roundsSuffix: " 轮",
      nearly2x: "近 2×",

      twistTitle: "🤯 最反直觉的地方：不是「查得更多」，而是「不敢一起查」！",
      twistLeftLabel: "合并的工具历史",
      twistLeftCalls: "平均 <b>7.1</b> 次调用",
      twistLeftRounds: "→ 仅用 <b>3.2</b> 轮",
      twistRightLabel: "逐条工具历史",
      twistRightCalls: "平均 <b>6.4</b> 次调用（更少！）",
      twistRightRounds: "→ 却拖了 <b>5.8</b> 轮",
      twistWhy: "逐条历史把模型「教」成每轮只查 1.3 次（原本能并行查 3.2 次）。轮次一多，越来越长的上下文就要反复重读——阅读量约 1.8 倍，正确率却一分未涨。",

      cliffShow: "查看全部 7 组测试的「断崖相变」 ↓",
      cliffHide: "收起断崖图 ↑",
      cliffTitle: "7 种交接方式的平均轮次（83 道任务）",
      cliff1: "纯文本（标准）",
      cliff2: "纯文本（问题前置）",
      cliff3: "纯文本（带工具声明）",
      cliff4: "工具历史（全部合并）",
      cliff5: "工具历史（仅合并末尾 1 对）",
      cliff6: "工具历史（仅合并靠前 1 对）",
      cliff7: "逐条工具历史（全部拆散）",
      cliffJump: "断崖！",
      cliffCap: "前 6 种方式稳稳停在 3.0–3.4 轮；唯有「全部逐条拆开」时，轮次断崖式飙升到 5.8 轮。<br>阅读开销约 1.8 倍，正确率仍是 70%，另有 5 题耗尽轮次上限。",

      a3Kicker: "第三幕 · 如何解决",
      a3Heading: "不用重训模型，改几行「交接方式」就是最强解法",
      a3Lead: "既然病根在「递交格式」而不是「模型太笨」，我们对比了轻量级交接改法与复杂的模型内部干预：",
      fixTabA: "解法一：加一行「已查回执」",
      fixTabB: "解法二：换纯文本 vs 模型内部「注意力手术」",
      fixATitle: "加一行查完回执，多余重搜直降 89%",
      fixASub: "一个开源模型（Ministral-3）· 120 道真实长对话记忆题",
      fixARow1: "仅给纯文本",
      fixARow2: "纯文本 + 一行「已查回执」",
      fixASearches: "次多余检索",
      fixAScore: "答题得分",
      fixAEqual: "与直接禁用工具时的 80 / 120 持平",
      fixAZero: "0 次强行中断",
      fixANote: "注：这是一项零训练的协议设计原则——对会读文本回执的模型效果极佳，但不同模型敏感度不同，跨模型普遍泛化仍需结合具体场景验证。",
      fixBTitle: "直接改纯文本，完胜复杂的模型内部注意力手术",
      fixBSub: "47 道调参时从未见过的记忆题 · 两个不同家族的开源模型 · 答对且有据可查的题数",
      modelBoth: "两模型同屏对比",
      armSerial: "逐条工具历史（原样）",
      armSurgery: "内部注意力手术（修改模型注意力头）",
      armPlain: "直接换纯文本交接（零模型改动）",
      winner: "🏆 最高",
      fixBCap: "精准干预模型内部注意力既难部署、换个模型家族又容易失效；而把交接格式直接改成纯文本，在两个不同家族模型上都轻松拿到最高分。",

      tkLabel: "一句话核心启示",
      tkQuote: "把「已经查过什么」的记录，和「怎样一步步调用工具」的示范彻底分开。",
      pr1Title: "优先用纯文本交接证据",
      pr1Body: "查完后直接整理成清晰文本交给模型，比塞入冗长的逐条工具日志更准、更快、更省钱。",
      pr2Title: "附带一行「已查完」回执",
      pr2Body: "明确告知模型检索已完成、查过哪些来源，可大幅减少不必要的重复搜索。",
      pr3Title: "若必留历史，切忌全部逐条拆散",
      pr3Body: "哪怕只把历史中的一对工具调用合并展示，就能打破「一次只查一条」的模仿惯性。",
      footNote: "数据说明：页内实验数字均源自真实可控评测（涵盖旗舰商业与主流开源模型）；「京都参会」为原创教学情景。纯静态页面，离线可用。",
      backTop: "↑ 回到开头"
    },

    en: {
      docTitle: "Memory Handoff Paradox · 2-Min Interactive Demo",
      skip: "Skip to Act 1",
      brand: "Memory Handoff Paradox",
      nav1: "1. The Paradox",
      nav2: "2. Live Race",
      nav3: "3. How to Fix It",

      heroEyebrow: "AI Memory Agent Research · 2-Min Interactive Demo",
      heroTitle: "The AI Found the Right Memory.<br class=\"br-wide\"> Why Does It Still Misbehave?",
      heroQuote: "A retrieval history tells an AI <b class=\"ink-emerald\">what it has already done</b> — and quietly teaches it <b class=\"ink-terra\">what to do next</b>.",
      heroSub: "Most work focuses on finding the right memory. We show that <b>how you hand it to the model</b> can flip its decisions and nearly double its cost.",
      pipe1: "Store Memory",
      pipe2: "Retrieve Facts",
      pipe3: "Hand Off to AI",
      pipeFocus: "Our Focus",
      pipe4: "Answer User",
      legendPlain: "Plain text / Receipt",
      legendGrouped: "Grouped tool history",
      legendSerial: "One-by-one tool history",
      heroCta: "Try It Yourself ↓",

      a1Kicker: "ACT 1 · THE PARADOX",
      a1Heading: "Identical Memory. Different Packaging. Opposite AI Behavior.",
      a1Lead: "Suppose you ask an AI assistant about your Kyoto conference trip. The memory system already found all 3 facts.<br>Click the 3 handoff styles below to see how the AI reacts:",
      pgQuestion: "🙋 User asks: “For my Kyoto conference trip next week, how far is my hotel from the venue, and is breakfast included?”",
      tabPlain: "1. Plain Notes",
      tabReceipt: "2. Notes + Receipt",
      tabSerial: "3. Step-by-Step Tool History",
      badgeBest: "Best",
      badgeDefault: "Common Default",
      seesTitle: "What the AI Sees",
      lockPill: "🔒 Core 3 Facts 100% Identical",
      doesTitle: "What the AI Does Next",
      illustrative: "Illustrative",
      fact1: "📅 Calendar: Conference at ICC Kyoto (next Wed–Fri)",
      fact2: "📧 Email: Booked The Prince Kyoto Takaragaike — 3 min walk to venue",
      fact3: "🧾 Booking: Complimentary breakfast included (06:30–10:00)",
      notesLabel: "[Reference Notes]",
      questionLine: "User question: How far is the hotel? Breakfast included?",
      receiptLine: "✓ Already searched your Calendar, Email & Bookings (3 latest matches found)",
      callWord: "🔧 AI calls: ",
      returnWord: "↩ Returns: ",
      call1: "search_calendar(\"Kyoto\")",
      call2: "search_email(\"hotel\")",
      call3: "read_booking(\"order\")",
      sigChecked: "“Already Checked” Signal",
      sigHabit: "“Keep Calling Tools” Habit",
      verdict_plain: "Nobody said the search is done, so it isn't sure.",
      verdict_receipt: "A clear stop signal — and no tool-calling example to copy.",
      verdict_serial: "Both cues collide, and the step-by-step rhythm wins.",
      status_plain: "⚠️ Hesitates: Often Re-Searches",
      status_receipt: "✅ Answers Immediately",
      status_serial: "🔄 Imitation Trap: Keeps Calling Step-by-Step",
      thought_plain: "“These notes look helpful, but I'm not sure if anyone searched newer emails… let me search again.”",
      thought_receipt: "“Everything has already been searched. I can answer straight away!”",
      thought_serial: "“The chat so far is a sequence of single tool calls… following this rhythm, let me make one more call!”",
      actionLabel: "Next action",
      answerLabel: "Answer preview",
      action_plain: "🔍 search_email(\"Kyoto hotel latest confirmation\")",
      action_receipt: "“Your hotel is a 3-minute walk from the venue, and free buffet breakfast (06:30–10:00) is included.”",
      action_serial: "🔍 search_email(\"breakfast\") → ⏳ one call at a time…",

      proofTitle: "On Real Models, These Two Signals Pull the Same AI in Opposite Directions",
      flipTitle: "Same AI, Opposite Flip Across Tasks",
      flipSub: "Change in how often the AI calls tools when plain text is swapped for tool history",
      flipLess: "← fewer calls",
      flipMore: "more calls →",
      taskTool: "Multi-step tool tasks",
      taskChat: "Long-chat memory Q&A",
      ptsUnit: " pts",
      flipTake: "Same model, same format switch — opposite directions depending on which signal wins.",
      dblTitle: "Same Question Flips Twice — Just by Repackaging",
      dblSub: "One open model (Ministral-3) · 120 real long-chat memory questions · questions where it searched",
      dblNode1: "Plain Text",
      dblNode2: "Plain + Receipt",
      dblNode3: "Tool History",
      dblArrow1: "+ receipt line",
      dblArrow2: "→ tool history",
      dblUnit: "searched",
      dblUnit3: "search again!",
      dblPill: "✨ 38 identical questions flipped Search → Answer → Search again",

      a2Kicker: "ACT 2 · THE COUNTER-INTUITIVE DISCOVERY",
      a2Heading: "Exact Same Accuracy. Nearly 2× the Rounds and 1.8× the Cost.",
      a2Lead: "We tested a flagship Gemini model on 83 real multi-step tasks.<br>Press play to watch how three handoff formats race side by side:",
      racePlay: "▶ Play Execution Race",
      raceReplay: "↻ Replay Race",
      raceRunning: "⏳ Racing…",
      raceLegend: "Each block = one round · 🔍 = one tool call (illustrative; finish numbers are measured 83-task averages)",
      lane_plain: "Plain Text Handoff",
      lane_grouped: "Grouped Tool History (Even 1 Pair!)",
      lane_serial: "One-by-One Tool History (Default Log Format)",
      ctx_plain: "Context: Plain text summary",
      ctx_grouped: "History: [🔍] [🔍] [🔍+🔍] [🔍] ← just 1 pair grouped",
      ctx_serial: "History: [🔍] [🔍] [🔍] [🔍] [🔍] ← 5 separate single turns",
      mRounds: "Rounds",
      mCost: "Reading cost",
      mAcc: "Accuracy",
      tokensNote: "≈ {k} tokens / task",
      blockDone: "✅ Answer",
      blockDoneSerial: "✅ Answer · ⚠️ 5 timeouts",
      laneFinished: "🏁 Done",
      laneStill: "⏳ Still one at a time…",
      laneWaiting: "On the start line",
      timeouts0: "0 timeouts",
      timeouts5: "5 tasks hit the round limit",
      roundsSuffix: " rounds",
      nearly2x: "~2×",

      twistTitle: "🤯 The Twist: It Didn't Make More Calls — It Stopped Batching Them!",
      twistLeftLabel: "Grouped tool history",
      twistLeftCalls: "<b>7.1</b> calls on average",
      twistLeftRounds: "→ just <b>3.2</b> rounds",
      twistRightLabel: "One-by-one tool history",
      twistRightCalls: "<b>6.4</b> calls (FEWER!)",
      twistRightRounds: "→ yet <b>5.8</b> rounds",
      twistWhy: "One-by-one turns teach the model to call ~1.3 tools per round instead of ~3.2. More rounds means re-reading a growing conversation each time — ~1.8× the reading for zero accuracy gain.",

      cliffShow: "See the “Cliff” Across All 7 Conditions ↓",
      cliffHide: "Hide the cliff chart ↑",
      cliffTitle: "Average rounds for 7 handoff formats (83 tasks)",
      cliff1: "Plain Text (Standard)",
      cliff2: "Plain Text (Question First)",
      cliff3: "Plain Text (+ Tool List)",
      cliff4: "History (All Grouped)",
      cliff5: "History (1 Late Pair Grouped)",
      cliff6: "History (1 Early Pair Grouped)",
      cliff7: "History (All One-by-One)",
      cliffJump: "Cliff!",
      cliffCap: "Six formats stay flat at 3.0–3.4 rounds — then pure one-by-one history leaps to 5.8 rounds.<br>Reading cost rises ~1.8×, accuracy stays at 70%, and 5 tasks hit the round limit.",

      a3Kicker: "ACT 3 · HOW TO FIX IT",
      a3Heading: "No Retraining Needed. Simple Handoff Fixes Beat Complex Model Surgery.",
      a3Lead: "Since the bottleneck lies in how memory is handed over, we compared simple handoff fixes against complex internal steering of the model:",
      fixTabA: "Fix 1: Add a 1-Line Receipt",
      fixTabB: "Fix 2: Plain Text vs Internal Attention Surgery",
      fixATitle: "One Receipt Line Cuts Redundant Searches by 89%",
      fixASub: "One open model (Ministral-3) · 120 real long-chat memory questions",
      fixARow1: "Plain text only",
      fixARow2: "Plain text + 1-line receipt",
      fixASearches: "extra searches",
      fixAScore: "Score",
      fixAEqual: "matches the 80 / 120 with tools switched off",
      fixAZero: "0 forced cut-offs",
      fixANote: "Note: A promising training-free design principle — highly effective on models that heed textual receipts, though sensitivity varies across model families.",
      fixBTitle: "Plain Text Beats Internal Attention Surgery",
      fixBSub: "47 memory questions never seen during tuning · two open-model families · correct, grounded answers",
      modelBoth: "Compare Both",
      armSerial: "Step-by-step history (as is)",
      armSurgery: "Internal attention steering (edit attention heads)",
      armPlain: "Plain text handoff (zero model changes)",
      winner: "🏆 Winner",
      fixBCap: "Targeted attention surgery is hard to deploy and brittle across model families. Simply switching the handoff to plain text wins on both.",

      tkLabel: "ONE-LINE TAKEAWAY",
      tkQuote: "Separate the record of what was searched from the demonstration of how to search.",
      pr1Title: "Prefer Plain-Text Evidence Handoff",
      pr1Body: "Hand over retrieved facts as clean text instead of verbose tool logs — faster, cheaper, and often more accurate.",
      pr2Title: "Include a 1-Line “Already Checked” Receipt",
      pr2Body: "Tell the model what was already searched so it stops redundant re-fetching — without demonstrating tool syntax.",
      pr3Title: "If Keeping Tool Logs, Group Past Calls",
      pr3Body: "Merging even a single pair of past calls breaks the one-at-a-time imitation trap and cuts rounds nearly in half.",
      footNote: "Note: All reported measurements come from controlled evaluations across commercial and open-weight models; the Kyoto trip scenario is an original synthetic illustration. Pure static site, works offline.",
      backTop: "↑ Back to top"
    }
  };

  /* ------------------------------------------------------------------ *
   * 2. Verified display constants (rounded)
   * ------------------------------------------------------------------ */
  var SIGNALS = {
    plain:   { checked: 20, habit: 55, tone: "amber" },
    receipt: { checked: 92, habit: 8,  tone: "emerald" },
    serial:  { checked: 45, habit: 90, tone: "terra" }
  };

  var FLIP = [
    { model: "Mistral-Nemo", tool: 72, chat: -33 },
    { model: "xLAM-2",       tool: 65, chat: -41 }
  ];

  var DOUBLE = [95, 12, 60]; // of 120

  var LANES = [
    { id: "plain",   tone: "emerald", beats: [3, 3, "done"],         rounds: "3.0", cost: 1.0, tokens: "15.0k", acc: "70%", timeouts: 0 },
    { id: "grouped", tone: "indigo",  beats: [3, 3, "done"],         rounds: "3.3", cost: 1.2, tokens: "17.6k", acc: "71%", timeouts: 0 },
    { id: "serial",  tone: "terra",   beats: [1, 1, 1, 1, 1, "done"], rounds: "5.8", cost: 1.8, tokens: "27.7k", acc: "70%", timeouts: 5 }
  ];
  var RACE_BEATS = 6;
  var BEAT_MS = 700;
  var COST_SCALE = 2.0; // meter full width = 2.0x

  var CLIFF = [
    { key: "cliff1", v: 3.0, tone: "emerald" },
    { key: "cliff2", v: 3.0, tone: "emerald" },
    { key: "cliff3", v: 3.0, tone: "emerald" },
    { key: "cliff4", v: 3.2, tone: "indigo" },
    { key: "cliff5", v: 3.3, tone: "indigo" },
    { key: "cliff6", v: 3.4, tone: "indigo" },
    { key: "cliff7", v: 5.8, tone: "terra" }
  ];
  var CLIFF_MAX = 6.8;

  var RECEIPT_FIX = { before: 129, after: 14, scoreBefore: 77, scoreAfter: 80, total: 120 };

  var SURGERY = {
    nemo:  { name: "Mistral-Nemo (12B)", serial: 1, surgery: 17, plain: 24 },
    llama: { name: "Llama-3.1 (8B)",     serial: 5, surgery: 11, plain: 21 }
  };
  var SURGERY_TOTAL = 47;

  /* ------------------------------------------------------------------ *
   * 3. State
   * ------------------------------------------------------------------ */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = {
    lang: "zh",
    mode: "receipt",
    raceBeat: reduceMotion ? RACE_BEATS : 0,
    racing: false,
    racePlayed: reduceMotion,
    cliffOpen: false,
    fix: "receipt",
    surgeryModel: "both"
  };
  var raceTimer = null;

  function tr(key) {
    var d = CONTENT[state.lang] || CONTENT.zh;
    return d[key] != null ? d[key] : (CONTENT.zh[key] != null ? CONTENT.zh[key] : key);
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Bars: set data-w, then grow on next frame (or instantly). */
  function growBars(root) {
    var bars = $all("[data-w]", root);
    if (!bars.length) return;
    var apply = function () {
      bars.forEach(function (b) {
        var prop = b.getAttribute("data-prop") || "width";
        b.style[prop] = b.getAttribute("data-w");
      });
    };
    // Flush layout so the CSS transition starts from the current width, then apply.
    void root.offsetWidth;
    apply();
  }
  function isRevealed(el) {
    var host = el.closest("[data-reveal]");
    return !host || host.classList.contains("is-visible");
  }

  /* ------------------------------------------------------------------ *
   * 4. Static text
   * ------------------------------------------------------------------ */
  function renderStatic() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = tr("docTitle");
    $all("[data-i18n]").forEach(function (el) {
      el.innerHTML = tr(el.getAttribute("data-i18n"));
    });
    $all(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang));
    });
  }

  /* ------------------------------------------------------------------ *
   * 5. Act 1 — playground
   * ------------------------------------------------------------------ */
  function factCard(n) {
    return '<div class="fact"><span class="fact-n">' + n + "</span>" + esc(tr("fact" + n)) + "</div>";
  }

  function renderPlayground(animate) {
    var mode = state.mode;
    $all("#pg-tabs .tab").forEach(function (b) {
      var on = b.getAttribute("data-mode") === mode;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });

    var html = "";
    if (mode === "serial") {
      html += '<div class="wrapper wrapper-serial">';
      for (var i = 1; i <= 3; i++) {
        html += '<div class="turn">' +
          '<div class="turn-call"><span class="mono">' + esc(tr("callWord")) + esc(tr("call" + i)) + "</span></div>" +
          '<div class="turn-ret"><span class="ret-word">' + esc(tr("returnWord")) + "</span>" + factCard(i) + "</div>" +
          "</div>";
      }
      html += "</div>";
    } else {
      html += '<div class="wrapper wrapper-' + mode + '">';
      if (mode === "receipt") {
        html += '<div class="receipt-line">' + esc(tr("receiptLine")) + "</div>";
      }
      html += '<div class="notes"><span class="notes-label mono">' + esc(tr("notesLabel")) + "</span>" +
        factCard(1) + factCard(2) + factCard(3) + "</div></div>";
    }
    html += '<div class="q-line mono">' + esc(tr("questionLine")) + "</div>";
    var prompt = $("#pg-prompt");
    prompt.innerHTML = html;

    var s = SIGNALS[mode];
    var sig = $("#pg-signals");
    sig.innerHTML =
      '<div class="sig sig-emerald"><div class="sig-top"><span>' + esc(tr("sigChecked")) + '</span><b>' + s.checked + '%</b></div>' +
      '<div class="sig-track"><span class="sig-fill" style="width:' + (sig.dataset.c || 0) + '%" data-w="' + s.checked + '%"></span></div></div>' +
      '<div class="sig sig-terra"><div class="sig-top"><span>' + esc(tr("sigHabit")) + '</span><b>' + s.habit + '%</b></div>' +
      '<div class="sig-track"><span class="sig-fill" style="width:' + (sig.dataset.h || 0) + '%" data-w="' + s.habit + '%"></span></div></div>' +
      '<p class="verdict verdict-' + s.tone + '">' + esc(tr("verdict_" + mode)) + "</p>";
    sig.dataset.c = s.checked;
    sig.dataset.h = s.habit;
    growBars(sig);

    var isAnswer = mode === "receipt";
    $("#pg-response").innerHTML =
      '<div class="bubble bubble-' + s.tone + '">' +
      '<span class="status status-' + s.tone + '">' + esc(tr("status_" + mode)) + "</span>" +
      '<p class="thought">' + esc(tr("thought_" + mode)) + "</p>" +
      '<div class="next"><span class="next-label">' + esc(tr(isAnswer ? "answerLabel" : "actionLabel")) + "</span>" +
      '<span class="next-chip ' + (isAnswer ? "chip-answer" : "chip-action mono") + '">' + esc(tr("action_" + mode)) + "</span></div>" +
      "</div>";

    if (animate && !reduceMotion) {
      [prompt, $("#pg-response")].forEach(function (el) {
        el.classList.remove("swap-in");
        void el.offsetWidth;
        el.classList.add("swap-in");
      });
    }
  }

  /* Act 1B */
  function renderFlip() {
    var html = '<div class="flip-axis"><span>' + esc(tr("flipLess")) + "</span><span>" + esc(tr("flipMore")) + "</span></div>";
    FLIP.forEach(function (m) {
      html += '<div class="flip-model"><span class="flip-name">' + esc(m.model) + "</span>";
      [["taskTool", m.tool], ["taskChat", m.chat]].forEach(function (r) {
        var v = r[1], pos = v > 0;
        var label = (pos ? "+" : "−") + Math.abs(v) + tr("ptsUnit");
        var w = (Math.abs(v) / 76 * 50).toFixed(1) + "%";
        html += '<div class="flip-row">' +
          '<span class="flip-task">' + esc(tr(r[0])) + "</span>" +
          '<div class="flip-track">' +
          '<span class="flip-zero"></span>' +
          '<span class="flip-bar ' + (pos ? "flip-pos" : "flip-neg") + '" data-w="' + w + '"></span>' +
          '<span class="flip-val ' + (pos ? "val-pos" : "val-neg") + '">' + esc(label) + "</span>" +
          "</div></div>";
      });
      html += "</div>";
    });
    var el = $("#flip");
    el.innerHTML = html;
    if (isRevealed(el)) growBars(el);
  }

  function renderDouble() {
    var nodes = [
      { key: "dblNode1", v: DOUBLE[0], tone: "amber", unit: "dblUnit" },
      { key: "dblNode2", v: DOUBLE[1], tone: "emerald", unit: "dblUnit" },
      { key: "dblNode3", v: DOUBLE[2], tone: "terra", unit: "dblUnit3" }
    ];
    var arrows = ["dblArrow1", "dblArrow2"];
    var html = "";
    nodes.forEach(function (n, i) {
      html += '<div class="dbl-node node-' + n.tone + '" style="--d:' + (i * 0.35) + 's">' +
        '<span class="dbl-label">' + esc(tr(n.key)) + "</span>" +
        '<span class="dbl-num"><b>' + n.v + "</b><small> / 120</small></span>" +
        '<span class="dbl-gauge"><span data-w="' + (n.v / 120 * 100).toFixed(1) + '%"></span></span>' +
        '<span class="dbl-unit">' + esc(tr(n.unit)) + "</span></div>";
      if (i < arrows.length) {
        html += '<div class="dbl-arrow" style="--d:' + (i * 0.35 + 0.18) + 's"><span>' + esc(tr(arrows[i])) + '</span><i aria-hidden="true">→</i></div>';
      }
    });
    var el = $("#dbl");
    el.innerHTML = html;
    if (isRevealed(el)) growBars(el);
  }

  /* ------------------------------------------------------------------ *
   * 6. Act 2 — execution race
   * ------------------------------------------------------------------ */
  function shownBlocks(lane, beat) { return Math.min(beat, lane.beats.length); }

  function blockHTML(lane, idx, pop) {
    var b = lane.beats[idx];
    var cls = "rblock rb-" + lane.tone + (pop ? " pop" : "");
    if (b === "done") {
      var txt = lane.timeouts ? tr("blockDoneSerial") : tr("blockDone");
      return '<span class="' + cls + ' rb-done"><i class="rb-n">' + (idx + 1) + "</i>" + esc(txt) + "</span>";
    }
    var icons = "";
    for (var k = 0; k < b; k++) icons += '<i class="call">🔍</i>';
    return '<span class="' + cls + '"><i class="rb-n">' + (idx + 1) + "</i>" + icons + "</span>";
  }

  function laneStatus(lane, beat) {
    var n = shownBlocks(lane, beat);
    if (n === 0) return { cls: "st-wait", text: tr("laneWaiting") };
    if (n >= lane.beats.length) return { cls: "st-done", text: tr("laneFinished") };
    var othersDone = LANES.some(function (l) { return l !== lane && shownBlocks(l, beat) >= l.beats.length; });
    if (othersDone) return { cls: "st-still", text: tr("laneStill") };
    return { cls: "st-run", text: "…" };
  }

  function buildLanes() {
    var html = "";
    LANES.forEach(function (lane) {
      html += '<div class="lane lane-' + lane.tone + '" data-lane="' + lane.id + '">' +
        '<div class="lane-head">' +
          '<span class="lane-name">' + esc(tr("lane_" + lane.id)) + "</span>" +
          '<span class="lane-ctx mono">' + esc(tr("ctx_" + lane.id)) + "</span>" +
          '<span class="lane-status"></span>' +
        "</div>" +
        '<div class="lane-body">' +
          '<div class="lane-track"><div class="blocks"></div></div>' +
          '<div class="lane-metrics">' +
            '<div class="metric m-rounds"><span class="m-label">' + esc(tr("mRounds")) + '</span><b class="m-val mono"></b></div>' +
            '<div class="metric m-cost"><span class="m-label">' + esc(tr("mCost")) + '</span><b class="m-val mono"></b>' +
              '<span class="meter"><span class="meter-fill"></span></span>' +
              '<small class="m-note">' + esc(tr("tokensNote").replace("{k}", lane.tokens)) + "</small></div>" +
            '<div class="metric m-acc"><span class="m-label">' + esc(tr("mAcc")) + '</span><b class="m-val mono"></b>' +
              '<small class="m-note m-to"></small></div>' +
          "</div>" +
        "</div></div>";
    });
    $("#lanes").innerHTML = html;
    updateRace(false);
  }

  function updateRace(popNew) {
    var beat = state.raceBeat;
    LANES.forEach(function (lane) {
      var root = $('[data-lane="' + lane.id + '"]');
      if (!root) return;
      var blocks = $(".blocks", root);
      var n = shownBlocks(lane, beat);
      var have = blocks.children.length;
      if (have > n) { blocks.innerHTML = ""; have = 0; }
      for (var i = have; i < n; i++) blocks.insertAdjacentHTML("beforeend", blockHTML(lane, i, popNew && !reduceMotion));

      var finished = n >= lane.beats.length;
      var frac = n / lane.beats.length;
      root.classList.toggle("is-finished", finished);
      root.classList.toggle("is-still", !finished && n > 0 && LANES.some(function (l) { return shownBlocks(l, beat) >= l.beats.length; }));

      var st = laneStatus(lane, beat);
      var stEl = $(".lane-status", root);
      stEl.className = "lane-status " + st.cls;
      stEl.textContent = st.text;

      var rv = $(".m-rounds .m-val", root);
      if (finished) {
        rv.innerHTML = esc(lane.rounds) + '<small class="unit">' + esc(tr("roundsSuffix")) + "</small>" +
          (lane.id === "serial" ? '<em class="x2">' + esc(tr("nearly2x")) + "</em>" : "");
      } else {
        rv.innerHTML = n === 0 ? "—" : n + '<small class="unit">' + esc(tr("roundsSuffix")) + "</small>";
      }
      var costNow = lane.cost * frac;
      $(".m-cost .m-val", root).textContent = n === 0 ? "—" : (finished ? lane.cost.toFixed(1) : costNow.toFixed(1)) + "×";
      $(".meter-fill", root).style.width = (costNow / COST_SCALE * 100).toFixed(1) + "%";
      $(".m-acc .m-val", root).textContent = finished ? lane.acc : "—";
      $(".m-to", root).textContent = finished ? tr(lane.timeouts ? "timeouts5" : "timeouts0") : "";
    });

    var btn = $("#race-play");
    btn.textContent = state.racing ? tr("raceRunning") : (state.racePlayed || state.raceBeat > 0 ? tr("raceReplay") : tr("racePlay"));
    btn.disabled = state.racing;
    $("#race").classList.toggle("is-done", state.raceBeat >= RACE_BEATS);
    $("#twist").classList.toggle("is-lit", state.raceBeat >= RACE_BEATS);
  }

  function playRace() {
    if (raceTimer) clearInterval(raceTimer);
    state.raceBeat = 0;
    state.racing = true;
    state.racePlayed = true;
    updateRace(false);
    raceTimer = setInterval(function () {
      state.raceBeat += 1;
      if (state.raceBeat >= RACE_BEATS) {
        state.raceBeat = RACE_BEATS;
        state.racing = false;
        clearInterval(raceTimer);
        raceTimer = null;
      }
      updateRace(true);
    }, reduceMotion ? 250 : BEAT_MS);
  }

  function renderCliff() {
    var html = "";
    CLIFF.forEach(function (c, i) {
      var w = (c.v / CLIFF_MAX * 100).toFixed(1) + "%";
      html += '<div class="cl-row cl-' + c.tone + '">' +
        '<span class="cl-label">' + esc(tr(c.key)) + "</span>" +
        '<div class="cl-track"><span class="cl-bar" data-w="' + w + '" style="transition-delay:' + (i * 60) + 'ms"></span>' +
        '<b class="cl-val mono">' + c.v.toFixed(1) + "</b>" +
        (c.tone === "terra" ? '<em class="cl-jump">' + esc(tr("cliffJump")) + "</em>" : "") +
        "</div></div>";
    });
    var el = $("#cliff-chart");
    el.innerHTML = html;
    if (state.cliffOpen) growBars(el);
  }

  function renderCliffToggle() {
    var btn = $("#cliff-toggle");
    btn.textContent = state.cliffOpen ? tr("cliffHide") : tr("cliffShow");
    btn.setAttribute("aria-expanded", String(state.cliffOpen));
    $("#cliff").hidden = !state.cliffOpen;
  }

  /* ------------------------------------------------------------------ *
   * 7. Act 3 — fixes
   * ------------------------------------------------------------------ */
  function hbar(label, value, total, tone, extra, isWinner) {
    var w = (value / total * 100).toFixed(1) + "%";
    return '<div class="hb hb-' + tone + (isWinner ? " is-winner" : "") + '">' +
      '<span class="hb-label">' + esc(label) + "</span>" +
      '<div class="hb-track"><span class="hb-fill" data-w="' + w + '"></span></div>' +
      '<span class="hb-val"><b>' + value + "</b><small> / " + total + "</small>" +
      (isWinner ? ' <em class="win">' + esc(tr("winner")) + "</em>" : "") + (extra || "") + "</span></div>";
  }

  function renderFix() {
    $all("#fix-tabs button").forEach(function (b) {
      var on = b.getAttribute("data-fix") === state.fix;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    var f = RECEIPT_FIX, html = "";
    if (state.fix === "receipt") {
      var icons = function (n, cls) {
        var s = "", dots = Math.round(n / 3);
        for (var i = 0; i < dots; i++) s += '<i class="' + cls + '" style="--i:' + i + '"></i>';
        return s;
      };
      html =
        '<h3 class="fix-title">' + esc(tr("fixATitle")) + "</h3>" +
        '<p class="card-sub">' + esc(tr("fixASub")) + "</p>" +
        '<div class="rf">' +
          '<div class="rf-row rf-before">' +
            '<span class="rf-label">' + esc(tr("fixARow1")) + "</span>" +
            '<div class="rf-meter"><span class="rf-fill" data-w="100%"></span></div>' +
            '<span class="rf-num"><b>' + f.before + "</b> " + esc(tr("fixASearches")) + "</span>" +
            '<div class="rf-dots">' + icons(f.before, "sd sd-amber") + "</div>" +
            '<span class="rf-score">' + esc(tr("fixAScore")) + " <b>" + f.scoreBefore + "</b> / " + f.total + "</span>" +
          "</div>" +
          '<div class="rf-receipt mono">' + esc(tr("receiptLine")) + "</div>" +
          '<div class="rf-row rf-after">' +
            '<span class="rf-label">' + esc(tr("fixARow2")) + "</span>" +
            '<div class="rf-meter"><span class="rf-fill" data-w="' + (f.after / f.before * 100).toFixed(1) + '%"></span></div>' +
            '<span class="rf-num"><b>' + f.after + "</b> " + esc(tr("fixASearches")) + ' <em class="drop">−89%</em></span>' +
            '<div class="rf-dots">' + icons(f.after, "sd sd-emerald") + "</div>" +
            '<span class="rf-score">' + esc(tr("fixAScore")) + " <b>" + f.scoreAfter + "</b> / " + f.total +
              ' <em class="eq">' + esc(tr("fixAEqual")) + '</em> <em class="eq">' + esc(tr("fixAZero")) + "</em></span>" +
          "</div>" +
        "</div>" +
        '<p class="note">' + esc(tr("fixANote")) + "</p>";
    } else {
      var models = state.surgeryModel === "both" ? ["nemo", "llama"] : [state.surgeryModel];
      html =
        '<h3 class="fix-title">' + esc(tr("fixBTitle")) + "</h3>" +
        '<p class="card-sub">' + esc(tr("fixBSub")) + "</p>" +
        '<div class="mswitch" role="group">' +
          ["nemo", "llama", "both"].map(function (m) {
            var label = m === "both" ? tr("modelBoth") : SURGERY[m].name;
            return '<button type="button" data-model="' + m + '" aria-pressed="' + (state.surgeryModel === m) + '" class="' + (state.surgeryModel === m ? "is-active" : "") + '">' + esc(label) + "</button>";
          }).join("") +
        "</div>" +
        '<div class="sg-grid' + (models.length > 1 ? " is-two" : "") + '">' +
          models.map(function (m) {
            var d = SURGERY[m];
            return '<div class="sg-model"><h4>' + esc(d.name) + "</h4>" +
              hbar(tr("armSerial"), d.serial, SURGERY_TOTAL, "terra") +
              hbar(tr("armSurgery"), d.surgery, SURGERY_TOTAL, "amber") +
              hbar(tr("armPlain"), d.plain, SURGERY_TOTAL, "emerald", "", true) +
              "</div>";
          }).join("") +
        "</div>" +
        '<p class="fix-cap">' + esc(tr("fixBCap")) + "</p>";
    }
    var el = $("#fix");
    el.innerHTML = html;
    if (!reduceMotion) { el.classList.remove("swap-in"); void el.offsetWidth; el.classList.add("swap-in"); }
    growBars(el);
  }

  /* ------------------------------------------------------------------ *
   * 8. Render all (state-preserving) + language
   * ------------------------------------------------------------------ */
  function renderAll() {
    renderStatic();
    renderPlayground(false);
    renderFlip();
    renderDouble();
    buildLanes();
    renderCliff();
    renderCliffToggle();
    renderFix();
  }

  function setLang(lang, push) {
    if (!CONTENT[lang] || lang === state.lang) return;
    state.lang = lang;
    try { localStorage.setItem("handoff-demo-lang", lang); } catch (e) { /* storage blocked */ }
    if (push) {
      try {
        var url = new URL(window.location.href);
        if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
        history.replaceState(null, "", url.toString());
      } catch (e) { /* file:// may block replaceState */ }
    }
    renderAll();
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "zh") return q;
    } catch (e) { /* ignore */ }
    try {
      var s = localStorage.getItem("handoff-demo-lang");
      if (s === "en" || s === "zh") return s;
    } catch (e) { /* ignore */ }
    return "zh";
  }

  /* ------------------------------------------------------------------ *
   * 9. Events & observers
   * ------------------------------------------------------------------ */
  function bind() {
    $all(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
    });

    $("#pg-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-mode]");
      if (!b || b.getAttribute("data-mode") === state.mode) return;
      state.mode = b.getAttribute("data-mode");
      renderPlayground(true);
    });
    $("#pg-tabs").addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var modes = ["plain", "receipt", "serial"];
      var i = modes.indexOf(state.mode) + (e.key === "ArrowRight" ? 1 : -1);
      state.mode = modes[(i + 3) % 3];
      renderPlayground(true);
      $('#pg-tabs [data-mode="' + state.mode + '"]').focus();
    });

    $("#race-play").addEventListener("click", playRace);

    $("#cliff-toggle").addEventListener("click", function () {
      state.cliffOpen = !state.cliffOpen;
      renderCliffToggle();
      if (state.cliffOpen) {
        $all(".cl-bar", $("#cliff-chart")).forEach(function (b) { b.style.width = "0"; });
        growBars($("#cliff-chart"));
      }
    });

    $("#fix-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-fix]");
      if (!b || b.getAttribute("data-fix") === state.fix) return;
      state.fix = b.getAttribute("data-fix");
      renderFix();
    });
    $("#fix").addEventListener("click", function (e) {
      var b = e.target.closest("[data-model]");
      if (!b || b.getAttribute("data-model") === state.surgeryModel) return;
      state.surgeryModel = b.getAttribute("data-model");
      renderFix();
    });

    // Scroll progress
    var bar = $("#progress-bar");
    var onScroll = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function observe() {
    var reveals = $all("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); growBars(el); });
      return;
    }

    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          growBars(en.target);
          revealIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.25 });
    reveals.forEach(function (el) { revealIO.observe(el); });

    var raceIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !state.racePlayed) {
          raceIO.disconnect();
          setTimeout(playRace, 350);
        }
      });
    }, { threshold: 0.45 });
    if (!reduceMotion) raceIO.observe($("#race"));

    // Scroll-spy
    var links = $all(".actnav a");
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-spy") === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $all("[data-act]").forEach(function (s) { spyIO.observe(s); });
    var hero = $("#hero");
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) links.forEach(function (a) { a.classList.remove("is-active"); });
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }

  function init() {
    if (reduceMotion) document.documentElement.classList.add("reduce-motion");
    state.lang = initialLang();
    renderAll();
    bind();
    observe();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
