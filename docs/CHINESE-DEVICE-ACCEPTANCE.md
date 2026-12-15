# 中文体验实机验收 / Chinese experience device acceptance

A CI browser pass is not an iPhone Safari, WeChat or mainland carrier pass. This protocol is read-only except for synthetic data held in the local browser; do not submit a contact form, disclose credentials or use actual customer records.

## Preconditions

- Confirm the production revision against the reviewed main SHA using the public /api/health response.
- Record local date/time, device model, iOS version, browser and connection type (Wi-Fi or mobile data); record whether a VPN is active. Do not record IP, street address, account identifiers or credentials.
- Run on physical iPhone Safari and WeChat's built-in browser, on a mainland connection. A desktop WebKit or iPhone emulation receipt is supplementary only.

## Acceptance steps

| Check | Procedure | Pass criterion |
| --- | --- | --- |
| Entry | Open https://authority-engine-app.vercel.app/zh-CN.html in a fresh tab. | Page renders with readable Chinese, no blank page, horizontal overflow or required third-party sign-in. |
| Navigation | Open the gateway and all six Chinese product overviews. | Correct product and Chinese text; returning to the overview works. |
| Language | On ORQEVIA, tap English, reload, then switch back to Chinese. | Language, links and document state remain consistent. |
| Interactive controls | Use synthetic inventory records; create a checkpoint and opt into local saving. Reload and inspect recovered records. | Correct recovery, clear validation and no unexpected network write. Remove the synthetic local saved copy after testing. |
| Contact | Type a synthetic draft, switch language, inspect the draft. Do not submit. | Draft survives; Chinese labels and English labels are readable. |
| Typography | Test default text size, increased browser text size where available, portrait and landscape. | No clipped controls; text remains readable and navigation usable. |
| Film | Open the film from the portfolio, play/pause manually and inspect Chinese subtitles. | No autoplay; playback and subtitle selection work. |
| Connectivity | On Wi-Fi and mobile data, open fresh tabs on homepage, gateway and ORQEVIA. Record time until usable and any errors. | Successful render in each observed condition; any slow or blocked route is documented, not averaged away. |

## Evidence and limits

Record pass/fail/not tested for every row and both browsers. Capture screenshots without personal data if a failure occurs. Record the exact production SHA, device and network type, not an inferred location. An observation applies only to the tested revision and connection. Do not certify all of China from a single connection. Baidu indexing and domestic hosting compliance are separate checks. If the health endpoint is inaccessible, record the revision as unverified. A subjective 10/10 UX rating requires human review, not just automation.

## Owner-reported physical-device observations — 2026-12-15

The owner reported six successful observations via the physical-device checklist:

| Observation | Owner report |
| --- | --- |
| Chinese homepage loads quickly and correctly | Pass |
| Fonts are comfortable and professionally presented | Pass |
| Navigation and touch controls work naturally | Pass |
| ORQEVIA switches languages correctly | Pass |
| No horizontal scrolling or clipped content | Pass |
| Website works inside WeChat | Pass |

These are direct owner-reported observations, not an automated test receipt. The production alias was independently observed as READY at revision `3c97747e7516122b44dd1f42afa5d00dbe3dda5a` when recording this report; the exact revision at the moment of the device observations was not supplied. Device model, iOS version, carrier, VPN state, measured timings, and separate Safari/WeChat test matrices were not supplied. No claim of nationwide connectivity, all-device compatibility, or full protocol completion is made. Remaining checks include synthetic recovery, draft preservation, increased text size, orientation, film playback, and connection-specific coverage where not otherwise verified. Recheck affected routes after subsequent publication.
