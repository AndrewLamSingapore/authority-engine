# LF-003 — Evidence-aware Storyboard Intelligence

One ordered documentary, ten stable scene IDs, ten currently known public repositories. Opening and closing are stable editorial anchors. VELYQUA application and site share one scene; portfolio and profile share the continuity scene. New repositories are explicitly queued for mapping rather than excluded silently.

The storyboard consumes the LF-002 snapshot and prior snapshot. A changed dependency marks its mapped scene for review. Each scene has a deterministic source-dependency hash, suitable for later render-cache invalidation; actual media, script, voice, timing and transition hashes must be added by LF-004. The hash is not a rendered-film receipt.

The verification step checks public ownership, exact source commit and observed GitHub Actions status for that commit. A failed, incomplete, absent or inaccessible CI record is not positive evidence. A successful observed run does not imply that every required check passed, production is deployed or an independent outcome is established. No claims are generated from commit messages. The artifact deliberately contains null narration, no media, and publication_authorized:false. Future narration requires evidence-backed editorial review.

The workflow stores storyboard.json alongside snapshot.json and changes.json. PR artifacts are candidates, not scheduled main baselines. No external model, media subscription, production deployment or private data is required. A later phase must validate scene continuity, approved claims, asset rights, audio, actual rendering and mobile playback before release.

Tests: node --test tests/living-film-sync.test.mjs tests/living-film-storyboard.test.mjs
