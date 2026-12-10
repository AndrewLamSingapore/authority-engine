// Pure aggregate measurement reference; no network, collection or persistence.
const PRODUCTS = new Set(['authority-engine','orqevia','the-portal','velyqua','velyqua-website','living-worlds','sky-tablet','maxwell','lam-flask-portfolio']);
const CHANNELS = new Set(['organic-search','ai-referral','social','direct','email','other']);
const METRICS = ['searchImpressions','searchClicks','eligibleSessions','qualifiedEnquiries','convertedSessions'];
const FIELDS = new Set(['product','channel','startDate','endDateExclusive','timeZone','definitionVersion','evidenceState',...METRICS]);
function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new TypeError('Invalid date');
  const parsed = new Date(value+'T00:00:00Z');
  if (!Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0,10)!==value) throw new TypeError('Invalid date');
  return parsed.valueOf();
}
export function summarizeMarketingWindow(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) || Object.keys(input).some(k=>!FIELDS.has(k))) throw new TypeError('Only defined aggregate fields accepted');
  if (!PRODUCTS.has(input.product) || !CHANNELS.has(input.channel)) throw new TypeError('Unknown scope');
  if (date(input.endDateExclusive)<=date(input.startDate)) throw new TypeError('Invalid period');
  if (input.timeZone!=='Asia/Singapore' || input.definitionVersion!=='pmi-aggregate-v1') throw new TypeError('Unsupported comparison definition');
  if (!['unverified','verified_by_caller'].includes(input.evidenceState)) throw new TypeError('Evidence state required');
  const counts=Object.fromEntries(METRICS.map(k=>{
    const value=input[k]??null;
    if (value!==null && (!Number.isSafeInteger(value)||value<0)) throw new TypeError('Invalid aggregate count: '+k);
    return [k,value];
  }));
  const {searchImpressions:i,searchClicks:c,eligibleSessions:s,convertedSessions:v}=counts;
  if (i!==null&&c!==null&&c>i) throw new TypeError('Clicks exceed impressions');
  if (s!==null&&v!==null&&v>s) throw new TypeError('Converted sessions exceed eligible sessions');
  const ratio=(n,d)=>n===null||d===null||d===0?null:n/d;
  return {product:input.product,channel:input.channel,startDate:input.startDate,endDateExclusive:input.endDateExclusive,timeZone:input.timeZone,definitionVersion:input.definitionVersion,evidenceState:input.evidenceState,counts,searchCtr:ratio(c,i),sessionConversionRate:ratio(v,s),independentlyVerified:false,publicationAuthorized:false};
}
export function compareMarketingWindows(previous,current) {
  const a=summarizeMarketingWindow(previous),b=summarizeMarketingWindow(current);
  for (const key of ['product','channel','timeZone','definitionVersion']) if (a[key]!==b[key]) throw new TypeError('Incompatible windows');
  if (a.endDateExclusive!==b.startDate||date(a.endDateExclusive)-date(a.startDate)!==date(b.endDateExclusive)-date(b.startDate)) throw new TypeError('Require adjacent equal-duration windows');
  const diff=(x,y)=>x===null||y===null?null:y-x;
  return {previous:a,current:b,deltaCounts:Object.fromEntries(METRICS.map(k=>[k,diff(a.counts[k],b.counts[k])])),searchCtrChange:diff(a.searchCtr,b.searchCtr),sessionConversionRateChange:diff(a.sessionConversionRate,b.sessionConversionRate),independentlyVerified:false,publicationAuthorized:false};
}
