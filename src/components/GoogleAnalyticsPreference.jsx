import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ID, KEY, syncAnalytics, revokeAnalytics } from './ga4-policy.mjs';

function readChoice() {
  try { return window.localStorage.getItem(KEY) === 'allow'; } catch { return false; }
}

export default function GoogleAnalyticsPreference({ lang }) {
  const [allowed, setAllowed] = useState(readChoice);
  const location = useLocation();
  useLayoutEffect(() => {
    syncAnalytics(window, document, allowed);
    return () => { window['ga-disable-' + ID] = true; };
  }, [allowed, location.pathname, location.search, location.hash]);
  useEffect(() => {
    const update = (event) => {
      if (event.key === KEY || event.key === null) {
        if (!readChoice()) revokeAnalytics(window, document);
        setAllowed(readChoice());
      }
    };
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, []);
  function choose(value) {
    if (!value) revokeAnalytics(window, document);
    try { window.localStorage.setItem(KEY, value ? 'allow' : 'deny'); } catch { /* session choice only */ }
    setAllowed(value);
  }
  const zh = lang === 'zh';
  return (
    <section aria-label={zh ? 'Google Analytics 偏好' : 'Google Analytics preferences'} className="v2-footer-note">
      <p>{zh ? '可选 Google Analytics：经您同意后，仅统计指定公开页面的访问。不会记录表单内容、查询参数或演示页面。您可随时撤回同意。' : 'Optional Google Analytics: with your permission, measures visits to selected public pages. Form contents, query parameters and demo pages are excluded. You can withdraw permission here at any time.'}{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">{zh ? 'Google 隐私政策' : 'Google privacy policy'}</a>
      </p>
      <p role="status">{allowed ? (zh ? '已允许' : 'Allowed') : (zh ? '未允许' : 'Not allowed')}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="v2-btn" aria-pressed={allowed} onClick={() => choose(true)}>{zh ? '允许分析' : 'Allow analytics'}</button>
        <button type="button" className="v2-btn" aria-pressed={!allowed} onClick={() => choose(false)}>{zh ? '拒绝或撤回' : 'Decline or withdraw'}</button>
      </div>
    </section>
  );
}
