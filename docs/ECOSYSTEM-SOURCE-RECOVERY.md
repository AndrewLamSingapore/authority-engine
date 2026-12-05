# 十仓库源码恢复 / Ten-repository public source recovery

The dated [source lock](ECOSYSTEM-SOURCE-LOCK.json) records the actual main revisions observed on 5 December 2026. It separately lists selected candidate revisions whose recorded GitHub workflows passed. It is not a deployment manifest. A candidate is never chosen implicitly. The refresh records nine qualified candidate snapshots (including the consolidated Authority Engine #202 snapshot before this inventory update). The pin is an immutable reviewed commit, not a promise that the moving PR head is qualified. Superseded PRs #199–201 are no longer selected. The inventory does not include private machine state.

## Phase 1 — Source backup and recovery

Prerequisites: current Python 3.10+ and Git, storage for complete reachable commit history, network access for the initial acquisition. Start with one repository and check available disk space. Review public history and licensing before copying to an external host.

```sh
python scripts/ecosystem_recovery.py inventory
python scripts/ecosystem_recovery.py backup --repo maxwell-operations-toolkit --package recovery/maxwell-main
python scripts/ecosystem_recovery.py verify --repo maxwell-operations-toolkit --package recovery/maxwell-main
python scripts/ecosystem_recovery.py restore --repo maxwell-operations-toolkit --package recovery/maxwell-main --output recovery/maxwell-restored.git
```

For an explicitly selected candidate, include the same `--candidate 16` in all three commands and use different package and output paths. Repeat per repository, with no automatic promotion or remote push.

The initial backup fetches the exact pinned commit from its public GitHub URL and creates a Git bundle. The command actually imports the bundle into an isolated bare repository and checks its Git objects before accepting the package. Verification and restoration require no network. No source is checked out or executed. Retain the source-lock JSON and the independently trusted receipt digest with each package. Checksums establish consistency, not publisher authenticity; a changed bundle and receipt must be compared with trusted original records. Older snapshots can require the original lock and tool revision.

This is **source recovery**, not full application recovery. Git LFS payloads, release attachments, submodule repositories, package caches, secrets, model weights, databases, logs and private records are outside scope. A successful fixture test is not evidence that all ten real backups have been acquired. Large repositories require adequate disk space and a network that can reach the public source; no claim of mainland access is made.

## Phase 2 — independent installation qualification

Use each restored revision's own README and lockfiles. Keep dependencies cached after lawful initial acquisition. In an isolated disposable working copy, explicitly review source, install from the locked dependencies, and then run the owning project's tests. Do not execute arbitrary code from an unreviewed archive. Record exact revision, operating system, runtime versions, artifact hashes, network restrictions, test results and failure boundaries. Never use production credentials, existing user data, physical equipment or private database contents in recovery exercises.

| Repository | Recovery/acceptance surface |
| --- | --- |
| Profile | Source and evidence links; no application install |
| Authority Engine | Node static build; Python Chinese publication overview |
| ORQEVIA | Python public execution lab; private runtime requires its own authorized plan |
| Maxwell | Python module and unittest; no paid inference |
| Sky Tablet | Geometry experiment and Python parity checks at selected candidate |
| The Portal | Local discovery experiment at selected candidate |
| Living Worlds | Local tabletop rules and separate saved-practice fixture |
| VELYQUA | Expo and local synthetic decision rules |
| VELYQUA Website | Next.js static build and browser checks |
| Flask portfolio | Isolated virtual environment and test database; preserve existing coursework |

Known documented commands at the observed canonical revisions include Maxwell `python -m unittest discover -s tests -v`, ORQEVIA `python -m unittest discover -s tests -p test_public_execution_lab.py -v`, VELYQUA and The Portal `npm run verify`, and Flask `python -m pytest -q` after its requirements-dev installation. These are reference entry points, not freshly executed acceptance receipts. Full offline dependency acquisition, physical device validation, product functionality and recovery time remain to be measured.

See [the consolidated portable installation runbook](ECOSYSTEM-INDEPENDENT-INSTALL.md) for the six Python laboratories, static Chinese publication and separate Flask dependency acquisition. The runbook explicitly distinguishes host acceptance from CI evidence.

## 中国发行边界

该方案提供十个公开仓库的固定版本清单与源码恢复工具。首次下载需要网络，恢复与校验可以离线进行。候选版本必须明确选择；不自动发布、不启用云端模型、不接触私人数据。完整安装、国内网络可达性及真实设备验收需另行验证。
