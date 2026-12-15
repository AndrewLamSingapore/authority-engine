import React from 'react';
import SEO from '../components/SEO';
import { Link, useOutletContext } from 'react-router-dom';

const live = 'https://living-worlds-andrew-lam-singapore.vercel.app/';
const repo = 'https://github.com/AndrewLamSingapore/living-worlds';
const releaseRecord = `${repo}/blob/main/docs/PRODUCTION_DEPLOYMENT_STATUS_20261129.md`;

const boundaries = [
  ['Evidence boundary', 'Implemented software and deployed infrastructure are evidenced. Narrative quality, market demand, retention and commercial viability are not yet validated.'],
  ['Authority boundary', 'The model proposes bounded narrative. Living Worlds retains authority for its campaign state, rules, permissions, verification, events and audit records.'],
  ['Isolation boundary', 'Living Worlds owns its GitHub repository, Supabase database and Vercel deployment. Authority Engine publishes evidence and navigation only; it does not control player data or game actions.'],
];

export default function LivingWorlds() {
  const { lang } = useOutletContext();
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  return <>
    <SEO
      title={t("Living Worlds — Persistent AI Storytelling","Living Worlds — 持久化互动叙事")}
      description={t("Explore the live narrative guest preview, read-only tabletop board, and playable browser-only tabletop practice. Saved tabletop sessions remain in staged development.","体验访客叙事预览、只读桌游棋盘与浏览器试玩。托管存档仍在分阶段开发。")}
    />
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="eyebrow">{t("BUILD · E2 WORKING PROTOTYPE", "E2 · 可运行原型")}</div>
      <h1 className={zh ? "mt-5 text-4xl md:text-6xl font-bold leading-snug text-white" : "mt-5 text-5xl md:text-7xl font-black text-white"}>{t("Enter a world that remembers.", "走进一个会记住你选择的世界。")}</h1>
      <p className="mt-6 max-w-3xl text-xl text-slate-300">
        {t("Choose an original story opening and explore a persistent guest campaign. No email or password is required;\n        guest access stays with your browser. Living Worlds is independently deployed and owns its game authority.", "选择原创故事开篇，体验可延续的访客战役。无需邮箱或密码；访客访问与当前浏览器绑定。Living Worlds 独立部署并管理游戏规则。")}
      </p>

      <figure className="mt-10 overflow-hidden rounded-3xl border border-white/15"><img src="/cinematic-assets/ashen.webp" alt={t("Illustrated fantasy adventurers in the world of the Ashen Gate","The Ashen Gate 世界中的奇幻冒险者插画")} className="w-full aspect-video object-cover" decoding="async"/><figcaption className="px-5 py-3 text-sm text-slate-300">{t("The Ashen Gate · Concept illustration, not gameplay footage.", "The Ashen Gate · 概念插画，并非游戏实录。")}</figcaption></figure>
      <div className="mt-10 grid md:grid-cols-3 gap-5">
        {(zh ? [["证据范围","现有证据支持软件实现与基础设施部署。叙事质量、市场需求、玩家留存及商业可行性尚未验证。"],["游戏规则与权限","模型在限定范围内生成叙事建议。战役状态、游戏规则、权限、验证、事件和审计记录由 Living Worlds 自身管理。"],["独立运行","Living Worlds 独立管理 GitHub 仓库、Supabase 数据库及 Vercel 部署。Authority Engine 仅提供项目导航与证据，不控制玩家数据或游戏操作。"]] : boundaries).map(([heading, description]) => <article key={heading} className="p-6 rounded-2xl border border-white/10 bg-white/[.03]">
          <h2 className="font-bold text-white">{heading}</h2>
          <p className="mt-3 text-slate-400">{description}</p>
        </article>)}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white">{t("What is available today", "现在可以体验什么？")}</h2>
        <div className="mt-5 grid md:grid-cols-2 gap-5">
          <article className="p-6 rounded-2xl border border-emerald-300/20 bg-emerald-300/[.04]">
            <div className="eyebrow">{t("Live · Public guest preview", "已上线 · 公开访客预览")}</div>
            <h3 className="mt-3 text-xl font-bold text-white">{t("Narrative Living Worlds", "Living Worlds 互动叙事")}</h3>
            <p className="mt-3 text-slate-300">{t("Three original story openings, persistent campaign architecture, governed GM reasoning and deterministic rule checks. Guest continuity is browser-bound.", "三个原创故事开篇、持久化战役架构、受控主持人推理及确定性规则校验。访客进度与浏览器绑定。")}</p>
            <a className="mt-4 inline-block text-emerald-200 underline underline-offset-4" href={live} target="_blank" rel="noopener noreferrer">{t("Explore the narrative experience", "体验互动叙事（外部应用）")}</a>
          </article>
          <article className="p-6 rounded-2xl border border-amber-300/20 bg-amber-300/[.04]">
            <div className="eyebrow">{t("Live · Read-only board + playable local practice", "已上线 · 只读棋盘与本地试玩")}</div>
            <h3 className="mt-3 text-xl font-bold text-white">{t("The Broken Seal tabletop", "The Broken Seal 桌游")}</h3>
            <p className="mt-3 text-slate-300">{t("Inspect the original six-region board and rule-verified sample moments, then play a separate browser-only practice adventure with moves and skill cards. Practice has no login, network game actions or saves; reloading resets progress.", "查看原创六区域棋盘与规则校验示例，再体验独立的浏览器试玩，包括移动和技能卡。试玩无需登录，不执行联网游戏操作，也不保存进度；刷新会重置。")}</p>
            <div className="mt-4 flex flex-wrap gap-4"><a className="inline-block text-amber-200 underline underline-offset-4" href={`${live}tabletop/practice`} target="_blank" rel="noopener noreferrer">{t("Play free browser practice", "免费浏览器试玩")}</a><a className="inline-block text-amber-200 underline underline-offset-4" href={`${live}tabletop/`} target="_blank" rel="noopener noreferrer">{t("Inspect the read-only board", "查看只读棋盘")}</a></div>
          </article>
        </div>
        <p className="mt-5 max-w-4xl text-slate-400">
          {t("Server-authoritative tabletop turns, private saved state and real guest recovery have passed isolated development tests,\n          but the new tabletop SQL and Edge Function have not been deployed to production. Hosted staging and release acceptance are still required.", "服务器权威回合、私有存档和访客恢复已通过独立开发测试，但新的桌游 SQL 与 Edge Function 尚未部署至生产环境，仍需托管测试及发布验收。")}
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white">{t("What the current evidence supports", "已有工程证据")}</h2>
        <ul className="mt-5 space-y-3 text-slate-300">
          <li>{t("✓ Persistent campaign, character, quest, faction and world-state architecture", "✓ 持久化战役、角色、任务、阵营与世界状态架构")}</li>
          <li>{t("✓ Governed GM Reasoner with deterministic authority and safe fallback", "✓ 受控主持人推理、确定性规则权威与安全回退")}</li>
          <li>{t("✓ Multiplayer OWNER / GM / PLAYER / SPECTATOR role separation in the narrative system", "✓ 叙事系统的所有者、主持人、玩家与观察者权限分离")}</li>
          <li>{t("✓ Server-authoritative inventory, equipment, rulesets and deterministic combat", "✓ 服务器权威物品、装备、规则集与确定性战斗")}</li>
          <li>{t("✓ JWT-protected narrative action functions, tenant-aware RLS, Event Bus and Audit Trail", "✓ JWT 保护的叙事操作、租户隔离 RLS、事件总线及审计记录")}</li>
          <li>{t("✓ Separate GitHub, database and deployment ownership", "✓ 独立 GitHub 仓库、数据库与部署")}</li>
        </ul>
      </div>

      <div className="mt-12 p-6 rounded-2xl border border-amber-400/20 bg-amber-400/[.04]">
        <div className="eyebrow">{t("Evidence status · 29 November 2026", "证据记录 · 2026 年 11 月 29 日")}</div>
        <p className="mt-3 text-slate-300">
          <strong className="text-white">{t("E2 — working prototype.", "E2 — 可运行原型。")}</strong>{t(" The canonical public site and tabletop inspection page were observed serving HTTP 200,\n          and the configuration-only health response matched the deployed main revision. These observations do not establish full guest gameplay acceptance,\n          working hosted tabletop sessions, retention, commercial value or multi-user outcomes.", " 当时观察到公开站点及桌游查看页返回 HTTP 200，配置健康响应与部署的主分支版本一致。这些记录不代表访客游戏体验、托管桌游、玩家留存、商业价值或多人使用效果已完成验收。")}
          <a className="ml-2 text-amber-200 underline underline-offset-4" href={releaseRecord} target="_blank" rel="noopener noreferrer">{t("Read the dated production record", "查看当日生产记录（英文）")}</a>.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <a className="premium-button px-6 py-3 rounded-full font-semibold" href={live} target="_blank" rel="noopener noreferrer">{t("Explore Living Worlds", "打开 Living Worlds")}</a>
        <a className="px-6 py-3 rounded-full border border-white/15 text-slate-200" href={`${live}product-previews.html`} target="_blank" rel="noopener noreferrer">{t("Explore worlds & previews", "探索世界与预览")}</a>
        <a className="px-6 py-3 rounded-full border border-white/15 text-slate-200" href={repo} target="_blank" rel="noopener noreferrer">{t("Inspect the source", "查阅源码")}</a>
        <Link className="px-6 py-3 rounded-full border border-white/15 text-slate-200" to={"/contact?source=living-worlds&intent=collaboration" + (zh ? "&lang=zh-CN" : "")}>{t("Discuss creative collaboration", "讨论创意合作")}</Link>
      </div>
    </section>
  </>;
}
