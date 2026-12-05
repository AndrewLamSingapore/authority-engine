# Independent ecosystem installation / 独立安装验收

Snapshot: 5 December 2026. The [source inventory](ECOSYSTEM-SOURCE-LOCK.json) pins ten canonical revisions and nine separately qualified candidate snapshots (21 recorded successful workflows across the nine candidates). None of the website candidates has been promoted by this procedure. Use the exact commit, not a branch name or latest PR head. The Authority Engine pin intentionally refers to the qualified parent of the inventory refresh to avoid claiming the untested update is qualified.

## 1. Acquire and verify source

On an authorized acquisition computer with Git and Python, review the public history and license before fetching. Check disk capacity. Keep canonical and candidate packages separate. Follow the [source recovery procedure](ECOSYSTEM-SOURCE-RECOVERY.md) to back up, verify and restore each pin to a new bare repository. Inspect and check out into a disposable local working copy only after verification. Retain the original lock, source receipts and independently trusted hashes. Do not replace an existing working directory or push to a remote. Initial acquisition needs connectivity.

## 2. Six bounded Python applications

Run from the corresponding reviewed candidate checkout. No paid inference or private runtime configuration is needed. Commands below are documented entry points; the observed CI passes are not receipts for ABEX or DELL.

| Repository / candidate | Build or run | Verify |
| --- | --- | --- |
| Maxwell #16 | `python scripts/build_portable.py --output release/maxwell.pyz` | `python -I -S release/maxwell.pyz --operation unstuff --size 40ft --cartons 800 --skus 20 --crew 4 --json` |
| Sky Tablet #51 | `python labs/cloud/build_portable.py --output release/genesis.pyz` | `python -I -S release/genesis.pyz geometry --height 146.5 --side 230.3 --scale 43200`; `python -I -S release/genesis.pyz cosmic --seed 20261204` |
| The Portal #158 | `python -I -S scripts/portable-discovery.py --language zh-CN --entry "如何减少城市用水浪费？"` | Three unperformed hypotheses, no sources, zero model calls or archive matches |
| Living Worlds #99 | `python -I -S scripts/portable-tabletop.py < practice-journal.json` | Use the explicit synthetic journal below; derived state must match the owning rules |
| VELYQUA #146 | `python -I -S scripts/portable-aquarium.py --scenario baseline --percentage 25 --source-nitrate 5` | Synthetic-only recommendation and 23.8 mg/L arithmetic estimate; no real tank inference |
| ORQEVIA #527 | `python -m scripts.build_portable_execution --output release/orqevia-execution.pyz` | `python -I -S release/orqevia-execution.pyz --quantity 800 --units 70` |

Python 3.12 with SQLite and zlib is a common candidate runtime; confirm the target version and standard library modules first. Copy the three generated .pyz archives and the three single-file scripts separately, with independently trusted source and output digests. Source and archive bytes can be checked before execution. Use Python isolated mode as documented. Do not infer that -I -S disables all networking; qualify actual host network isolation separately. Avoid changing network settings of a machine providing essential services. Build in a disposable directory, never overwrite an existing archive.

For Living Worlds create a fictional JSON input file:

```json
{"version":1,"actions":[{"type":"MOVE","destination":"lantern-market"}]}
```

In PowerShell use `Get-Content -Raw practice-journal.json | python -I -S scripts/portable-tabletop.py`. Expected state: location lantern-market, revision 1, two action points, active. The browser journal and Python replay remain separate. No live saved game is needed.

ORQEVIA should report 12 batches, 40 unused units, valid receipt and chain, invalid deliberately modified receipt, PARTIAL verification and no signature. No production authority. Maxwell is a teaching estimator, not a commercial quote. Sky Tablet uses illustrative geometry and synthetic astronomy, not verified historical claims. The Portal produces conceptual scaffolds, not findings. VELYQUA uses fictional scenarios only, not animal-care instructions. None is the entire hosted product.

## 3. Other repository surfaces

- Authority Engine: build the self-contained Chinese overview and package/verify with `scripts/china_publication.py` as described in [portable China recovery](PORTABLE-CHINA-RECOVERY.md). Use a real approved origin for publication or an example origin for isolated testing. No Vercel deployment.
- Flask #12: follow the owning README to acquire platform-specific wheels, record hashes, verify, install from local files with no index, run the disposable tests, and exercise SQLite recovery. Never copy the submitted coursework database or credentials. The wheel inventory is a byte-integrity record, not a universal dependency lock.
- VELYQUA Website #34: use its owning lockfile and local build/test procedures. Full offline Node dependency acquisition and Chinese-hosted availability are not qualified by the source tests.
- GitHub profile: preserve the source and evidence directory; no runtime installation.

Full web applications require their separately reviewed dependencies, assets and service contracts. Do not equate a portable computational demonstration with full product independence.

## 4. Host acceptance record

For ABEX and DELL independently, record: host alias (not private network address), UTC timestamp, reviewed source commit, Python/OS/architecture, artifact SHA-256, dependency acquisition evidence, exact invocation, exit status, observed numerical/state result, network isolation method, elapsed time, disk use, and any failure. Keep private host paths and records local; publish only deliberately reviewed non-sensitive outcomes. Do not run physical-device controls, restore production databases, initiate paid inference, or change existing deployments. A fixture failure must remain a failure, not be waived.

Current status: all listed candidate snapshots have recorded passing workflows; actual physical-host installation, full application restoration and mainland carrier accessibility remain unverified. No automatic deployment, remote write or commercial service activation is part of this runbook.

中文：固定版本、独立获取、校验哈希、在隔离环境中运行。六个便携 Python 实验不代表完整产品系统；ABEX 和 DELL 的实际安装与离线验收必须分别记录。保持 Vercel 暂停，不改动生产数据、账号、设备或云模型设置。
