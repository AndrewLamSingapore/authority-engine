# 中国发行与独立恢复 / Portable China release and recovery

No new account, mirror, hosting or deployment is created by this procedure. Start from a reviewed checkout; the current portable package covers the Chinese **overview**, not all ten product runtimes.

## Read-only mirror verification

Gitee and AtomGit support HTTPS Git clone URLs:
- Gitee: https://help.gitee.com/enterprise/code-manage/代码托管/代码仓库/git%20clone或下载代码
- AtomGit: https://docs.atomgit.com/docs/help/home/general-reference/cli/

After the owner creates and reviews public mirrors (licenses, sensitive history, LFS, releases), run:

```sh
python scripts/china_publication.py verify-mirrors --forge atomgit --owner YOUR_VERIFIED_NAMESPACE --scope release
python scripts/china_publication.py verify-mirrors --forge gitee --owner YOUR_VERIFIED_NAMESPACE --scope all
```

`release` compares main and all tags, ignoring development branches. `all` compares all public branch and tag refs. Both fail if main is absent. They do not prove LFS object or release attachment parity. The command performs anonymous read-only Git operations with prompts and credential helpers disabled, never a push or delete. A failed request remains unverified.

## Build, package and recover without a hosting provider

```sh
python scripts/china_publication.py build --origin https://publication.example --output china-release
python scripts/china_publication.py package --directory china-release --output china-release.zip
python scripts/china_publication.py verify-release --path china-release.zip
python scripts/china_publication.py verify-release --path china-release
python -m http.server 8080 --bind 127.0.0.1 --directory china-release
```

Use the actual authorized HTTPS origin for a public release, not the example placeholder. Visit http://127.0.0.1:8080 locally for offline inspection. Record the archive SHA-256 in an independently trusted release record. The verifier checks exact expected files and checksums without extracting or executing the archive. Integrity is not a signature: a maliciously replaced archive and manifest require an independently trusted hash or signing receipt to detect.

Keep at least two independently controlled copies of a verified release. Do not overwrite previous recovery packages. Verify that product destinations are separately accessible; they still point to international sites. No mainland-accessibility, ICP or search-index claim follows from this package.

```sh
python -m unittest discover -s tests -p test_china_publication.py -v
```

Python standard library only; Git is required only for mirror inspection. No Vercel account, Node installation, model credentials or paid inference is required for the local overview build and recovery.
