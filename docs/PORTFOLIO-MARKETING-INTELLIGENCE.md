# Portfolio Marketing Intelligence (PMI) — Phase 1
10 December 2026 | Source candidate, not a deployed service.

## Operating model
Extend [Growth & Opportunity Intelligence](GROWTH-OPPORTUNITY-INTELLIGENCE.md); do not create a duplicate CRM, agent hierarchy or publishing service. Authority Engine owns public positioning and editorial review. ORQEVIA may later prepare bounded research and release-derived briefs through its existing governance; no runtime integration is activated. The existing protected Authority evidence candidate and draft endpoints retain their approval, redaction and publication boundaries. Each product keeps its own source, deployment, audience and data. PMI planning is neither release approval nor permission to publish.

| Product | Audience hypothesis | Desired next action |
| --- | --- | --- |
| Authority Engine | Operations / AI hiring and collaboration stakeholders | Qualified role or collaboration enquiry |
| ORQEVIA | Teams evaluating governed AI workflows | Scoped synthetic workflow discussion |
| The Portal | Curious learners and discovery collaborators | Try local discovery or give feedback |
| VELYQUA | Aquarium / aquaculture operators | Permissioned problem interview or pilot discovery |
| VELYQUA Website | Prospective aquatic technology users | Qualified product enquiry |
| Living Worlds | Tabletop and narrative players | Try practice and provide feedback |
| Sky Tablet | Research and education audiences | Explore source-linked learning and corrections |
| Maxwell | Singapore container operations prospects | Scope a service enquiry, separate from illustrative toolkit |

These are hypotheses, not proven segments or customer adoption. Keep VELYQUA product and website campaign attribution distinct but deduplicate shared business outcomes privately.

## Release-to-market contract
1. Observe a release candidate with exact owning repository and commit. Collect CI and deployment evidence separately.
2. Create a deterministic planning brief using `src/lib/marketing-brief.js`. A supplied reference is not independent verification. A merge alone is never deployment evidence.
3. Review positioning, evidence, claim limits, privacy, bilingual meaning, audience and CTA. Verify cited evidence against source and actual runtime; no unsupported performance, adoption or commercial availability claims.
4. Use the existing authorized evidence-to-draft workflow if appropriate. Publication and each external channel require separate approval and confirmation. Reuse the existing release reservation mechanism when qualified; do not assume it is deployed.
5. Record aggregate outcome evidence, compare against baseline, and revise the hypothesis.

## Measurement dictionary (proposed)
| Metric | Definition | Owner / source |
| --- | --- | --- |
| Qualified enquiry | Unique reviewed inbound request matching the intended audience and problem | Protected opportunity record |
| Enquiry conversion | Qualified enquiries / eligible sessions, only for a matched period and channel | Approved aggregate analytics plus private review |
| Pilot qualification | Consent-based problem and feasibility review completed | Product owner |
| Search visibility | Search impressions and clicks; AI referrals separately when observable | Verified search console or referral reporting |
| Release-to-draft time | Elapsed time between observed eligible release and reviewed draft | Release and editorial receipts |
| Evidence coverage | Reviewed factual claims with traceable evidence / reviewed factual claims | Editorial checklist |
| Distribution outcome | Confirmed publication and channel URL, distinct from drafts or attempts | Channel receipt |

No baseline, traffic, conversion or revenue figures established. Missing data remains unknown, never zero. Define timezone, date window, campaign, denominator and deduplication policy before comparison. No individual visitor identifiers, contact lists or commercial notes in public Git. No analytics tags, paid services, CRM, tracking pixels, outreach or external model credentials added.

## Initial backlog / acceptance
- PMI-001: deterministic planning brief, strict product/channel/revision fields and negative tests; draft-only, no network or publishing side effects.
- PMI-002: read-only public route and search visibility audit; baseline receipts and channel-specific gaps.
- PMI-003: qualified release handoff, independently checked source/CI/deployment identities, deduplication and existing review reservation compatibility.
- PMI-004: approved aggregate measurement and protected opportunity records; privacy, retention, consent and access review before provisioning.
- PMI-005: bilingual editorial templates and channel-specific drafts; explicit authorization, factual claim review and confirmed distribution.
- PMI-006: structured market research, customer discovery and weekly learning review; no unsolicited automation.

Run `node --test tests/marketing-brief.test.mjs` and existing lint/test/build gates. This phase creates no production endpoints, databases, private records or external accounts. Review source and CI independently; verify actual deployment only when a production change is intended.

## PMI-004 aggregate measurement reference

`src/lib/marketing-measurement.js` accepts only aggregate non-negative safe integer counts within explicit Singapore-date windows and a versioned definition. Unknown counts and undefined ratios are null, never silently zero. Search CTR uses clicks/impressions; session conversion uses unique eligible sessions with a qualified conversion divided by eligible sessions. Qualified enquiries are a separate reviewed count, not interchangeable with converted sessions. Upstream consent, deduplication, attribution, bot exclusion, data minimisation, retention, and evidence validation are required and are not implemented here. Comparisons require adjacent equal-duration windows and identical product, channel and definition. The reference neither accesses providers nor proves evidence, enables analytics, stores data, or authorizes publication. Tests use fictional fixtures. Real metrics remain unknown until an approved provider and protected ingestion path exist.
