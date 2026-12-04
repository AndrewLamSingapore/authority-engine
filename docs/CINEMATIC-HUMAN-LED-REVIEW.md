# Human-led cinematic correction — 4 December 2026

The owner reported an abrupt narration interruption at 1:51, rigid narration, and inadequate background sound. The approved production film is retained while the replacement is under review. The current draft must not be released just because media codecs pass.

## Creative direction
One natural documentary, one narrator, one continuous score. Preserve recorded public interfaces. Do not generate new concept images, virtual presenters, cloned owner voice, dramatic AI transitions or stock footage of uncertain rights. Existing concept artwork remains explicitly disclosed. No new generation service or paid calls. A real owner or consenting human narrator is the preferred final voice. The third-person script is in src/data/frontier-narration.json; read conversationally, pause at punctuation, pronounce project names consistently. The generic Kokoro audition is temporary and must not be represented as the owner speaking.

The score is hand-authored tonal music rendered programmatically, with slowly overlapping chords and quiet piano-like tones. It is continuous at 1:51 and 2:15, without the prior instrumental-only break. Duck under speech, fade the ending, target -16 LUFS and verify true peak. Do not add artificial industrial or nature noises to genuine screen recordings.

## Review and release
The read-only audition workflow produces downloadable full and iPhone videos, an audio-only listening sample, captions and a receipt. It does not modify the website or public assets. To use a human voice, supply 14 consenting human recordings numbered 01.wav through 14.wav and run the script with --human-dir. Keep timing natural; if a sentence does not fit, re-record or shorten rather than clipping speech.

Acceptance: listen end-to-end with headphones and iPhone speaker; especially 1:38–2:16; review pronunciation, tone, cadence, clarity, music level, narrative continuity and closing fade. Confirm captions; inspect original footage and disclosure. Only after acceptance replace the active media, simplify to one edit with two encodes and direct playback, remove retired player and obsolete adaptive paths from the active build, update tests/metadata/receipts, and verify live production. Historical source remains in Git. No claim of subjective quality, physical-device playback or completed production until verified. Vercel quota remains a separate gate.


## Owner-authorized release candidate — 4 December 2026
Owner explicitly approved proceeding. Successful render run 47341766999 and asset installation run 47342675581 establish the exact full and light MP4 hashes, continuous score, narration across fourteen scenes, complete decoding and measured audio levels. New public media and captions are checked in; the build no longer downloads superseded film assets. One public film with two quality choices and a same-edit WebM compatibility fallback. The prior film remains recoverable in historical Git revisions. Listening quality and physical iPhone playback have not been independently established. Production remains separately gated by deployment capacity and the exact revision's acceptance checks.
