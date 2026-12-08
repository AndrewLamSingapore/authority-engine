# ORQEVIA public application creation — staged release gates

## Current candidate
The public studio creates a deterministic project brief and the keyless Creation Engine assembles approved inventory, task and contact applications with temporary browser records, CRUD, calculated metrics and JSON export. These are development-branch capabilities pending release verification, not hosted customer applications. The provider-neutral gateway composition module defaults to disabled and has no public inference route. Neither a generated brief nor a provider response grants execution authority. The private ABEX workspace is not a public execution environment.

## Milestones (not release claims)
1. Qualify keyless studio: build, browser acceptance, keyboard and mobile flows, JSON export, no unexpected network calls.
2. Establish tenant identity, authorization and isolated project storage with ownership checks on every read/write. Test cross-tenant denial and deletion.
3. Implement durable atomic account/global quota reservation, concurrency limits, maximum cost, timeouts, provider rate limits and emergency disable. Do not trust client account IDs or budgets.
4. Add a server-only DeepSeek adapter, using a separate dedicated secret configured outside Git. Validate model availability, commercial terms, data processing and maximum request cost before enabling. Test with fake provider first.
5. Generate strictly validated application specifications, then source artifacts with file count, path, size and dependency allowlists. Treat generated output as untrusted.
6. Build and test in disposable isolated workers: no private network, no host mounts, no secrets, restricted outbound network, resource/time limits, approved dependencies. Never execute generated code inside the gateway server.
7. Provide separate-origin previews with restrictive content policy and authenticated access; export source, record provenance and require explicit publish approval. Roll back failed releases.
8. Pilot with one inventory CRUD app and a few invited users. Measure success, security, latency and per-project cost before public registration.
9. Add billing, abuse monitoring, customer support and incident/deletion procedures before expanding.

## Activation gate
A new DeepSeek key is deferred by owner decision. Do not reuse private credentials. The gateway must remain disabled until durable identity/quota services, qualified provider adapter, privacy and cost review, sandbox and acceptance evidence are complete. A secret alone is not sufficient. No public API key is necessary for the keyless preview.

## Ownership
Singaporean-origin development is a positioning goal. Establish contributor IP assignments, third-party license register and the boundaries of proprietary versus open-source components before asserting exclusive ownership. The existing ORQEVIA repository advertises MIT licensing; do not claim already released code is exclusive or revoke existing rights.

## Public evidence register — Creation Engine v1
- [Public pull request #226](https://github.com/AndrewLamSingapore/authority-engine/pull/226) — changes, review and CI history.
- [Creation engine](../src/lib/orqevia-creation-engine.mjs), [interactive UI](../src/components/OrqeviaCreationStudio.jsx), [engine tests](../tests/orqevia-creation-engine.test.mjs).
- [Provider-neutral gateway](../server/orqevia/gateway.mjs), [gateway tests](../tests/orqevia-gateway.test.mjs).
- The UI has an inspectable specification and explicit export. No arbitrary code is evaluated; no AI key, provider request, durable data store or deployment is needed for this prototype.
- Duplicate hero actions have been removed; the evidence walkthrough, public source links, security boundaries and existing routes are retained.
- Browser state is temporary. Export before replacing or refreshing the application. Use synthetic data only.
- Pending gates: final branch CI and independent desktop/mobile browser acceptance of the new controls; tenant authentication and persistence; atomic quota implementation; dedicated DeepSeek activation; safe generated-code execution and deployment. Do not equate preview build success with release acceptance.

## Portable recovery candidate
This follow-up adds explicit save and restore of the existing application JSON format. It validates the schema, supported template, record identifiers, field values, record cap and 512 KiB size limit before replacing an application. It does not evaluate imported code, upload the file, or store it in a hosted database. The user must explicitly confirm replacement of the current temporary application. Exported files are unencrypted and remain under the user's control; use synthetic data during public demonstrations. This is portable file persistence, not automatic cloud persistence, customer accounts or version history. Test the export-refresh-import round trip and invalid-file recovery on desktop and mobile before publication.

## Monochrome persistent studio candidate — owner reference
The owner-supplied manifesto is the visual reference: black ground, white wordmark and copy, neutral gray secondary copy, restrained gray dividing rules and rounded outline. The public ORQEVIA route, planner, creation studio and generated application controls adopt the same scoped palette; unrelated Authority Engine portfolio routes are unchanged. Source styling is not a visual acceptance certificate. Inspect desktop and mobile captures, keyboard focus, contrast, overflow, and all interactive states before a release.

Device persistence is explicit opt-in for one application in one browser profile. Only committed valid records and specifications are saved; on reload the saved copy is validated. A conflicting stored value is detected before a write, but browser localStorage does not provide an atomic multi-tab transaction, so use a single editing tab. Storage failures are surfaced without claiming successful saving. Removing the saved copy requires confirmation and leaves current in-memory work intact. Device storage and exported JSON are unencrypted and synthetic-only; clearing browser data removes the saved copy. No hosted account, cross-device sync, protected customer database, or customer application hosting is implemented. Browser acceptance checks cover reload, deletion persistence, explicit removal and monochrome tokens; visual assessment remains separate.
