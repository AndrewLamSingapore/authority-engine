# Living Film — public-viewer release standard

Status: HOLD. A 10/10 experience is a target, not a self-awarded result. Prior complete review cut scored 5.8/10 on a production participant's public-viewer assessment; 70.7% near-static frames by the documented proxy. Technical decode passes do not establish creative or independent viewer acceptance.

## Mandatory editorial gates

- First five seconds establish a compelling question and visual context. Use consenting real-world footage or rights-cleared, explicitly identified illustration. No invented founder interview, fake operations, or misleading AI demonstrations.
- Give each of ten chapters a recognizable visual identity and one understandable narrative purpose; show real verified inputs, actions, outputs and limits.
- Target no more than 25% near-static footage by the existing downsampled consecutive-frame method (at least 2 seconds, grayscale mean absolute difference below 0.12/255). This is an editorial diagnostic, not a universal cinematic standard. Any exception must be justified by an independent reviewer. Do not satisfy the metric with noise, shakes, fake parallax, unnecessary animation, or unreadable cuts.
- Retain result shots long enough to read; show evidence where relevant and move deeper technical details to an optional chapter-linked companion rather than forcing the viewer to read slides.
- One natural narrator, an intentional musical arc, actual listening acceptance, pronunciation and cue alignment. Verify loudness near -16 LUFS and true peak <= -1 dBTP. No hard narration interruptions.
- Native 1080p final timeline and capture or rights-cleared high-resolution footage; label upscaling if used. Produce identical-content mobile encode. Both must fully decode, match timeline, support seeking and have measured captions. Human review of accuracy is mandatory.

## Viewer experience gates

- Above-the-fold title, clear benefit, poster and one obvious play action. No autoplay, registration, paywall, tracking, or forced interaction. Native accessible play/pause, volume, scrub, fullscreen and captions; playsinline on mobile.
- Responsive at 320, 390, 768 and 1440 CSS pixels. No horizontal overflow or clipped controls. Keyboard navigation, visible focus, semantic labels, screen reader checks, reduced motion and contrast verified against WCAG 2.2 AA criteria.
- Optional chapters, transcript, evidence links and manual quality selection; maintain current time, pause/play state and caption preference on quality changes. Recovery path on playback error. No source claims that conflate public demonstrations with protected runtime or independent business outcomes.
- Proposed production performance budgets: mobile first-frame <= 2.5 seconds after play and <= 5 seconds on a defined constrained profile (4 Mbps down, 150 ms RTT); repeat at least five cold runs and record p75. Avoid downloads of the entire film before play. Test real HTTP 206 range responses, seek near end, error recovery and adaptive or manual mobile variant.
- Test anonymous Chromium and WebKit on exact deployed revision; physical iOS Safari and Android Chrome, portrait/landscape, Wi-Fi and constrained cellular. Browser viewport emulation is not physical-device acceptance.

## Independent acceptance and publication

Recruit at least five genuinely unaffiliated viewers representative of the intended audience. Let them watch without coaching. Ask whether the opening earns attention, the story is clear, the evidence is credible, captions and controls are easy, the film feels emotionally engaging, and they know where to explore further. Record individual scores and comments, not just averages. Target all mandatory tasks successful, no critical or major UX defects, median >=9/10 and explicit approval of any remaining minor issues. A literal 10/10 claim requires actual viewer ratings supporting it; no guarantee of universal preference. Obtain owner media/rights acceptance and qualified exact-revision deployment, followed by public playback verification and external review. Do not restore the retired film or bypass release gates.

## Current blockers

Complete 151-second rough cut exists, seven genuine application actions verified, but opening and closing lack human context, stationary imagery is excessive, native 1080p not yet established, and caption alignment, listening, physical devices and external audience acceptance remain pending. New standalone player review candidate is local only; browser navigation in the current environment was blocked by administrative policy before functional playback tests. Do not count these as passed. No production publication authorized.
