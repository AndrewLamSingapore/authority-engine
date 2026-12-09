# Project Living Film — LF-002
Read-only GitHub source inventory and candidate change detection. This is not an automated film, a verified milestone classifier, or a publication authorization.

## Operation
The daily workflow runs at 17:20 UTC (01:20 Singapore time the following day), and can be dispatched manually. It discovers public repositories owned by AndrewLamSingapore, resolves default branch heads, sorts records and compares them with the latest successful scheduled or manual main-branch artifact. Pull requests exercise a fresh inventory without advancing the production baseline. The first run is a bootstrap, not a declaration that all repositories changed.

Run locally using Node 22:
```sh
node --test tests/living-film-sync.test.mjs
node scripts/living-film-sync.mjs --bootstrap /tmp/film-evidence
node scripts/living-film-sync.mjs /tmp/film-evidence/snapshot.json /tmp/film-next
```
GH_TOKEN is optional for public reads and must never be written to artifacts.

## Contract
snapshot.json contains schema version, owner, repository name, default branch, head SHA and archived flag. changes.json contains baseline/discovered/changed/no-longer-observed records and commit links. All records require editorial review; publication_authorized is always false. No private content, commit messages, credentials, generated narration, video or website data is ingested or written. A missing repository is an observation, not evidence of deletion. A changed commit is not proof of deployment, successful CI, independent validation or business outcomes.

## Reliability
API errors or invalid snapshots fail the run, and the last successful scheduled/manual artifact is retained for 30 days. Expired or unavailable baselines require an explicit recovery procedure, rather than silently treating changes as approved. The workflow is read-only, and does not commit snapshots or trigger production deployments. GitHub scheduling and retention are not guaranteed service levels. No new paid media provider is required; runner availability and limits still apply.

## Qualification
Verify unit tests, a successful live inventory, and a second run against a restored baseline. LF-003 will add evidence-backed milestone classification and stable scene mapping. LF-004 through LF-010 remain open. No replacement film may be published until playback, accessibility, narrative continuity, audio listening and physical device acceptance are satisfied.
