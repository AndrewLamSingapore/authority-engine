# Genesis Architecture — 创世纪架构

**Civilian, evidence-driven, system-of-systems engineering for Andrew Lam's technology ecosystem.**
**Andrew Lam 技术生态的民用、证据驱动、体系化（system-of-systems）工程。**

> Status: active engineering workstream. Promotion is paused; this document is engineering, not publicity.
> 状态：进行中的工程任务。宣传已暂停；本文档属工程范畴，而非宣传。

---

## 1. Purpose and scope · 目的与范围

This specification translates selected abstract systems-engineering ideas from China's fictional *Nantianmen Project* (南天门计划) into practical, civilian, scientifically responsible technology. It is a coordination blueprint for an ecosystem of independent products, not a plan to build a central platform.

本规范将中国虚构“南天门计划”中选定的抽象系统工程理念，转化为实用、民用且科学负责的技术。它是独立产品生态的协调蓝图，而非建设中央平台的计划。

It explicitly does **not** copy fictional military capabilities, introduce weapons-related functionality, or present fictional concepts as existing technology. Every claim below is labelled by its actual evidence state.

本规范明确**不**复制虚构军事能力、不引入武器相关功能、不把虚构概念描述为现有技术。以下每项声明都按其实际证据状态标注。

---

## 2. Source of inspiration · 灵感来源

The Nantianmen Project is a fictional science-fiction concept. The only elements adopted are abstract, domain-neutral systems-engineering ideas — modularity, governed coordination, specialist capabilities, shared evidence, fault isolation, resilience and human oversight — that are already standard civilian practice. The fiction is a mnemonic, not a technical dependency.

南天门计划是虚构的科幻概念。所采纳的仅是抽象且领域无关的系统工程思想——模块化、受控协调、专业化能力、共享证据、故障隔离、韧性与人类监督——这些本就是标准民用实践。该虚构仅作记忆辅助，而非技术依赖。

---

## 3. Principles · 原则

| Code | Principle · 原则 | Civilian interpretation · 民用含义 |
| --- | --- | --- |
| P1 | Modular system-of-systems · 模块化体系 | Products stay independently deployable; boundaries are explicit. 各产品保持独立可部署；边界明确。 |
| P2 | Governed intelligence coordination · 受控智能协调 | ORQEVIA remains the governed orchestration layer with authority, scope and evidence checks. ORQEVIA 作为受控编排层，保留权限、范围与证据检查。 |
| P3 | Interoperability protocols · 互操作协议 | Shared, versioned envelopes for events, actions and verification; no runtime coupling. 事件、动作与验证采用共享且版本化的信封；不引入运行时耦合。 |
| P4 | Shared evidence and knowledge standards · 共享证据与知识规范 | One way to classify real / synthetic / concept evidence across products. 全生态统一区分真实 / 合成 / 概念证据的方法。 |
| P5 | Multimodal intelligence · 多模态智能 | Text, image, audio and geospatial signals where scientifically appropriate. 在科学适用时处理文本、图像、音频与地理空间信号。 |
| P6 | Digital twin research · 数字孪生研究 | Research-only; never presented as live telemetry without evidence. 仅限研究；无证据时绝不表述为实时遥测。 |
| P7 | Distributed execution · 分布式执行 | Queueing, serverless functions and offline-first flows without a single mandatory hub. 队列、无服务器函数与离线优先流程，且无单一强制中心。 |
| P8 | Fault isolation and autonomous recovery · 故障隔离与自主恢复 | Fail-closed boundaries, transactional writes and retry-without-partial-commit. 失败即关闭的边界、事务性写入与“不部分提交”的重试。 |
| P9 | Human oversight and explainability · 人类监督与可解释性 | Humans own consequential decisions; outputs are explainable and labelled. 后果性决策由人类负责；输出可解释且有标注。 |
| P10 | Unified bilingual design · 统一双语设计 | English and Simplified Chinese parity across public surfaces. 公开界面保持中英双语一致。 |
| P11 | Continuous verification · 持续验证 | Automated build, test, browser and accessibility gates before merge/deploy. 合并/部署前通过自动化的构建、测试、浏览器与无障碍门槛。 |

---

## 4. Implementation matrix · 实施矩阵

Legend · 图例: **●** applicable/implemented · 适用/已实施 · **◐** partial or proposed · 部分或拟议 · **–** not applicable · 不适用

| Repository · 仓库 | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 | P9 | P10 | P11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| authority-engine | ● | ◐ | ● | ● | ◐ | – | ◐ | ◐ | ● | ● | ● |
| orqevia · 奥启维亚 | ● | ● | ● | ● | ◐ | ◐ | ◐ | ● | ● | ◐ | ● |
| velyqua · 维澜 | ● | ◐ | ◐ | ● | – | ◐ | ◐ | ● | ● | ◐ | ● |
| velyqua-website | ◐ | – | – | ● | – | – | – | – | ◐ | ◐ | ◐ |
| the-portal | ◐ | – | ◐ | ● | – | – | ◐ | ◐ | ● | ◐ | ◐ |
| living-worlds | ◐ | – | – | ◐ | – | – | – | ◐ | ◐ | ◐ | ◐ |
| sky-tablet | ◐ | – | – | ◐ | – | – | – | ◐ | ◐ | ◐ | ◐ |
| maxwell-operations-toolkit | ◐ | – | – | ◐ | – | – | – | ◐ | ◐ | ◐ | ◐ |
| lam-flask-portfolio | – | – | – | – | – | – | – | – | – | ◐ | – |
| AndrewLamSingapore (profile) | – | – | – | ◐ | – | – | – | – | – | ◐ | – |

This matrix is a first-pass applicability inventory. Each `●` must be backed by an automated check before it is accepted as verified; `◐` is explicitly **not** a completed capability.

本矩阵为首次适用性盘点。每个 `●` 在被认可为已验证前，都必须有自动化检查佐证；`◐` 明确**不是**已完成的能力。

---

## 5. Interoperability contract · 互操作协议

The ecosystem shares **contracts, not runtimes**. Interoperability is limited to versioned, language-neutral artifacts so that no product becomes a runtime dependency of another.

生态共享的是**契约而非运行时**。互操作仅限于版本化、与语言无关的产物，从而避免任何产品成为另一产品的运行时依赖。

Existing anchors · 现有锚点:

- `authority-engine/contracts/*.schema.json` — versioned envelopes for action, event, policy-state, portfolio-event, reasoning-output and verification. / 动作、事件、策略状态、作品集事件、推理输出与验证的版本化信封。
- `authority-engine/api/portfolio-relay.js` and `api/portfolio-evidence.js` — read-only evidence relay boundaries. / 只读证据转发边界。
- `orqevia/app/evidence_product.py` and `app/agent_cert_ed25519.py` — portable action envelope and verifier sources. / 可移植动作信封与验证器源码。
- `the-portal/lib/ethereum-evidence.js` — read-only Ethereum evidence lab. / 只读以太坊证据实验室。

Contract rule · 契约规则:

1. Every cross-product exchange uses a versioned envelope with an explicit `schema` and `evidence state`. 每次跨产品交换都使用带明确 `schema` 与 `evidence state` 的版本化信封。
2. Products import contracts as data or generated code; they do not import each other's runtime. 产品将契约作为数据或生成代码导入；不导入彼此的运行时。
3. Breaking changes require a new envelope version and a documented migration. 破坏性变更需新信封版本并记录迁移。
4. Private records, credentials and runtime authority are never part of the shared contract. 私有记录、凭证与运行时权限绝不属于共享契约。

---

## 6. Acceptance criteria · 验收标准

| Principle · 原则 | Measurable gate · 可量化门槛 |
| --- | --- |
| P1 | Each product documents its deploy boundaries and has no mandatory cross-product import. 各产品记录其部署边界，且无强制跨产品导入。 |
| P2 | ORQEVIA objective dispatch passes authority + scope checks; fail-closed on denial. ORQEVIA 目标派发通过权限 + 范围检查；拒绝即关闭。 |
| P3 | ≥1 versioned envelope round-trips between two products in automated tests. ≥1 个版本化信封在自动化测试中于两个产品间往返成功。 |
| P4 | Evidence classification (real/synthetic/concept) is consistent and machine-checkable. 证据分类（真实/合成/概念）一致且可机器检查。 |
| P5 | Any multimodal claim is backed by a named adapter and its test. 任何多模态声明都有具名适配器及其测试佐证。 |
| P6 | Digital-twin content is labelled research, never live telemetry. 数字孪生内容标注为研究，绝不表述为实时遥测。 |
| P7 | Offline/queue flows have deterministic retry and no partial commit. 离线/队列流程具备确定性重试且无部分提交。 |
| P8 | Fault-injection tests exist for the top failure modes. 针对主要故障模式存在故障注入测试。 |
| P9 | Every consequential action has an explainable decision record. 每项后果性操作都有可解释的决策记录。 |
| P10 | EN and zh-CN surfaces pass the same automated checks. 中英界面通过相同的自动化检查。 |
| P11 | CI build + test + browser + axe pass before merge. CI 构建 + 测试 + 浏览器 + axe 在合并前通过。 |

---

## 7. Sky Tablet charter boundary · Sky Tablet 章程边界

Sky Tablet's existing Project Genesis charter defines its own research identity — archaeology, education, creative experience and speculative hypotheses. This ecosystem-level "Genesis" architecture must not redefine, overwrite or absorb that charter. The two names are distinguished and reconciled in documentation; neither claims the other's scope.

Sky Tablet 现有的 Project Genesis 章程定义了其自身的研究定位——考古、教育、创意体验与推测性假设。本生态级“创世纪”架构不得重新定义、覆盖或吸收该章程。两个名称在文档中加以区分并协调；互不声称对方范围。

---

## 8. Non-goals and SPOF avoidance · 非目标与单点故障规避

- No central runtime, message bus, database or authentication service that every product must use. 不建设每个产品都必须使用的中央运行时、消息总线、数据库或认证服务。
- No new shared dependency that couples independent deploy pipelines. 不引入会耦合独立部署流水线的新共享依赖。
- No weapon-related, military-targeting or offensive autonomous functionality. 无武器相关、军事目标识别或攻击性自主功能。
- No claim that a `●` is verified without a passing automated check. 若无通过的自动化检查，不得声称某个 `●` 已验证。

---

## 9. Next implementation increments · 下一实施增量

1. Verify each matrix `●` against a named automated check and correct any that cannot be evidenced. 用具名自动化检查验证每个 `●`，并修正任何无法佐证者。
2. Add bilingual design tokens and a language-switching contract to the shared design standard. 在共享设计规范中加入双语设计令牌与语言切换契约。
3. Add fault-injection and envelope round-trip tests where P3/P8 are marked `●`. 在 P3/P8 标记为 `●` 处增加故障注入与信封往返测试。
4. Publish an evidence-state vocabulary so P4 is machine-checkable across products. 发布证据状态词汇表，使 P4 可跨产品机器检查。