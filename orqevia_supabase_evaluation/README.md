# ORQEVIA independent Supabase evaluation

Decision status: alternative candidate only; Django/PostgreSQL PR #233 remains the qualified baseline. No cloud project is linked, no existing database is targeted, no secret or real customer data is required, and no production routes are changed.

The GitHub-hosted disposable runner initializes a new CLI project, launches local Docker services, applies a synthetic-only workspace table, and exercises Auth and PostgREST using two unrelated users and an anonymous client. The CLI is pinned to 2.75.0 for reproducibility of this experiment, not a recommendation for production. Upgrade and image-digest qualification are required before adoption. Do not use the test schema or development keys in production. Email confirmation is intentionally disabled only in this disposable experiment, and email delivery is not qualified.

## Acceptance and adoption gates

- Exact-head local stack startup and Auth login, owner CRUD, cross-user and anonymous denial, owner spoofing and stale conditional write tests.
- Follow-up: verified email via local mail capture, recovery and token revocation, abuse limits, immutable server-enforced generation/revision compare-and-swap, quotas, complete declarative validation, storage isolation, backup/restore across independent installations and production role separation.
- Benchmark equivalent tests against the existing Django candidate; choose one authoritative identity system only after evidence.
- Test Django integration using validated identities with explicit token issuer/audience/signature/expiry enforcement and owner-scoped authorization. Do not expose a service-role key or use service-role bypass for customer requests.
- Qualify Docker Compose production self-hosting separately, TLS, host firewall, protected Studio, secret rotation, resource monitoring, backup and recovery, update process and isolation of customer-generated code.
- UI remains a separate release gate: dedicated monochrome identity, accessible keyboard navigation, mobile and desktop acceptance, complete loading/error/empty states, real account and workspace actions, and independent design review.
- No ABEX dependency, production exposure, migration of any existing database, compulsory AI provider or paid service without explicit approval.

Run this experiment only in a fresh GitHub-hosted runner, never in an existing local project. The workflow generates the CLI config at execution time. No production migration is committed. See https://supabase.com/docs/guides/local-development/cli/getting-started and https://supabase.com/docs/guides/self-hosting/docker.
