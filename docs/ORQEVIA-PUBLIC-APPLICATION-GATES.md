# ORQEVIA public application creation — staged release gates

## Current candidate
The public studio creates a deterministic, portable project brief with proposed screens and acceptance criteria. The provider-neutral gateway composition module defaults to disabled and has no public inference route. Neither a generated brief nor a provider response grants execution authority. The private ABEX workspace is not a public execution environment.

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
