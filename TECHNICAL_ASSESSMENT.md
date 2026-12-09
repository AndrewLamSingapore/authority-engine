# Technical assessment and independent reproduction

Repository: `authority-engine` · Prepared 2026-12-09 · AI-assisted documentation, source/README inspection only; no fresh execution or independent interview certified.

## Technical description

Public evidence and professional portfolio. The public content reader filters drafts and versions, constructs a published-only query, applies a timeout and normalizes results before presentation.

## Source and architecture inspection

[src/lib/insights.js](src/lib/insights.js): `fetchPublishedContent`, `validInsightSlug`, `normalizeArticleList`; [project registry](src/data/repository-profiles.json); [package scripts](package.json).

Trace inputs, transformations, outputs, state ownership, dependency boundaries and error handling in the linked implementation. Review the owning README for broader architecture and deployment context.

## Clean-environment reproduction exercise

Use a fresh disposable checkout, no owner secrets or production data. Record OS, architecture, tool versions and exact commit before executing. Use the repository's documented tool versions, lockfiles and setup requirements; if unavailable, record the blocker rather than silently substituting.

```sh
git clone https://github.com/AndrewLamSingapore/authority-engine.git
cd authority-engine
git rev-parse HEAD
npm ci
npm run lint
npm run check:server
npm run test:authority
npm run build
```

Commands are proposed from existing documentation/manifests, not a report of commands executed by the author of this assessment. Record dependency versions, exit codes, test counts and actual outputs. Do not use live accounts or production services for destructive tests.

## Independent challenge and acceptance criteria

Inject a mock fetcher returning a non-OK response, a JSON object lacking `result`, and a valid result; verify the first two reject and the third returns the result. Try slugs containing `/`, whitespace and 201 characters; expect false. Explain why `credentials: omit` and published-only filtering matter. Record test results and whether the build requires external services.

Pass only the exercised scope if observations match expectations; otherwise record discrepancies and reproduce failures. Preserve sanitized logs or screenshots and link the tested revision.

## Technical interview (suggested 30–45 minutes)

1. How does the AbortController handle caller cancellation and timeouts?
2. Why are drafts and versions excluded, and what security does this not establish?
3. How do anonymised operating records differ from synthetic examples and measured business outcomes?
4. Trace one repository registry entry to the rendered portfolio; modify a fixture and demonstrate the result.

Require a live source walkthrough and a small modification in a disposable checkout; rerun relevant tests and explain the result. Score each answer 0 (unsupported), 1 (partial), or 2 (accurate and evidenced). Record the live exercise separately as pass/fail/not attempted. Do not use an AI-generated answer as proof of personal competence.

## Evidence and limitations

Dataset coverage is not profit, savings or a causal outcome. Source tests do not establish live deployments or authenticated runtime integrity.

[Public CI history](https://github.com/AndrewLamSingapore/authority-engine/actions) is separate from this assessment. Existing CI evidence must be tied to the exact tested revision. Owner self-test, AI-assisted review, independently reproduced code and independently assessed personal competency are distinct.

## Reviewer record (not yet completed)

| Field | Result |
| --- | --- |
| Reviewer and independence | Not recorded |
| Commit / OS / dependency versions | Not recorded |
| Commands / actual outcomes / artifact links | Not executed in this assessment |
| Reproduction verdict | Not assessed |
| Interview score / live modification | Not assessed |
| Authorship and AI assistance disclosure | Confirm with candidate and commit evidence |
| Discrepancies and follow-up | Not assessed |

## Ecosystem technical assessment registry

- [authority-engine](https://github.com/AndrewLamSingapore/authority-engine/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [orqevia — PR #582](https://github.com/AndrewLamSingapore/orqevia/pull/582) — assessment guide submitted through protected-branch review; see PR for publication status.
- [velyqua — PR #166](https://github.com/AndrewLamSingapore/velyqua/pull/166) — assessment guide submitted through protected-branch review; see PR for publication status.
- [velyqua-website](https://github.com/AndrewLamSingapore/velyqua-website/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [maxwell-operations-toolkit](https://github.com/AndrewLamSingapore/maxwell-operations-toolkit/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [the-portal](https://github.com/AndrewLamSingapore/the-portal/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [living-worlds](https://github.com/AndrewLamSingapore/living-worlds/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [sky-tablet](https://github.com/AndrewLamSingapore/sky-tablet/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [lam-flask-portfolio](https://github.com/AndrewLamSingapore/lam-flask-portfolio/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.
- [AndrewLamSingapore](https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/TECHNICAL_ASSESSMENT.md) — assessment guide; reproduction and interview not certified.

