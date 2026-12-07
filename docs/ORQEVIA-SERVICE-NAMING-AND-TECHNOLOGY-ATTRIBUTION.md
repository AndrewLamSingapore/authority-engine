# ORQEVIA product naming and technical attribution standard

Owner-approved direction: give ORQEVIA services consistent product-facing names while explicitly identifying the real underlying technologies in course presentations, technical documentation and reproducibility instructions. Product names describe our integration and service boundaries, not authorship of upstream software.

| Product/service label | Underlying technology | Evidence/status as of 2026-12-07 |
| --- | --- | --- |
| ORQEVIA | React web interface | Existing creation prototype; permanent independent deployment not established |
| ORQEVIA Studio | React customer workspace UI | Planned full customer workspace; do not claim the 10/10 design target has been achieved |
| ORQEVIA Core | Self-hosted Supabase (Docker) | Local CLI/Docker synthetic evaluation candidate, PR #234; production self-hosting not qualified |
| ORQEVIA Data | PostgreSQL 17 | Independent Django/PostgreSQL acceptance passed in PR #233; Supabase-backed data evaluation separate |
| ORQEVIA Identity | Django Auth (qualified baseline); Supabase Auth (alternative) | Synthetic account/session qualification in baseline; Supabase candidate not yet selected; public registration, email verification and recovery not qualified |
| ORQEVIA Intelligence | Python / Django 5.2 LTS; optional DeepSeek and local AI models | Python/Django backend qualified in PR #233; model integration not established by this work |
| ORQEVIA Vault | Supabase Storage (proposed) | Planned; storage isolation and recovery tests outstanding |
| ORQEVIA Runtime | Docker / isolated application execution (proposed) | Customer execution/hosting not qualified; Docker development/CI scaffolding is not a customer runtime |
| ORQEVIA Control | Supabase Studio and/or Django Admin (proposed) | Administration integration not qualified |

## Instructor-facing presentation rule

On first appearance of each component use **ORQEVIA service name — underlying technology**. On architecture diagrams retain the underlying technology directly beneath each product label. Include a technology stack slide, actual versions from the tested commit/configuration, source repository, and evidence links. Distinguish implemented, tested, experimental and proposed work. Do not describe upstream technologies as proprietary inventions or claim production readiness based on CI alone.

Presentation wording: "ORQEVIA is our application creation and orchestration platform. The independent backend prototype uses Python, Django and PostgreSQL. We are evaluating self-hosted Supabase using Docker as an alternative infrastructure layer for identity, data and storage. React supports the existing web interface. GitHub Actions supplies automated qualification. Optional AI integrations and isolated customer application hosting remain future work."

For reproducibility identify the exact commit, commands, dependency manifests, environment requirements and acceptance results; never publish credentials, real customer data or internal endpoints. Retain applicable upstream licences and notices.

## Proposed infrastructure identifiers

- orqevia-local: disposable local development instance
- orqevia-test: isolated synthetic acceptance environment
- orqevia-staging: independent staging environment
- orqevia-production: future production environment
- orqevia-core: backend service
- orqevia-data: database service
- orqevia-backup: backup service

These are approved naming conventions for new resources, not a live migration. Do not rename existing Supabase projects, physical machines, deployed resources, endpoints, database tables or credentials without dependency review and rollback. Preserve no-ABEX, no-existing-database-modification and no-unapproved-expenditure constraints.

## Evidence and upstream references

- Django/PostgreSQL baseline: https://github.com/AndrewLamSingapore/authority-engine/pull/233
- Supabase evaluation: https://github.com/AndrewLamSingapore/authority-engine/pull/234
- Product navigation: https://github.com/AndrewLamSingapore/authority-engine/pull/232
- React: https://react.dev/
- Python: https://www.python.org/
- Django: https://docs.djangoproject.com/
- PostgreSQL: https://www.postgresql.org/
- Supabase: https://supabase.com/docs
- Docker: https://docs.docker.com/
- GitHub Actions: https://docs.github.com/actions

Check exact-head CI and update claims before any presentation or release.
