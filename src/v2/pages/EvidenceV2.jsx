import React from 'react';
import { Link, useSearchParams, useOutletContext } from 'react-router-dom';
import TalkSection from '../components/TalkSection';
import { evidenceItems, evidencePage } from '../data/content';

const VALID_GRADES = ['real', 'synth', 'concept'];

function normaliseGrade(value) {
  return VALID_GRADES.includes(value) ? value : 'all';
}

function Chevron() {
  return (
    <svg className="v2-chevron" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const zhCopy = {
  page: {
    h1: '可供你检视的运营证据。',
    lede: '跟随记录，检视计算，并探索每个项目所支持的内容。真实运营证据、合成演示与概念各自带有清晰标签。',
    filters: [
      { id: 'all', label: '全部' },
      { id: 'real', label: '真实运营证据' },
      { id: 'synth', label: '合成原型' },
      { id: 'concept', label: '概念' },
    ],
    rulesHeading: '我如何对工作进行分类',
    rules: [
      '合成数据不表述为运营历史。',
      '匿名运营证据保持匿名。',
      '原型不描述为经验证的科学。',
      '概念不描述为已交付能力。',
      '技术本身不当作证据。',
    ],
  },
  items: [
    {
      id: 'container-operations', grade: 'real', gradeLabel: '真实运营证据', title: '集装箱运营',
      summary: '匿名 Maxwell Excel 记录，覆盖七个报告期的 391 个集装箱作业。',
      figuresDetailed: [
        { term: '391', detail: '匿名作业' },
        { term: '7', detail: '报告期' },
        { term: 'S$75,720', detail: '记录收入' },
      ],
      shows: '基于真实运营记录构建的管理可见性。',
      doesNotClaim: '利润、节省或生产影响。这些均未经验证，因此不予陈述。',
    },
    {
      id: 'cold-chain-risk', grade: 'synth', gradeLabel: '合成原型', title: '冷链风险智能',
      summary: '六个仓库分区、1,800 条 AI 辅助合成记录。',
      figuresDetailed: [
        { term: '1,800', detail: '合成记录' },
        { term: '6', detail: '仓库分区' },
      ],
      shows: '多信号早期预警分析：多个弱信号如何共同比单独一个信号更早地标记风险。',
      doesNotClaim: '经验证的科学或运营历史。数据是合成的，原型是方法演示。',
    },
    {
      id: 'control-tower', grade: 'concept', gradeLabel: '概念', title: '供应链控制塔',
      summary: '一个 AI 辅助的合成概念。',
      figuresDetailed: [],
      shows: '在单一视图中对供应商、库存与运营信号进行跨职能设计。',
      doesNotClaim: '已交付能力。它是一个设计，也如此描述。',
    },
  ],
  ui: {
    kicker: '先证明，后承诺',
    shows: '它展示了什么',
    notClaim: '它不声称什么',
    note: '真实运营证据保持与其来源记录关联。',
    readCase: '阅读集装箱运营案例',
  },
};

export default function EvidenceV2() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang } = useOutletContext();
  const isZh = lang === 'zh';
  const page = isZh ? zhCopy.page : evidencePage;
  const items = isZh ? zhCopy.items : evidenceItems;
  const ui = isZh ? zhCopy.ui : null;
  const grade = normaliseGrade(searchParams.get('grade'));
  const visible = grade === 'all' ? items : items.filter((item) => item.grade === grade);

  const selectGrade = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('grade');
    else params.set('grade', next);
    setSearchParams(params, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <section className="v2-section v2-impact-editorial" aria-labelledby="evidence-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{ui ? ui.kicker : 'Proof before promises'}</p><h1 id="evidence-title">{page.h1}</h1>
          <p className="v2-lede" style={{ marginTop: '24px', maxWidth: '62ch' }}>
            {page.lede}
          </p>
          <div className="v2-filters" role="group" aria-label="Filter evidence by grade">
            {page.filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="v2-filter"
                aria-pressed={grade === filter.id}
                onClick={() => selectGrade(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p className="v2-note" role="status" aria-live="polite" style={{ marginTop: '16px' }}>
            {isZh ? `已显示 ${visible.length} 项。` : `${visible.length} ${visible.length === 1 ? 'entry' : 'entries'} shown.`}
          </p>
        </div>
      </section>

      <section className="v2-section-tight" aria-label="Evidence entries">
        <div className="v2-wrap">
          <div className="v2-evidence-list">
            {visible.map((item) => (
              <details className="v2-evidence-row" key={item.id}>
                <summary>
                  <span className={`v2-swatch v2-swatch-${item.grade}`} aria-hidden="true" />
                  <span className="v2-evidence-headline">
                    <span className="v2-evidence-grade">{item.gradeLabel}</span>
                    <span className="v2-evidence-title">{item.title}</span>
                    <span className="v2-evidence-line">{item.summary}</span>
                  </span>
                  <Chevron />
                </summary>
                <div className={`v2-evidence-body${item.figuresDetailed.length > 0 ? '' : ' v2-evidence-body-single'}`}>
                  {item.figuresDetailed.length > 0 && (
                    <div>
                      <dl className="v2-figures-quiet">
                        {item.figuresDetailed.map((figure) => (
                          <div key={figure.term}>
                            <dt>{figure.term}</dt>
                            <dd>{figure.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                  <div className="v2-body-grid">
                    <div>
                      <h3>{ui ? ui.shows : 'What it shows'}</h3>
                      <p>{item.shows}</p>
                    </div>
                    <div>
                      <h3>{ui ? ui.notClaim : "What it doesn't claim"}</h3>
                      <p>{item.doesNotClaim}</p>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-tint v2-section" aria-labelledby="evidence-rules-title">
        <div className="v2-wrap">
          <h2 id="evidence-rules-title">{page.rulesHeading}</h2>
          <ul className="v2-rules">
            {page.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <p className="v2-note" style={{ marginTop: '22px' }}>
            {ui ? ui.note : 'Real operating evidence stays linked to its source record.'}{' '}
            <Link className="v2-link" to="/maxwell-excel">
              {ui ? ui.readCase : 'Read the container operations case'}
            </Link>
            .
          </p>
        </div>
      </section>

      <TalkSection />
    </>
  );
}