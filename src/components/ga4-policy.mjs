// Consent-gated GA4 for the public portfolio only.
export const ID = 'G-MZ302DC66F';
export const KEY = 'ae-ga4-consent-v1';
export const HOST = 'authority-engine-app.vercel.app';
const pages = new Map([
  ['/', 'Authority Engine'], ['/about', 'About Andrew Lam'],
  ['/evidence', 'Evidence'], ['/frameworks', 'Decision frameworks'],
  ['/capstone', 'SilverCare portfolio'], ['/insights', 'Insights'],
  ['/maxwell-excel', 'Maxwell Excel'], ['/cinematic', 'Cinematic'],
  ['/velyqua', 'VELYQUA portfolio'], ['/living-worlds', 'Living Worlds'],
  ['/sky-tablet', 'Sky Tablet'], ['/portal', 'The Portal portfolio'],
]);
const denied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
export function publicPage(location) {
  if (location.hostname !== HOST || location.protocol !== 'https:' || location.search || location.hash) return null;
  const title = pages.get(location.pathname);
  return title ? { page_location: 'https://' + HOST + location.pathname, page_title: title, page_referrer: '' } : null;
}
let active = false;
let last = null;
let initialized = false;
export function syncAnalytics(win, doc, granted) {
  const page = granted ? publicPage(win.location) : null;
  win['ga-disable-' + ID] = !page;
  if (!page) {
    if (active) win.gtag('consent', 'update', denied);
    active = false;
    last = null;
    return;
  }
  if (!initialized) {
    win.dataLayer = win.dataLayer || [];
    win.gtag = function () { win.dataLayer.push(arguments); };
    win.gtag('consent', 'default', denied);
    win.gtag('set', { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, ...page });
    win.gtag('js', new Date());
    win.gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
    win.gtag('config', ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, ...page });
    const script = doc.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    script.referrerPolicy = 'no-referrer';
    doc.head.appendChild(script);
    initialized = true;
  } else if (!active) {
    win.gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
  }
  active = true;
  if (last !== page.page_location) {
    win.gtag('set', page);
    win.gtag('event', 'page_view', { ...page, send_to: ID });
    last = page.page_location;
  }
}
export function revokeAnalytics(win, doc) {
  syncAnalytics(win, doc, false);
  for (const name of ['_ga', '_ga_' + ID.slice(2)]) {
    doc.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
    doc.cookie = name + '=; Max-Age=0; Path=/; Domain=' + HOST + '; SameSite=Lax; Secure';
  }
}
