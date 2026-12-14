# Authority Cinematic Experience Standard · v1

## Scope
A shared public design contract, not a shared runtime or a claim of production acceptance. Products retain separate authority, data, secrets, budgets and release processes.

1. **Art direction:** use a project-specific master illustration or genuine evidence image. Do not replace real operating records with generated art. Explicitly label conceptual, historical and promotional illustrations.
2. **Provenance:** record source path, original commit, creator/provider if verified, model/prompt if available, usage rights, dimensions, checksum and any edits. Unknown fields stay unknown. Do not invent a generation model.
3. **Delivery:** prefer locally hosted WebP/AVIF with explicit dimensions; provide meaningful alt text, mobile crops and still fallbacks. Use original SVG logos where appropriate. Avoid making external image services or WebGL necessary for entry.
4. **Motion:** use small, intentional CSS/Web Animations transforms; no mandatory opening, autoplay sound or camera motion. Honor reduced motion, keyboard focus, native scrolling and pause/replay. Avoid infinite animation by default.
5. **Performance:** target a compressed hero under 300 KB where practical; lazy-load below-fold art, test image failures and slow connections. Keep operational tables and forms readable.
6. **Verification:** source review, build and automated checks; inspect preview on desktop and narrow screens; record actual physical-device checks separately. Confirm production revision and public URL, then inspect runtime errors. A preview or source commit is not a verified production release.
7. **Boundaries:** no unapproved AI calls, billing, database migrations, auth changes or private runtime access. Preserve historical releases.

## Reusable reference implementation
Authority Engine `/cinematic` is the image-led showcase: nine narrative chapters connecting operating experience, completed applied AI study, applied analytics, ongoing cloud learning and the five flagships, a three-world selector, opt-in motion and reduced-motion CSS. See [journey evaluation](CINEMATIC-JOURNEY.md) and [whole-site evaluation](WHOLE-SITE-EVALUATION-20261202.md). Local asset copies retain the original Git blob content; no generative requests are made.

| Asset | Source | Provenance |
|---|---|---|
| portal.webp | [The Portal](https://github.com/AndrewLamSingapore/the-portal/blob/main/portal-cinematic.webp) | PR #34, 2026-08-31; original model/prompt unverified |
| ashen.webp, neon.webp, expedition.webp | [Living Worlds cast art](https://github.com/AndrewLamSingapore/living-worlds/tree/main/assets/worlds) | PR #11, 2026-08-31; original model/prompt unverified |
| sky.webp | [Sky Tablet](https://github.com/AndrewLamSingapore/sky-tablet/blob/main/sky-atmosphere.webp) | Interpretive artwork; not an archaeological scan or historical reconstruction |
| orqevia.svg | [Portfolio ORQEVIA mark](../public/brands/identity-candidates/orqevia.svg) | Matching published portfolio geometry; prior raster [provenance](https://github.com/AndrewLamSingapore/authority-engine/blob/3657b81f3770b6b0e5c6b7629fe6921560410942/public/brands/orqevia/provenance.json) retained in history |
| velyqua.svg | [VELYQUA icon](https://github.com/AndrewLamSingapore/velyqua/blob/main/assets/icon.svg) | Official brand icon |

The October Higgsfield promotional campaign is separate from the August key art. Preserve source links; do not imply a new license or third-party reuse rights.

## Product adoption
THE PORTAL and Living Worlds supply the established image-led patterns. Sky Tablet uses pre-rendered media and still fallbacks. ORQEVIA and the VELYQUA app should retain task-first UI; cinematic material belongs on public walkthroughs and product introductions. VELYQUA's marketing site should offer a strong static fallback for its Three.js hero. The Maxwell toolkit and Flask portfolio should prioritize accessible practical demonstrations. The profile README should link to the collection rather than duplicate runtime behavior.
