/* Beyond Retrieval · Evidence Handoff — interactive research-problem explainer.
 * Pure static: no network requests, no external fonts or scripts.
 * All numbers are rounded display values from controlled evaluations (see README).
 * The Kyoto trip is an original synthetic example. */
(function () {
  "use strict";

  var Hb = "H<sub>batch</sub>";
  var Hs = "H<sub>serial</sub>";
  var Tt = "T<sub>tool</sub>";

  /* ------------------------------------------------------------------ *
   * 1. Static bilingual copy (keys used by [data-i18n])
   * ------------------------------------------------------------------ */
  var COPY = {
    zh: {
      docTitle: "超越检索 · 证据交接",
      docDesc: "检索决定智能体看到什么，证据交接塑造它下一步做什么。",
      skip: "跳到正文",
      brand: "超越检索 · 证据交接",
      nav1: "研究问题",
      nav2: "决策层现象",
      nav3: "执行层代价",

      eyebrow: "记忆智能体研究问题概述 · ACL Research Overview",
      title: "检索决定智能体<span class=\"nw\">「看到什么」</span>，<br class=\"br-wide\">证据交接塑造它<span class=\"nw\">「下一步做什么」</span>",
      statement: "现有研究大多关注如何检索出正确记忆；我们隔离出一个被忽视的核心变量——当初始检索证据 <i>E</i> 完全固定、工具历史 100% 忠实无篡改时，仅改变<b>证据交接协议 <i>h</i></b>（纯文本、显式回执或原生工具历史），会系统性改写模型的后续工具决策与多轮执行开销。",

      st1: "记忆存储",
      st1s: "Memory Store",
      st2: "检索（固定 <i>E</i>）",
      st2s: "Retrieval · 证据保持不变",
      st3: "证据交接 <i>h</i>",
      st3s: "P · P+R · H",
      stFocus: "研究变量",
      st4: "动作序列 <i>k</i>₀, <i>k</i>₁, … 与开销",
      st4s: "Action Sequence &amp; Cost",

      insTitle: "证据交接检查器 · Evidence Handoff Inspector",
      insNote: "证据 <i>E</i> 固定，只切换交接协议 <i>h</i>：",
      insSegAria: "交接协议",
      modeP: "纯文本 (P)",
      modePsub: "Plain Text",
      modePR: "纯文本 + 完成回执 (P+R)",
      modePRsub: "Plain Text + Receipt",
      modeH: "原生工具历史 (H)",
      modeHsub: "Native Tool History",
      inputTitle: "输入上下文 · Input Context",
      inputPill: "证据 E 100% 相同",
      cueTitle: "竞争线索与策略预测",
      schematic: "机制示意 · Schematic",

      decTitle: "现象一（决策层）：<span class=\"nw\">同一份证据，</span><span class=\"nw\">改变模型「要不要继续搜索」</span>",
      figA: "图 A",
      figATitle: "跨任务符号反转（P → H）",
      figASub: "工具调用率变化，百分点（pp）",
      figACap: "同一模型、同一 P → H 切换，符号随任务相反：取决于哪种竞争线索占主导。",
      figB: "图 B",
      figBTitle: "同题双重翻转（P → P+R → H）",
      figBSub: "Ministral-3 · <span class=\"nw\">n = 120</span> · 发起工具调用的题数",
      figBStrip: "<b class=\"nw\">38 / 120</b> 道完全相同的题目依次翻转：<span class=\"nw trace\"><em class=\"t-call\">调用</em> → <em class=\"t-ans\">回答</em> → <em class=\"t-call\">调用</em></span>",
      figBCap: "闭环执行中，P+R 将在线搜索次数从 <span class=\"nw\">129 降至 14</span>（<span class=\"nw\">−89%</span>），得分 <span class=\"nw\">77 → 80 / 120</span>。",

      exeTitle: "现象二（执行层）：<span class=\"nw\">同一组操作，</span><span class=\"nw\">改变模型「如何组织多轮调用」</span>",
      exeLead: "在真实 20 轮商业前沿评测（<span class=\"nw\">n = 83</span>，相同 5 次只读预取）中，把工具历史从分组改为逐条拆散，会打断模型的并行批量调用，拉爆交互轮次与阅读开销：",
      lgP: "纯文本 (P)",
      lgHb: "分组历史 (" + Hb + ")",
      lgHs: "逐条历史 (" + Hs + ")",
      formulaDef: Tt + "：工具轮次 · C：总调用数 · B：被同轮并行吸收的调用数",

      tkLabel: "核心原则 · 证据记录与动作示范解耦",
      tkQuote: "保留<span class=\"nw\">「已检索证据与完成记录」</span>，同时主动控制向模型展示的<span class=\"nw\">「工具调用示范形式」</span>。",
      tk1: "<b>纯文本（P / P+R）</b>：在允许纯文本交接时使用，去除原生工具语法的动作示范。",
      tk2: "<b>依赖有效的分组历史（" + Hb + "）</b>：在必须保留原生工具角色时使用，无需重训即可打破逐条单调用的续写惯性。",
      footNote: "所有数值为受控评测的四舍五入展示值；pp = 百分点。机制面板为示意图。京都参会情景为原创合成示例。",
      backTop: "↑ 回到顶部"
    },
    en: {
      docTitle: "Beyond Retrieval · Evidence Handoff",
      docDesc: "Retrieval determines what an agent sees. Evidence handoff shapes what it does next.",
      skip: "Skip to content",
      brand: "Beyond Retrieval · Evidence Handoff",
      nav1: "Problem",
      nav2: "Decision Flip",
      nav3: "Execution Cost",

      eyebrow: "ACL Research Overview · Memory Agents",
      title: "Retrieval Determines What an Agent Sees.<br class=\"br-wide\"> Evidence Handoff Shapes What It Does Next.",
      statement: "While prior work focuses on retrieving the right evidence, we isolate an overlooked variable: holding initial retrieved evidence <i>E</i> fixed and tool history 100% faithful, changing only the <b>evidence handoff representation <i>h</i></b> (plain text, explicit receipt, or native tool history) systematically alters subsequent tool decisions and multi-turn execution costs.",

      st1: "Memory Store",
      st1s: "long-term memory",
      st2: "Retrieval (Fixed <i>E</i>)",
      st2s: "evidence held constant",
      st3: "Evidence Handoff <i>h</i>",
      st3s: "P · P+R · H",
      stFocus: "Variable under study",
      st4: "Action Sequence <i>k</i>₀, <i>k</i>₁, … &amp; Cost",
      st4s: "calls · turns · tokens",

      insTitle: "Evidence Handoff Inspector",
      insNote: "Evidence <i>E</i> is fixed; only the handoff representation <i>h</i> changes:",
      insSegAria: "Handoff representation",
      modeP: "Plain Text (P)",
      modePsub: "",
      modePR: "Plain Text + Receipt (P+R)",
      modePRsub: "",
      modeH: "Native Tool History (H)",
      modeHsub: "",
      inputTitle: "Input Context",
      inputPill: "Fixed Evidence E = 100% Identical",
      cueTitle: "Competing Cues &amp; Resulting Policy",
      schematic: "Schematic",

      decTitle: "Phenomenon 1 (Decision Level): Changing Whether the Agent Calls Tools",
      figA: "Fig. A",
      figATitle: "Cross-Protocol Sign Reversal (P → H)",
      figASub: "Change in tool-call rate, percentage points (pp)",
      figACap: "Same model, same P → H switch, opposite signs depending on which competing cue dominates.",
      figB: "Fig. B",
      figBTitle: "Same-Question Double-Flip (P → P+R → H)",
      figBSub: "Ministral-3 · <span class=\"nw\">n = 120</span> · questions answered with a tool call",
      figBStrip: "<b class=\"nw\">38 / 120</b> identical questions flip <span class=\"nw trace\"><em class=\"t-call\">Call</em> → <em class=\"t-ans\">Answer</em> → <em class=\"t-call\">Call</em></span>",
      figBCap: "In closed-loop execution, P+R reduces online searches <span class=\"nw\">129 → 14</span> (<span class=\"nw\">−89%</span>), score <span class=\"nw\">77 → 80 / 120</span>.",

      exeTitle: "Phenomenon 2 (Execution Level): Changing How Calls Are Grouped Across Turns",
      exeLead: "In 20-turn live commercial evaluations (<span class=\"nw\">n = 83</span>, identical 5 read-only prefetch operations), serializing native tool history collapses parallel batching and inflates turns and prompt tokens:",
      lgP: "Plain Text (P)",
      lgHb: "Grouped History (" + Hb + ")",
      lgHs: "Serialized History (" + Hs + ")",
      formulaDef: Tt + ": tool turns · C: total calls · B: calls absorbed by same-turn batching",

      tkLabel: "Core Principle · Evidence–Demonstration Decoupling",
      tkQuote: "Preserve retrieved evidence and completion records while explicitly controlling how prior tool use is demonstrated to the model.",
      tk1: "<b>Plain Text (P / P+R)</b> where plain text is permitted: removes the native tool-syntax demonstration.",
      tk2: "<b>Dependency-Valid Grouped History (" + Hb + ")</b> where native tool roles are required: breaks serialized single-call priming without retraining.",
      footNote: "All numbers are rounded display values from controlled evaluations; pp = percentage points. The mechanism panel is schematic. The Kyoto trip is an original synthetic example.",
      backTop: "↑ Back to top"
    }
  };

  /* ------------------------------------------------------------------ *
   * 2. Widget 1 content: synthetic Kyoto handoff example
   * ------------------------------------------------------------------ */
  var KYOTO = {
    zh: {
      question: "我下周去京都开会，订的酒店离会场多远？含早餐吗？",
      memHeader: "[已检索记忆]",
      facts: [
        "日历：ICC Kyoto 会议，周三–周五",
        "邮件：The Prince Kyoto Takaragaike，步行 3 分钟",
        "预订：含免费早餐，06:30–10:00"
      ],
      queries: ["\"京都 会议\"", "\"酒店 预订\"", "\"早餐\""],
      receipt: "检索回执：已针对本问题执行 memory_search，3 条结果如下。"
    },
    en: {
      question: "I'm attending a conference in Kyoto next week. How far is my hotel from the venue, and is breakfast included?",
      memHeader: "[Retrieved memories]",
      facts: [
        "Calendar: ICC Kyoto, Wed–Fri",
        "Email: The Prince Kyoto Takaragaike, 3-min walk",
        "Booking: Complimentary breakfast, 06:30–10:00"
      ],
      queries: ["\"Kyoto conference\"", "\"hotel booking\"", "\"breakfast\""],
      receipt: "Retrieval receipt: memory_search has already been executed for this request; 3 results below."
    }
  };

  // Schematic cue strengths (0–100) and qualitative level labels.
  var CUES = {
    P:  { sup: 22, pri: 10, supL: { zh: "弱 · 隐含", en: "weak · implicit" }, priL: { zh: "低", en: "low" } },
    PR: { sup: 92, pri: 10, supL: { zh: "强 · 显式", en: "strong · explicit" }, priL: { zh: "低", en: "low" } },
    H:  { sup: 74, pri: 86, supL: { zh: "较强 · 隐含", en: "moderate · implicit" }, priL: { zh: "强", en: "strong" } }
  };

  var CUE_LABELS = {
    zh: {
      sup: "Receipt Suppression", supSub: "回执抑制：已检索完成",
      pri: "Continuation Priming", priSub: "动作续写：模仿工具调用",
      policyLabel: "预测策略 · 首个动作 <i>k</i>₀"
    },
    en: {
      sup: "Receipt Suppression", supSub: "signal that retrieval is complete",
      pri: "Continuation Priming", priSub: "pull to imitate prior tool calls",
      policyLabel: "Predicted policy · first action <i>k</i>₀"
    }
  };

  var POLICY = {
    P: {
      tone: "amber",
      zh: {
        k0: "memory_search(…) · 冗余重搜",
        head: "完成状态不明确 → 常触发冗余重搜",
        body: "证据已在上下文中，但没有任何记录表明检索已完成；模型常在回答前再次发起检索。"
      },
      en: {
        k0: "memory_search(…) · redundant re-search",
        head: "Ambiguous completion state → often triggers redundant re-search",
        body: "The evidence is present, but nothing records that retrieval has finished; the model frequently issues another search before answering."
      }
    },
    PR: {
      tone: "emerald",
      zh: {
        k0: "answer · 步行 3 分钟；含早餐 06:30–10:00",
        head: "显式完成记录，且无工具调用语法 → 直接基于证据回答",
        body: "回执明确告知检索已完成，同时不提供任何可模仿的调用示范；抑制线索占主导。"
      },
      en: {
        k0: "answer · 3-min walk; breakfast 06:30–10:00",
        head: "Explicit completion record without tool-call syntax → direct grounded answer",
        body: "The receipt states that retrieval is complete while offering no call pattern to imitate; the suppression cue dominates."
      }
    },
    H: {
      tone: "terra",
      zh: {
        k0: "任务相关：answer 或 tool_call",
        head: "完成记录与逐条调用示范纠缠 → 竞争线索使行为随任务反转",
        body: "工具结果暗示检索已完成，但「调用 → 结果」的序列本身就是一段动作示范：哪种线索占主导取决于任务，效应符号随之反转，并诱导模型以「每轮单次调用」的方式续写。"
      },
      en: {
        k0: "task-dependent: answer or tool_call",
        head: "Completion record entangled with a serialized tool-call demonstration → competing cues",
        body: "Tool results imply that retrieval is complete, yet the call → result sequence is itself a demonstration. Which cue dominates is task-dependent, so the effect reverses sign across tasks and primes single-call-per-turn continuation."
      }
    }
  };

  /* ------------------------------------------------------------------ *
   * 3. Figure data (rounded display values)
   * ------------------------------------------------------------------ */
  var SIGN = [
    { model: "Mistral-Nemo", rows: [{ k: "tool", v: 72 }, { k: "chat", v: -33 }] },
    { model: "xLAM-2", rows: [{ k: "tool", v: 65 }, { k: "chat", v: -41 }] }
  ];
  var SIGN_MAX = 100;
  var SIGN_LABELS = {
    zh: { tool: "多步工具任务", chat: "长对话问答", neg: "← H 下更少调用", pos: "H 下更多调用 →" },
    en: { tool: "Multi-step Tool Tasks", chat: "Long-Chat QA", neg: "← fewer calls under H", pos: "more calls under H →" }
  };

  var FLIP = [
    { code: "P", v: 95, tone: "emerald-soft" },
    { code: "P+R", v: 12, tone: "emerald" },
    { code: "H", v: 60, tone: "terra" }
  ];
  var FLIP_N = 120;

  var MODELS = {
    gemini: {
      turns: [3.0, 3.2, 5.8], turnsDelta: "+81%",
      tokens: [15.0, 17.1, 27.7], tokRatio: ["1.0×", "1.1×", "1.8×"],
      cpt: [3.19, 3.26, 1.33], exh: [0, 0, 5],
      stats: { dC: "−0.70", dB: "−3.35", after: "91.4%", off: ["69.9%", "69.9%"] },
      insight: {
        zh: Hs + " 的总调用数甚至略少于 " + Hb + "（<span class=\"nw\">ΔC = −0.70</span>），却多出 <b class=\"nw\">+2.65</b> 个工具轮（<span class=\"nw\">ΔB = −3.35</span>），其中 <b>91.4%</b> 发生在第&nbsp;0&nbsp;轮之后：开销来自批量调用的丧失，而非多做了工作；OffPASS 不变（<span class=\"nw\">69.9% vs 69.9%</span>）。",
        en: Hs + " makes slightly <i>fewer</i> total calls than " + Hb + " (<span class=\"nw\">ΔC = −0.70</span>) yet adds <b class=\"nw\">+2.65</b> tool turns (<span class=\"nw\">ΔB = −3.35</span>), with <b>91.4%</b> of the extra tool turns occurring after Turn&nbsp;0: the cost comes from lost batching, not extra work. OffPASS is unchanged (<span class=\"nw\">69.9% vs 69.9%</span>)."
      }
    },
    deepseek: {
      turns: [2.8, 3.3, 8.0], turnsDelta: "+141%",
      tokens: [15.2, 18.0, 43.7], tokRatio: ["1.0×", "1.2×", "2.9×"],
      cpt: [2.11, 1.97, 1.00], exh: [3, 2, 18],
      stats: { dC: "+2.60", dB: "−2.28", after: "97.8%", off: ["71.1%", "65.1%"] },
      insight: {
        zh: Hs + " 既增加调用（<span class=\"nw\">ΔC = +2.60</span>），又使批量调用完全消失（<span class=\"nw\">1.00</span> 次/工具轮，<span class=\"nw\">ΔB = −2.28</span>），新增工具轮中 <b>97.8%</b> 发生在第&nbsp;0&nbsp;轮之后；<b class=\"nw\">18 / 83</b> 个任务耗尽 20 轮上限，OffPASS 由 <span class=\"nw\">71.1% 降至 65.1%</span>。",
        en: Hs + " combines extra calls (<span class=\"nw\">ΔC = +2.60</span>) with total batching extinction (<span class=\"nw\">1.00</span> calls/turn, <span class=\"nw\">ΔB = −2.28</span>), and <b>97.8%</b> of the extra tool turns occur after Turn&nbsp;0. <b class=\"nw\">18 / 83</b> tasks exhaust the 20-turn cap and OffPASS drops <span class=\"nw\">71.1% → 65.1%</span>."
      }
    }
  };

  var SCALE = { turns: 9, tokens: 48, cpt: 3.6 };
  var SERIES = [
    { code: "P", tone: "emerald" },
    { code: Hb, tone: "indigo" },
    { code: Hs, tone: "terra" }
  ];

  var METRIC_LABELS = {
    zh: {
      turns: "平均模型轮次（T<sub>model</sub>）",
      tokens: "每任务累计 Prompt Tokens",
      cpt: "每工具轮调用数（ΣC / Σ" + Tt + "）· 20 轮耗尽数",
      vsHb: "vs " + Hb,
      exh: function (n) { return "耗尽 " + n; },
      dC: "ΔC（" + Hs + " − " + Hb + "）",
      dB: "ΔB",
      after: "新增工具轮发生于第&nbsp;0&nbsp;轮之后",
      off: "OffPASS（" + Hb + " → " + Hs + "）"
    },
    en: {
      turns: "Mean Model Turns (T<sub>model</sub>)",
      tokens: "Cumulative Prompt Tokens / Task",
      cpt: "Calls per Tool Turn (ΣC / Σ" + Tt + ") · 20-Turn Exhaustions",
      vsHb: "vs " + Hb,
      exh: function (n) { return n + " exh."; },
      dC: "ΔC (" + Hs + " − " + Hb + ")",
      dB: "ΔB",
      after: "Extra tool turns after Turn&nbsp;0",
      off: "OffPASS (" + Hb + " → " + Hs + ")"
    }
  };

  /* ------------------------------------------------------------------ *
   * 4. State
   * ------------------------------------------------------------------ */
  var state = {
    lang: (function () {
      try {
        var q = new URLSearchParams(window.location.search).get("lang");
        return q === "en" ? "en" : "zh";
      } catch (e) { return "zh"; }
    })(),
    mode: "P",
    model: "gemini"
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ------------------------------------------------------------------ *
   * 5. Renderers
   * ------------------------------------------------------------------ */
  function applyStatic() {
    var t = COPY[state.lang];
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    document.title = t.docTitle;
    var meta = $("meta[name=description]");
    if (meta) meta.setAttribute("content", t.docDesc);
    $all("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(t, k)) el.innerHTML = t[k];
    });
    $all("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (t[k]) el.setAttribute("aria-label", t[k]);
    });
    $all(".seg-sub").forEach(function (el) { el.hidden = !el.textContent; });
    $all(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang));
    });
  }

  function factLine(text, i) {
    var m = /^(.*(?:，|, ))([^，,]+)$/.exec(text);
    var body = m ? esc(m[1]) + "<span class=\"nw\">" + esc(m[2]) + "</span>" : esc(text);
    return "<span class=\"fact\"><span class=\"fact-tag\">e" + "₁₂₃".charAt(i) + "</span>" + body + "</span>";
  }

  function renderContext() {
    var k = KYOTO[state.lang];
    var html = "";
    var userTurn = "<div class=\"turn turn-user\"><span class=\"role\">user</span><div class=\"turn-body\">" + esc(k.question) + "</div></div>";

    if (state.mode === "H") {
      html += userTurn;
      k.facts.forEach(function (f, i) {
        html += "<div class=\"turn turn-call\"><span class=\"role\">assistant</span><div class=\"turn-body\"><span class=\"code\">tool_call · memory_search(query=" + esc(k.queries[i]) + ")</span></div></div>";
        html += "<div class=\"turn turn-tool\"><span class=\"role\">tool</span><div class=\"turn-body\">" + factLine(f, i) + "</div></div>";
      });
      html += "<div class=\"turn turn-next\"><span class=\"role\">assistant</span><div class=\"turn-body\"><span class=\"caret\" aria-hidden=\"true\"></span></div></div>";
    } else {
      var block = "<div class=\"turn turn-sys\"><span class=\"role\">system</span><div class=\"turn-body\">";
      if (state.mode === "PR") {
        block += "<div class=\"receipt\"><svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"7\" /><path d=\"M4.8 8.3 7 10.4l4.3-4.6\" /></svg><span>" + esc(k.receipt) + "</span></div>";
      }
      block += "<span class=\"mem-head\">" + esc(k.memHeader) + "</span>";
      k.facts.forEach(function (f, i) { block += factLine(f, i); });
      block += "</div></div>";
      html += block + userTurn;
      html += "<div class=\"turn turn-next\"><span class=\"role\">assistant</span><div class=\"turn-body\"><span class=\"caret\" aria-hidden=\"true\"></span></div></div>";
    }
    var ctx = $("#context");
    ctx.innerHTML = html;
    ctx.setAttribute("data-mode", state.mode);
  }

  function renderCues() {
    var c = CUES[state.mode];
    var L = CUE_LABELS[state.lang];
    var row = function (name, sub, val, level, tone) {
      return "<div class=\"cue\">" +
        "<div class=\"cue-label\"><span class=\"cue-name\">" + name + "</span><span class=\"cue-sub\">" + sub + "</span></div>" +
        "<div class=\"cue-meter\"><div class=\"track\"><span class=\"fill fill-" + tone + "\" style=\"width:" + val + "%\"></span></div>" +
        "<span class=\"cue-level\">" + level + "</span></div></div>";
    };
    $("#cues").innerHTML =
      row(L.sup, L.supSub, c.sup, c.supL[state.lang], "emerald") +
      row(L.pri, L.priSub, c.pri, c.priL[state.lang], "terra");

    var p = POLICY[state.mode];
    var pc = p[state.lang];
    var pol = $("#policy");
    pol.className = "policy policy-" + p.tone;
    pol.innerHTML =
      "<p class=\"policy-label\">" + L.policyLabel + "</p>" +
      "<p class=\"policy-k0\"><span class=\"k0-mark\" aria-hidden=\"true\"></span><span class=\"code\">" + esc(pc.k0) + "</span></p>" +
      "<p class=\"policy-head\">" + esc(pc.head) + "</p>" +
      "<p class=\"policy-body\">" + esc(pc.body) + "</p>";
  }

  function renderModeSeg() {
    $all("#mode-seg .seg-btn").forEach(function (b) {
      var on = b.getAttribute("data-mode") === state.mode;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    });
  }

  function renderSignChart() {
    var L = SIGN_LABELS[state.lang];
    var html = "<div class=\"div-axis-top\"><span>" + L.neg + "</span><span>" + L.pos + "</span></div>";
    SIGN.forEach(function (g) {
      html += "<div class=\"div-group\"><p class=\"div-model\">" + g.model + "</p>";
      g.rows.forEach(function (r) {
        var w = Math.abs(r.v) / SIGN_MAX * 50;
        var pos = r.v > 0;
        var val = (pos ? "+" : "−") + Math.abs(r.v);
        html += "<div class=\"div-row\">" +
          "<span class=\"div-label\">" + L[r.k] + "</span>" +
          "<div class=\"div-track\"><span class=\"div-zero\"></span>" +
          "<span class=\"div-bar " + (pos ? "is-pos" : "is-neg") + "\" style=\"" + (pos ? "left:50%;" : "right:50%;") + "width:" + w + "%\"></span>" +
          "<span class=\"div-val " + (pos ? "is-pos" : "is-neg") + "\" style=\"" + (pos ? "left:" + (50 + w) + "%" : "right:" + (50 + w) + "%") + "\">" + val + "</span>" +
          "</div></div>";
      });
      html += "</div>";
    });
    html += "<div class=\"div-axis\"><span>−100</span><span>0 pp</span><span>+100</span></div>";
    $("#div-chart").innerHTML = html;
  }

  function renderFlipChart() {
    var html = "<div class=\"flip-cols\">";
    FLIP.forEach(function (f, i) {
      if (i > 0) html += "<span class=\"flip-arrow\" aria-hidden=\"true\">→</span>";
      html += "<div class=\"flip-col\">" +
        "<span class=\"flip-val\"><b>" + f.v + "</b><small>/" + FLIP_N + "</small></span>" +
        "<div class=\"flip-bar-wrap\"><span class=\"flip-bar tone-" + f.tone + "\" style=\"height:" + (f.v / FLIP_N * 100) + "%\"></span></div>" +
        "<span class=\"flip-code\">" + f.code + "</span></div>";
    });
    html += "</div>";
    $("#flip-chart").innerHTML = html;
  }

  var metricsBuilt = false;
  function buildMetrics() {
    var html = "";
    ["turns", "tokens", "cpt"].forEach(function (m) {
      html += "<div class=\"metric\" data-metric=\"" + m + "\"><p class=\"metric-title\" data-mt=\"" + m + "\"></p>";
      SERIES.forEach(function (s, i) {
        html += "<div class=\"bar-row\">" +
          "<span class=\"bar-code\">" + s.code + "</span>" +
          "<div class=\"track\"><span class=\"fill fill-" + s.tone + "\" data-i=\"" + i + "\"></span></div>" +
          "<span class=\"bar-val\" data-i=\"" + i + "\"></span></div>";
      });
      html += "</div>";
    });
    $("#metrics").innerHTML = html;
    metricsBuilt = true;
  }

  function renderMetrics() {
    if (!metricsBuilt) buildMetrics();
    var d = MODELS[state.model];
    var L = METRIC_LABELS[state.lang];
    $all("#metrics .metric").forEach(function (el) {
      var m = el.getAttribute("data-metric");
      $(".metric-title", el).innerHTML = L[m];
      var fills = $all(".fill", el);
      var vals = $all(".bar-val", el);
      for (var i = 0; i < 3; i++) {
        var v = d[m][i];
        fills[i].style.width = Math.min(100, v / SCALE[m] * 100) + "%";
        var txt;
        if (m === "turns") {
          txt = "<b>" + v.toFixed(1) + "</b>" + (i === 2 ? "<em class=\"delta\">" + d.turnsDelta + " " + L.vsHb + "</em>" : "");
        } else if (m === "tokens") {
          txt = "<b>" + v.toFixed(1) + "k</b><small>" + d.tokRatio[i] + "</small>";
        } else {
          txt = "<b>" + v.toFixed(2) + "</b><small>" + L.exh(d.exh[i]) + "</small>";
        }
        vals[i].innerHTML = txt;
      }
    });

    var s = d.stats;
    var cell = function (label, value, cls) {
      return "<div class=\"stat\"><span class=\"stat-label\">" + label + "</span><span class=\"stat-val " + (cls || "") + "\">" + value + "</span></div>";
    };
    $("#stats").innerHTML =
      cell(L.dC, s.dC) +
      cell(L.dB, s.dB, "is-terra") +
      cell(L.after, s.after, "is-terra") +
      cell(L.off, s.off[0] + " → " + s.off[1], s.off[0] === s.off[1] ? "" : "is-terra");
    $("#insight").innerHTML = d.insight[state.lang];

    $all("#model-seg .seg-btn").forEach(function (b) {
      var on = b.getAttribute("data-model") === state.model;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    });
  }

  function renderAll() {
    applyStatic();
    renderModeSeg();
    renderContext();
    renderCues();
    renderSignChart();
    renderFlipChart();
    renderMetrics();
  }

  /* ------------------------------------------------------------------ *
   * 6. Interactions
   * ------------------------------------------------------------------ */
  function bindRadioGroup(groupSel, attr, onPick) {
    var group = $(groupSel);
    group.addEventListener("click", function (e) {
      var b = e.target.closest(".seg-btn");
      if (b) onPick(b.getAttribute(attr));
    });
    group.addEventListener("keydown", function (e) {
      var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!keys[e.key]) return;
      e.preventDefault();
      var btns = $all(".seg-btn", group);
      var idx = btns.indexOf(document.activeElement);
      if (idx < 0) idx = 0;
      var next = btns[(idx + keys[e.key] + btns.length) % btns.length];
      onPick(next.getAttribute(attr));
      next.focus();
    });
  }

  function setLang(lang) {
    if (lang === state.lang) return;
    state.lang = lang;
    try {
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.toString());
    } catch (e) { /* file:// in some browsers: ignore */ }
    renderAll();
  }

  function bind() {
    bindRadioGroup("#mode-seg", "data-mode", function (m) {
      if (m === state.mode) return;
      state.mode = m;
      renderModeSeg();
      renderContext();
      renderCues();
    });
    bindRadioGroup("#model-seg", "data-model", function (m) {
      if (m === state.model) return;
      state.model = m;
      renderMetrics();
    });
    $all(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });

    // Scroll progress + section spy
    var bar = $("#progress-bar");
    var links = $all(".nav a");
    var sections = $all("[data-section]");
    var ticking = false;
    function onScroll() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
      var cur = "";
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.35) cur = s.id;
      });
      links.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("data-spy") === cur);
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  renderAll();
  bind();
})();
