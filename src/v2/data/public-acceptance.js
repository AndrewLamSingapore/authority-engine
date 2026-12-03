// Historical public browser evidence, not continuous monitoring or exhaustive acceptance.
export const publicAcceptance = {
  observedOn: '3 December 2026, 12:18 pm SGT',
  auditSource: 'https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/8a18ef3a8f2b678d32d43b3c7b6b5820c491bb93/.github/workflows/public-acceptance-20261203.yml',
  auditRun: 'https://github.com/AndrewLamSingapore/AndrewLamSingapore/actions/runs/47033894032/attempts/2',
  job: 'https://github.com/AndrewLamSingapore/AndrewLamSingapore/actions/runs/47033894032/job/144005980740',
  passed: 137, total: 137,
  browser: 'Chromium; 1440px desktop and 390px emulated mobile for all eight destinations; additional 320px and 768px for VELYQUA.',
  scope: 'Selected public routes, rendering, viewport fit, image and JavaScript error checks, safe UI interactions and Genesis read-only API responses. Discovery POST was intercepted with a synthetic error response; no live discovery generation or real submissions.',
  boundary: 'Dated observations, not an exhaustive test of every interaction, physical-device verification, accessibility certification, security audit or service-level guarantee. No private ORQEVIA runtime, authenticated cloud workflows, real email delivery, physical aquarium validation or grading assessed. Authority Engine revision below predates publication of this report.',
  rows: [
    ['Authority Engine','authority-engine','https://authority-engine-app.vercel.app/','e823378ef0bc25eaf79bfd46219f6e127ac73bad',50],
    ['Sky Tablet — Genesis','sky-tablet','https://sky-tablet.vercel.app/','dc6b49b59b14119883e52fe0c126edc59a5f9597',29],
    ['VELYQUA App','velyqua','https://velyqua.vercel.app/','0439d9cf02ed82e77309731232598fa5afc84d6c',12],
    ['VELYQUA Website','velyqua-website','https://velyqua-website.vercel.app/','2ad6a5b5a029f4e3d728af86b286b34efb4d7672',4],
    ['THE PORTAL','the-portal','https://the-portal-ten.vercel.app/','6f9cd5509dbc86565d20211a4eecc35fa055c3dd',20],
    ['Living Worlds','living-worlds','https://living-worlds-andrew-lam-singapore.vercel.app/','8e9a826c1d73f42c8d3c43033c3bfd2fdec6ca6c',8],
    ['Maxwell Operations Toolkit','maxwell-operations-toolkit','https://maxwell-operations-toolkit.vercel.app/','4c58b58fc4535d8b513c55a234a1cf7d60b66bfa',4],
    ['Flask coursework','lam-flask-portfolio','https://lamportfolio.pythonanywhere.com/',null,10]
  ],
  revisionNote: 'Seven Vercel production revisions were independently read back after the successful audit. The PythonAnywhere deployment revision was not independently established by the browser run.',
  correction: 'Earlier checks found VELYQUA horizontal overflow (514px at 390px) and absent tab selection semantics. PR #143 corrected layout and explicit tab state; the subsequent public run passed all twelve VELYQUA checks. THE PORTAL prompt test was corrected to match its actual request behaviour; Genesis API direct checks passed.'
};
