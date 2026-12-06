# Genesis Launch Kit · 创世纪发布材料包

Owner / 所有者: Andrew Lam — https://github.com/AndrewLamSingapore
Primary gateway / 核心公开平台: https://authority-engine-app.vercel.app
Prepared / 编制日期: 2026-12-06

## 1. Campaign theme · 发布主题

**Intelligence Without Boundaries. / 智能无界。**
**One Vision. One Ecosystem. Infinite Possibilities. / 一个愿景 · 一个生态 · 无限可能。**

## 2. Verified production state · 已验证生产状态

| Item / 项目 | State / 状态 |
|---|---|
| authority-engine `main` | 2cc8e504e8666911c0f9ba5a23fef3f0314c44ef |
| CI quality (lint + tests + build) | PASS / 通过 |
| Browser acceptance (Playwright + axe, Chromium/WebKit, 390/1440, light/dark) | PASS / 通过 |
| Vercel production deployment | success / 成功 |
| Production smoke | PASS / 通过 |
| Gitee mirror `authority-engine` | 9fbbbad871067545563acbfcda74ed7da4076fa6 — behind `main` / 落后于 main |
| AtomGit mirror `authority-engine` | 725ce66c09be51f490ae24ff9a615c2cf468d361 — behind `main` / 落后于 main |

## 3. Platform announcements · 各平台发布文案

### GitHub release note · GitHub 发布说明
EN: Authority Engine now ships a bilingual shell with a persistent EN / 中文 toggle across navigation, footer, skip link and loading states. The change is verified end-to-end: lint, the full test suite, production build, and an independent Playwright + axe sweep (Chromium and WebKit, 390 px and 1440 px, light and dark) all pass, and production smoke against the live URL is green.

中文：Authority Engine 现已提供双语界面，并支持在导航、页脚、跳转链接与加载状态之间持久化切换 EN / 中文。该改动已通过端到端验证：代码检查、完整测试套件、生产构建，以及独立的 Playwright 与 axe 扫描（Chromium 与 WebKit，390 px 与 1440 px，浅色与深色模式）全部通过，针对正式环境的冒烟测试亦为绿色。

### LinkedIn · 领英
EN: I've made Authority Engine genuinely bilingual — a persistent EN / 中文 switch across the whole shell, with automated browser and WCAG A/AA accessibility verification at mobile and desktop widths. The evidence-driven portfolio, project discovery and public audit centre are the same in both languages.

中文：我已将 Authority Engine 升级为真正的双语体验——整个界面支持 EN / 中文 持久切换，并在移动端与桌面宽度下通过了自动化浏览器与 WCAG A/AA 无障碍验证。证据驱动的作品集、项目发现与公开审计中心在两种语言下保持一致。

### Gitee · AtomGit · 码云
中文：Authority Engine 的正式入口已支持中英双语并完成验证。当前 GitHub `main` 为 2cc8e50；本站镜像需与上游同步后方可对外标注为一致版本。

### Bilibili · Zhihu · 哔哩哔哩 · 知乎
中文：介绍一个面向公众的证据驱动技术生态：Authority Engine 作为统一入口，汇聚 ORQEVIA（受控智能）、VELYQUA（水生环境智能）、The Portal（知识探索）等项目的真实证据、能力分级与可审计记录。所有演示与原型均标注其实际阶段，不将合成数据或未验证能力表述为已证实成果。

### YouTube
EN: A short walkthrough of the bilingual Authority Engine gateway and the ecosystem it presents — governed intelligence (ORQEVIA), aquatic-environment intelligence (VELYQUA), knowledge exploration (The Portal), and the evidence-labelled project directory.

## 4. Project summaries · 项目摘要

| Repository / 仓库 | Summary / 摘要 |
|---|---|
| authority-engine | Public portfolio, project discovery and evidence gateway / 公开作品集、项目发现与证据入口 |
| orqevia · 奥启维亚 | Governed intelligence system / 受控智能系统 |
| velyqua · 维澜 | Aquarium and aquatic intelligence / 水族与水生环境智能 |
| velyqua-website | VELYQUA official site / VELYQUA 官方网站 |
| the-portal | Knowledge discovery and evidence classification / 知识发现与证据分类 |
| living-worlds | Immersive interaction experiences / 沉浸式交互体验 |
| sky-tablet | Project Genesis education and heritage / Project Genesis 教育与传承 |
| maxwell-operations-toolkit | Operations calculations and validation / 运营计算与验证 |
| lam-flask-portfolio | Coursework portfolio / 课程作品集 |
| AndrewLamSingapore | GitHub profile gateway / GitHub 个人主页入口 |

## 5. Publication status · 发布状态

| Channel / 渠道 | Status / 状态 | Evidence / 证据 |
|---|---|---|
| GitHub (repo + PRs) | Published / 已发布 | PR #211 merged, 2cc8e50 |
| Vercel production | Deployed / 已部署 | Deployment success + smoke PASS |
| Gitee mirror | Exists, behind / 存在但落后 | main 9fbbbad |
| AtomGit mirror | Exists, behind / 存在但落后 | main 725ce66 |
| LinkedIn | Blocked / 受阻 | No connected account on this host |
| YouTube | Blocked / 受阻 | No connected account on this host |
| WeChat / 微信 | Blocked / 受阻 | No connected account on this host |
| Bilibili / 哔哩哔哩 | Blocked / 受阻 | No connected account on this host |
| Zhihu / 知乎 | Blocked / 受阻 | No connected account on this host |

## 6. Blockers and owner actions · 障碍与所有者操作

1. Connect publication accounts (LinkedIn, YouTube, WeChat, Bilibili, Zhihu) or provide credentials, then publish the ready text above.
2. Provide Gitee and AtomGit credentials to sync `authority-engine` (and other public repos) to the current `main` SHAs.
3. Forge mirror parity is verifiable via `git ls-remote`; do not mark mirrors "in sync" until their `main` matches GitHub.