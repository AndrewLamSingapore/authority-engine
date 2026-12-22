import React from 'react';
import { useOutletContext } from 'react-router-dom';
import SEO from '../../components/SEO';

const app = 'https://app-silvercare-6u6bnx.azurewebsites.net';
const observation = 'https://github.com/AndrewLamSingapore/authority-engine/actions/runs/50149859218';
const record = 'https://github.com/AndrewLamSingapore/authority-engine/blob/main/docs/SILVERCARE-CAPSTONE.md';

export default function CapstoneV2() {
  const { lang } = useOutletContext();
  const zh = lang === 'zh';
  return <>
    <SEO title={zh ? 'SilverCare SG — 团队结业项目' : 'SilverCare SG — Team capstone'} description={zh ? '改善长者网页应用的无障碍体验与安全性。查看 Andrew Lam 的个人贡献与项目证据。' : 'A team Cloud Support & DevOps project focused on accessibility and security for older adults. Explore Andrew Lam’s individual contributions and evidence.'} overridePage />
    <section className="v2-section ae-capstone-page" aria-labelledby="capstone-title">
      <div className="v2-wrap">
        <p className="v2-kicker">{zh ? '云支持与 DevOps · 团队结业项目' : 'Cloud Support & DevOps · Team capstone'}</p>
        <h1 id="capstone-title">SilverCare SG</h1>
        <p className="v2-lede">{zh ? '让长者更轻松地使用科技。我们团队的课程项目旨在改善网页应用的无障碍体验与安全性。' : 'Making technology easier for older adults. Our team course project focuses on web accessibility and security.'}</p>
        <p className="ae-capstone-actions"><a className="v2-btn v2-btn-accent" href={app}>{zh ? '打开团队应用' : 'Open the team application'}</a></p>
        <figure className="ae-editorial-illustration ae-capstone-illustration">
          <svg viewBox="0 0 480 180" role="img" aria-labelledby="silvercare-art-title" aria-describedby="silvercare-art-desc">
            <title id="silvercare-art-title">{zh ? '以人为本的无障碍设计' : 'Human-centred accessibility'}</title>
            <desc id="silvercare-art-desc">{zh ? '一只手托起带有大字和清晰焦点框的页面，旁边是盾牌。概念插图，并非实际应用界面。' : 'A hand supports a page with large lettering and a clear focus outline, beside a shield. Concept illustration, not an application screenshot.'}</desc>
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
              <path d="M135 15H293V129H135Z M151 29H277V88H151Z M151 103H235"/>
              <path d="M177 73L193 42L209 73M183 62H203M220 73L232 51L244 73M225 65H239" strokeWidth="3"/>
              <path d="M76 155L119 119Q130 110 144 118L175 135H240Q254 135 254 145Q254 155 240 155H181M254 145L301 121Q316 113 323 123L266 166H141L116 177"/>
              <path d="M346 45L389 29L432 45V82Q432 111 389 135Q346 111 346 82Z M369 81H409M389 61V101"/>
            </g>
          </svg>
          <figcaption className="v2-note">{zh ? '概念插图：无障碍设计与安全性，并非实际应用界面。' : 'Accessibility and security, illustrated. Not an application screenshot.'}</figcaption>
        </figure>
        <h2>{zh ? '我的贡献' : 'My individual contribution'}</h2>
        <ul className="ae-capstone-contributions">
          <li>{zh ? '保存语言、文字大小与高对比度偏好。' : 'Persistent language, text-size and high-contrast preferences.'}</li>
          <li>{zh ? '改善键盘焦点、屏幕阅读器支持及无障碍求助功能。' : 'Keyboard focus, screen-reader support and an accessible Get Help interface.'}</li>
          <li>{zh ? '实施 HTTP 安全响应头。' : 'HTTP security headers.'}</li>
        </ul>
        <h2>{zh ? '项目进度' : 'Delivery status'}</h2>
        <p className="ae-home-readable">{zh ? '12月16日团队记录：Azure Build #106 的检查、Terraform 计划及部署均通过（main 提交 bbb492e3）。12月17日任务记录：管理员活动管理、护理请求及提醒已标记完成；语言及文字大小无障碍任务仍在进行。' : '16 December team record: Azure Build #106 passed checks, Terraform plan and deployment (main commit bbb492e3). The 17 December task record marked admin activity management, care requests and reminders done; language and text-size accessibility remained in progress.'}</p>
        <p className="v2-note">{zh ? '以上为团队交付记录，并非当前线上功能的独立验收。' : 'These are reported team delivery milestones, not independent acceptance of current live functionality.'}</p>
        <h2>{zh ? '项目证据' : 'Project evidence'}</h2>
        <p className="ae-home-readable">{zh ? '12月13日项目记录报告23/23项 Python 测试通过。2026年12月18日（新加坡时间）独立观察确认公开端点 HTTP 200 及五项安全响应头。' : 'The 13 December project record reported 23/23 Python tests passing. On 18 December 2026 (Singapore time), an independent observation recorded HTTP 200 and five security response headers.'}</p>
        <p className="v2-note">{zh ? '当前线上版本尚未独立核验；响应头效果、无障碍认证及医疗成效均未验证。请仅使用测试资料。' : 'The current live revision has not been independently verified; header effectiveness, accessibility certification and medical outcomes are not established. Use test data only.'}</p>
        <div className="ae-capstone-actions"><a className="v2-link" href={observation}>{zh ? '查看独立观察记录' : 'Inspect the independent observation'}</a><a className="v2-link" href={record}>{zh ? '查看交付记录与团队源码' : 'Delivery record and team source'}</a></div>
      </div>
    </section>
  </>;
}
