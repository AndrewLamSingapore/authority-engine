# ORQEVIA account and cloud storage acceptance contract

This candidate contains a disabled server-only service, not deployed customer authentication or a database. Existing local application exports continue to work. The public browser must not be given a private service key.

## Proposed isolated deployment

Use a dedicated ORQEVIA development project and separate production project after owner-approved infrastructure selection. Do not repurpose existing unrelated database projects. Choose a jurisdiction and retention policy after reviewing the intended customer markets. Begin with synthetic data and invited test accounts.

## Identity and data ownership

- Verify identity-provider sessions server-side, including expiry, issuer, audience, signature and applicable revocation. An unsigned client account ID or user-editable metadata is never authority.
- Derive owner identity from the verified session; scope every read, insert, replace and delete by owner plus application identity.
- Enforce database-level row isolation independently of application code. Deny anonymous access, prohibit ownership reassignment, and apply least-privilege credentials. Verify using two real test identities and an unauthenticated client.
- Use a unique owner/application key and an immutable server-generated UUIDv4 generation for each newly created incarnation. Require both expected generation and revision in the same atomic owner-scoped replacement/deletion predicate; never reuse a generation or silently overwrite a competing change. The revision starts at 1 and can reach Number.MAX_SAFE_INTEGER, but further increments are rejected before writing. Terminal rows remain readable and deletable.
- Validate declarative specifications and bounded records on the server. Treat text as data. No generated code execution, provider inference, or deployment rights arise from a saved application.
- Implement cloud version archive support only after the version history UI and schema are qualified. This candidate stores current application data only.

## Mandatory release gates

1. Dedicated staging target and verified project ownership; no production or unrelated database changes.
2. Real identity-provider session tests: missing, expired, forged, revoked, wrong-audience and valid sessions.
3. Database isolation tests: own-account success, cross-account denial for all operations, concurrent update rejection, stale generation rejection after delete/recreate, terminal revision handling, and anonymous denial.
4. Server-side quotas for body size, account storage, record count, request rate, and concurrent requests. Verify storage failure handling and backup/restore.
5. Monochrome sign-in, sign-out and workspace flows with keyboard accessibility, clear save status, explicit deletion, and no misleading sync claims.
6. Review privacy notices, data export/deletion, backups, retention, incident procedures and audit logs before accepting real customer records.
7. Preview and staging browser evidence; independently verify production revision after approval. Keep live AI generation disabled until the separate provider and quota gates are satisfied.

No production credentials, account records, migration, customer data or paid infrastructure are activated by this source candidate.
