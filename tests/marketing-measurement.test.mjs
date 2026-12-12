import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeMarketingWindow as summary,compareMarketingWindows as compare} from '../src/lib/marketing-measurement.js';
const a={product:'velyqua-website',channel:'organic-search',startDate:'2026-11-01',endDateExclusive:'2026-11-08',timeZone:'Asia/Singapore',definitionVersion:'pmi-aggregate-v1',evidenceState:'unverified'};
test('unknowns stay unknown; measured zero remains zero',()=>{
  const x=summary({...a,searchImpressions:0,searchClicks:0,eligibleSessions:10,convertedSessions:0});
  assert.equal(x.counts.qualifiedEnquiries,null);assert.equal(x.searchCtr,null);assert.equal(x.sessionConversionRate,0);
  assert.equal(x.independentlyVerified,false);assert.equal(x.publicationAuthorized,false);
});
test('ratios use matched denominators; enquiry count is separate',()=>{
  const x=summary({...a,searchImpressions:100,searchClicks:10,eligibleSessions:20,convertedSessions:2,qualifiedEnquiries:3});
  assert.equal(x.searchCtr,.1);assert.equal(x.sessionConversionRate,.1);assert.equal(x.counts.qualifiedEnquiries,3);
});
test('reject invalid counts, dates and unrecognized fields',()=>{
  for (const patch of [{searchImpressions:4,searchClicks:5},{eligibleSessions:1,convertedSessions:2},{eligibleSessions:-1},{startDate:'2026-02-30'},{contactEmail:'fixture@example.invalid'}]) assert.throws(()=>summary({...a,...patch}),TypeError);
});
test('compare only adjacent equal-duration compatible windows',()=>{
  const b={...a,startDate:'2026-11-08',endDateExclusive:'2026-11-15',searchImpressions:30};
  assert.equal(compare({...a,searchImpressions:10},b).deltaCounts.searchImpressions,20);
  assert.equal(compare(a,b).deltaCounts.searchImpressions,null);
  assert.throws(()=>compare(a,{...b,channel:'direct'}));
  assert.throws(()=>compare(a,{...b,endDateExclusive:'2026-11-16'}));
});
