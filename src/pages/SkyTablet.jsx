import React from 'react';
import { ArrowLeft, ExternalLink, Orbit, Star, Languages } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';

const liveUrl='https://sky-tablet.vercel.app/';
const repoUrl='https://github.com/AndrewLamSingapore/sky-tablet';

export default function SkyTablet(){
 const {lang}=useOutletContext();
 const zh=lang==='zh';
 const t=(en,cn)=>zh?cn:en;
 return <div className="min-h-screen bg-[#050807] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto">
   <Link to={zh ? "/zh-CN.html" : "/"} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft className="w-4 h-4"/>{t("Back to Authority Engine","返回 Authority Engine")}</Link>
   <figure className="mt-8 overflow-hidden rounded-3xl border border-white/15"><img src="/cinematic-assets/sky.webp" alt={t("Artistic interpretation of an ancient sky and Mesopotamian architecture","古代星空与美索不达米亚建筑的艺术诠释")} className="w-full aspect-[21/9] object-cover" decoding="async"/><figcaption className="px-5 py-3 text-sm text-slate-300">{t("Genesis · Interpretive artwork, not a historical reconstruction.","Genesis · 艺术诠释，并非历史复原。")}</figcaption></figure>
   <div className="mt-10 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-start">
    <div>
     <div className="eyebrow">{t("PROJECT GENESIS · RESEARCH & EDUCATION","PROJECT GENESIS · 研究与教育")}</div>
     <h1 className={zh?"mt-4 text-4xl sm:text-6xl font-bold leading-snug":"mt-4 text-5xl sm:text-7xl font-black tracking-[-0.055em] leading-[.94]"}>Sky Tablet — Project Genesis</h1>
     <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{t("The archaeology of civilisation. The architecture of reality. Explore independent research, cinematic education and mission-aligned learning collections in development. The original Mesopotamian experience remains part of Genesis.","探索文明考古与自然规律：独立研究、沉浸式教育及正在研发的学习系列。原有的美索不达米亚体验仍是 Genesis 的组成部分。")}</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <a href={liveUrl} target="_blank" rel="noreferrer" className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t("Explore Project Genesis","探索 Project Genesis")} <ExternalLink className="w-4 h-4"/></a>
      <a href={repoUrl} target="_blank" rel="noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold"><ExternalLink className="w-4 h-4"/>{t("Inspect source","查阅源码")}</a>
     </div>
    </div>
    <div className="rounded-[2rem] border border-white/[0.09] bg-white/[0.025] p-7 sm:p-9">
     <div className="text-sm font-bold tracking-[.18em] text-amber-300">{t("WHAT IS INSPECTABLE","可以探索的内容")}</div>
     <div className="mt-7 space-y-6">
      <div className="flex gap-4"><Orbit className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">{t("A city you can explore","探索古城")}</h2><p className="mt-1 text-sm text-slate-400">{t("A guided cinematic journey through an interpreted Mesopotamian setting.","通过沉浸式导览体验艺术诠释的美索不达米亚场景。")}</p></div></div>
      <div className="flex gap-4"><Star className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">{t("The night sky","夜空")}</h2><p className="mt-1 text-sm text-slate-400">{t("A naturalistic star field and an educational Three Paths reveal. The sky is artistic, not a dated astronomical reconstruction.","自然风格的星空与三条天路教育展示。星空为艺术呈现，并非特定日期的天文复原。")}</p></div></div>
      <div className="flex gap-4"><Languages className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">{t("A tablet encounter","认识泥板")}</h2><p className="mt-1 text-sm text-slate-400">{t("A spatial introduction to cuneiform, with interpretation and historical evidence clearly distinguished.","以空间化展示介绍楔形文字，并区分艺术诠释与历史证据。")}</p></div></div>
     </div>
    </div>
   </div>
   <section className="mt-12 grid md:grid-cols-3 gap-4" aria-label={t("Genesis wings","Genesis 项目方向")}>
    {[
     [t('Research',"研究"),t('Explore the Earth–pyramid scaling experiment; numerical proximity does not establish ancient intent.',"探索地球与金字塔比例实验；数值接近不能证明古人的设计意图。"),'https://sky-tablet.vercel.app/#lab',t('Explore the experiment',"查看实验")],
     [t('Experience',"沉浸式体验"),t('Explore the original cinematic journey, evidence lens and learning modules.',"探索原创沉浸式旅程、证据视角与学习模块。"),'https://sky-tablet.vercel.app/heritage.html',t('Enter cinematic heritage',"进入文明体验")],
     [t('Collections',"学习系列"),t('Educational product concepts, subject to qualification. Nothing is available for purchase.',"教育产品构想仍需验证，目前不提供购买。"),'https://sky-tablet.vercel.app/#collections',t('Explore collection concepts',"查看系列构想")]
    ].map(([title,copy,href,label])=><article className="system-card rounded-3xl p-6" key={title}><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 text-slate-300">{copy}</p><a href={href} className="mt-5 inline-block text-emerald-300 underline">{label}</a></article>)}
   </section>
   <p className="mt-6 text-slate-300">{t("Engineering learning: ","工程学习：")}<a className="text-emerald-300 underline" href="https://github.com/AndrewLamSingapore/sky-tablet/blob/main/docs/CLOUD-ENGINEERING-LAB.md">Genesis Cloud Engineering Lab</a>{t(". Local practical exercises; no cloud certification or migration claimed.","。本地实践练习，不宣称已取得云认证或完成迁移。")}</p>
   <section className="mt-12 rounded-[2rem] border border-amber-300/25 bg-amber-300/[0.04] p-7 sm:p-10">
    <div className="eyebrow">{t("A conversation beyond the screen","研究与合作")}</div><h2 className="mt-3 text-3xl font-black">{t("What would you like to bring to life?","您希望实现什么想法？")}</h2><p className="mt-4 max-w-2xl text-slate-300 leading-relaxed">{t("A research question, a learning experience or an idea for a useful tool. Tell me what caught your interest and what you have in mind.","无论是研究问题、学习体验还是实用工具构想，都欢迎分享您的兴趣与需求。")}</p><Link to={"/contact?source=sky-tablet&intent=research"+(zh?"&lang=zh-CN":"")} className="premium-button mt-6 inline-flex rounded-full px-6 py-3 font-semibold">{t("Discuss an idea with Andrew ↗","与 Andrew 讨论构想")}</Link>
   </section>
   <section className="mt-16 rounded-[2rem] border border-emerald-300/15 bg-emerald-300/[0.035] p-7 sm:p-10">
    <div className="text-sm font-bold tracking-[.18em] text-amber-300">{t("EVIDENCE BOUNDARY","证据范围")}</div>
    <h2 className="mt-3 text-2xl sm:text-3xl font-black">{t("A working interface is not automatically a scholarly source.","可运行的界面不等同于学术证据。")}</h2>
    <p className="mt-4 max-w-4xl text-slate-400 leading-relaxed">{t("Genesis is merged in its owning repository. Scientific hypotheses, historical interpretation, commercial qualification and runtime acceptance remain separate. Historical and astronomical artwork is interpretive, not excavated evidence. No qualified catalogue or live checkout is claimed.","Genesis 已合并至其独立源码库。科学假设、历史诠释、商业资质与运行验收需分别验证。历史与天文画面属于艺术诠释，而非出土证据。目前不宣称拥有已验收商品目录或在线结账功能。")}</p>
   </section>
  </div>
 </div>
}
