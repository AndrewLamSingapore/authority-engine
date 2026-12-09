# Backend consolidation and branch retirement — 2026-12-09

Status: selected architecture and retirement plan; not a runtime deployment or completed branch deletion.

## Decision
Authority Engine remains the public React/Vite portfolio, evidence and discovery surface. ORQEVIA owns Python intelligence, execution, authenticated services and domain records. Preserve the already merged default-disabled storage boundary (#231). Select the independently qualified Django/PostgreSQL foundation (#233) for subsequent owner-repository integration, subject to current-source qualification, and do not expose a second public identity or application frontend. PostgreSQL is a candidate, not an assertion of a running service. The existing authenticated runtime is not migrated by this decision.

## Candidate disposition
| Source | Exact reviewed head | Historical CI | Disposition |
| --- | --- | --- | --- |
| [#233](https://github.com/AndrewLamSingapore/authority-engine/pull/233) | `be7c45d691b2f64941ac2e3161b4f2672cd9cab3` | [Python acceptance](https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47851973718) | Preserve as canonical staging candidate; qualify in ORQEVIA; do not deploy or delete yet. |
| [#234](https://github.com/AndrewLamSingapore/authority-engine/pull/234) | `94552e58abc2cf3747d6b92dd007cc20633f55d1` | [Supabase evaluation](https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47854277411) | Retire as competing implementation; preserve evaluation, RLS and attribution evidence. No deletion of any running Supabase service, project or data is authorized by this decision. |
| [#235](https://github.com/AndrewLamSingapore/authority-engine/pull/235) | `73e7cabf2aa6006a50776f6f90edf3ce23052059` | [Python acceptance](https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47872110772) | Retire duplicate frontend as deployment candidate; preserve unique lifecycle, portability, history, isolation and inventory tests for selective owner-repository integration. |
| [#228](https://github.com/AndrewLamSingapore/authority-engine/pull/228) | `6dc6f884acb3c14cd4437aebcd8bc1ef69cafb4f` | Core subsequently integrated by [#230](https://github.com/AndrewLamSingapore/authority-engine/pull/230) | Verify equivalence before retiring the reference. |

No new identity provider, cloud service, account migration, API exposure, paid infrastructure or credentials are introduced. Require current-head CI, owner isolation and non-superuser RLS, abuse and recovery controls, HTTPS, backup/restore, portability and frontend contract parity before deployment.

## Branch cleanup
Observed baseline: `7b8d123c6e452bea2c89457c6a224ff856404323`. At inventory time there were 172 non-main branch names and no open PRs. The following references were confirmed ancestors of that baseline:
- `codex/abex-authority-dependency-closure`: `0e9e8fb51a7c53314f5ec22ded9c6b1fc7a06868`
- `codex/abex-build-dependency-integration-20261013`: `b4ee8690ac0bc80be32ea5142c465d2eedcafa02`
- `ux/anonymous-first-visitor-20261208`
- `ux/public-viewer-clarity-20261208`
- `fix/portfolio-v3-manifest-parity-20261208`
- `independence/consolidated-recovery-20261205`

These are deletion candidates, not a deletion receipt. Re-fetch the current head, ensure the ref is unchanged, ensure it is not a protected or active release branch and verify no open PR uses it before deleting. Preserve main and all unique unqualified work. Never force-update main, rewrite history or delete databases.

The divergent `dependabot/npm_and_yarn/vite-8.3.5` candidate changes only package.json and package-lock.json; main uses Vite 8.4.1 and its dependency audit passed. Retire the obsolete update after rechecking its exact head and dependency diff. Several December 5 candidates were superseded by merged #198, #204, #206, #207 and #208; review current file equivalence or successor behavior before removing their refs. A nonzero ahead count is not proof of unique functionality (squash merges). Retain uncertain branches until file-level reconciliation and preserve exact candidate evidence before removing unmerged refs.

## Release gates
1. Reconcile candidate source in owning ORQEVIA repo; preserve tests, no parallel frontend.
2. Run exact-head quality, security, data isolation, recovery, portability and browser acceptance.
3. Record branch-by-branch disposition and deletion receipts; re-inventory remote refs.
4. Publish only validated changes and match GitHub revision to live deployment and independent public acceptance.

Baseline evidence: [quality and production smoke](https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47984364726), [public browser evidence](https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47984364841), [mirror workflow](https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47984364793). Historical green tests do not establish current candidate production readiness.
