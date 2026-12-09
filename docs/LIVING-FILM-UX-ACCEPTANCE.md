# Living Film — UX acceptance contract

Status: candidate; no numerical UX score claimed. Existing approved 156-second film, soundtrack, captions, poster and media hashes remain unchanged. No Higgsfield or other paid media calls, payment, or external generation required.

## Release gates
| Area | Acceptance |
| --- | --- |
| First impression | Film title, duration and play affordance immediately identifiable; one coherent story and no forced intro. |
| Playback | One native player, user-initiated audio, stable 16:9 frame, pause, seek, replay, captions and fullscreen where native support exists. |
| Navigation | Timestamped chapter shortcuts seek within the same film and return focus to the player; transcript has timestamps. Secondary controls are collapsed by default. |
| Recovery | Loading feedback, cancel, meaningful error message, retry and lightweight, full-quality and simple mobile alternatives in a disclosure that opens on error. |
| Mobile | No horizontal overflow at 320/390px, usable touch targets, inline iPhone playback, landscape and fullscreen checked on physical device. |
| Accessibility | Keyboard operation, visible focus, reduced motion, captions/transcript, automated axe checks plus human review. |
| Performance | Default light encode remains below 4.5 MB; no video autoplay or speculative preload; measure playback on throttled network. |
| Editorial quality | One natural narration/score, no abrupt cuts, jitter or distracting overlays; listen to full film, especially prior 1:51 issue. |
| Freshness | Later evidence-aware chapter revisions must have dated owning-source and deployment evidence, review, and a coherent version; do not silently change a film mid-play. |
| Release and rollback | Browser matrix, source and media integrity, live route and byte-range checks, actual deployed revision, physical-device and human listening acceptance. Preserve prior media. |

The UX foundation adds chapter seeking and playback status/recovery to the existing React player. Browser regression checks are part of the existing Chromium/WebKit matrix. This is not a dynamic scene composer; future repository synchronization, narration/caption regeneration, and editorial review remain separate. Current physical iPhone and human listening evidence is pending. No public claim of 10/10 until measured and reviewed.
