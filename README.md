# 记忆交接悖论 · Memory Handoff Paradox

一个 2 分钟的互动演示：**检索到了正确记忆，AI 就会好好回答吗？**
A 2-minute interactive explainer: *the AI found the right memory — why does it still misbehave?*

## 打开方式 / How to open

- 离线：直接双击 `index.html`（`file://` 即可运行，零外部请求）。
  Offline: just open `index.html` in a browser — no server, no network requests.
- 右上角 **中文 / EN** 一键切换；`index.html?lang=en` 直接打开英文版。
  Use the **中文 / EN** toggle, or open `index.html?lang=en`.
- 在线 / Online: https://lxymol.github.io/memory-qa-demo/

## 页面结构 / Structure

1. **第一幕 · 交接悖论** — 同样 3 条记忆，换三种递法（纯文本 / 加回执 / 逐条工具历史），AI 反应完全不同。
   *Act 1* — same 3 facts, three handoff styles, opposite behavior.
2. **第二幕 · 真实赛跑** — 纯文本交接与逐条工具历史的执行赛跑动画：准确率相同、调用次数几乎一样，逐条历史却多跑近 2 倍轮次。
   *Act 2* — an animated execution race (plain text vs one-by-one tool history): same accuracy and nearly identical call count, yet nearly 2× the rounds.
3. **第三幕 · 如何破局** — 不用重训模型，加一行「已查回执」即可把多余重搜直降 89%。
   *Act 3* — no retraining needed: adding a single receipt line cuts redundant searches by 89%.

## 文件 / Files

| 文件 / File | 作用 / Role |
|---|---|
| `index.html` | 页面骨架 / page shell |
| `styles.css` | 暖纸色设计系统 / warm-paper design system |
| `app.js` | 双语文案、数值常量与全部交互 / bilingual copy, display constants, interactions |

纯静态，无构建步骤，无外部字体、脚本或 CDN。
Pure static: no build step, no external fonts, scripts or CDNs.

## 更新线上页面 / Publishing

线上页面托管于公开仓库 `lxymol/memory-qa-demo`（`main` 分支根目录，保留 `.nojekyll`）。
将本目录的 `index.html`、`styles.css`、`app.js`、`README.md` 复制到该仓库根目录后提交推送即可。

The live page is served from the root of `lxymol/memory-qa-demo` (`main`, keep `.nojekyll`).
Copy these four files to that repo's root, commit and push.

## 数据说明 / Data note

页内数字均为真实可控评测结果的四舍五入展示值；「京都参会」为原创教学情景。
All numbers are rounded display values from controlled evaluations; the Kyoto trip is an original synthetic example.
