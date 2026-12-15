# 超越检索 · 证据交接 / Beyond Retrieval · Evidence Handoff

一页式研究问题图解：**检索决定智能体「看到什么」，证据交接塑造它「下一步做什么」。**
A single-page research-problem explainer: *retrieval determines what an agent sees; evidence handoff shapes what it does next.*

## 打开方式 / How to open

- 离线：直接双击 `index.html`（`file://` 即可运行，零外部请求）。
  Offline: open `index.html` directly; no server and no network requests.
- 右上角 `中文 | EN` 即时切换（保留当前交互状态）；`index.html?lang=en` 直接打开英文版。
  Use the `中文 | EN` toggle (interactive state is preserved), or open `index.html?lang=en`.
- 在线 / Online: https://lxymol.github.io/memory-qa-demo/

## 页面结构 / Structure

1. **研究问题 / Problem** — 四阶段流程（记忆存储 → 检索（固定 E）→ **证据交接 h** → 动作序列与开销），以及交互组件「证据交接检查器」：同一组京都参会证据 E 以 `P` / `P+R` / `H` 三种协议交接，对比 Receipt Suppression 与 Continuation Priming 两种竞争线索及预测策略（机制示意）。
   Four-stage pipeline and the *Evidence Handoff Inspector*: identical evidence E handed off as `P`, `P+R` or `H`, with the two competing cues and the predicted policy (schematic).
2. **决策层现象 / Decision Flip** — 图 A：跨任务符号反转（P → H，Mistral-Nemo、xLAM-2）；图 B：同题双重翻转（P → P+R → H，Ministral-3，n = 120）。
   Fig. A: cross-task sign reversal under P → H; Fig. B: same-question double flip.
3. **执行层代价 / Execution Cost** — 交互组件：`Gemini-4-Carbon | DeepSeek-Flash` 模型切换，静态条形图对比 `P` / `H_batch` / `H_serial` 的模型轮次、累计 Prompt Tokens、每工具轮调用数与 20 轮耗尽数，并给出 `T_tool = C − B` 分解。
   Model switcher with static bar comparison of turns, prompt tokens and calls per tool turn, plus the `T_tool = C − B` decomposition.
4. **核心原则 / Core principle** — 证据记录与动作示范解耦。
   Evidence–demonstration decoupling.

## 文件 / Files

| 文件 / File | 作用 / Role |
|---|---|
| `index.html` | 页面骨架 / page shell |
| `styles.css` | 版式与配色（系统字体）/ layout and palette (system fonts) |
| `app.js` | 双语文案、展示数值与两个交互组件 / bilingual copy, display values, the two widgets |

纯静态，无构建步骤，无外部字体、脚本或 CDN。
Pure static: no build step, no external fonts, scripts or CDNs.

## 更新线上页面 / Publishing

线上页面托管于公开仓库 `lxymol/memory-qa-demo`（`main` 分支根目录，保留 `.nojekyll`）。将本目录的四个文件复制到该仓库根目录后提交推送即可。
The live page is served from the root of `lxymol/memory-qa-demo` (`main`, keep `.nojekyll`). Copy these four files to that repo's root, commit and push.

## 数据说明 / Data note

页内数字均为受控评测结果的四舍五入展示值；机制面板为示意图；京都参会情景为原创合成示例。
All numbers are rounded display values from controlled evaluations; the mechanism panel is schematic; the Kyoto trip is an original synthetic example.
