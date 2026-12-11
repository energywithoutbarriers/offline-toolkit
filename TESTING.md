# v0.98.5 targeted checks

Current release: all JavaScript syntax checked; 28 MP3 files inspected with ffprobe (valid MP3 streams with nonzero duration); 54 targeted assertions in injected Chromium document including native player visibility and correct file selection in all eight UI languages, absence of autoplay, calculator regression, and no recorded JavaScript exceptions. One MP3 was played from a Blob in Chromium, and its playback clock advanced; audible output not independently assessed. 20 simulated service worker assertions passed, including precache inventory and byte range responses (206/416). Real HTTP navigation was blocked by administrator policy; actual Safari, deployed caching, native audio controls, audio output and offline playback on physical devices remain untested. Older regression results below are historical only; full regression suite not rerun for this release.

---

## Previous release records (historical)

# v0.98.4 targeted mobile speech checks — December 10, 2026

- All JavaScript files passed Node syntax checks. ZIP integrity checked.
- 74 targeted Chromium assertions passed in an injected browser document with mocked speech and local storage: initialization, 13 section readers, eight language changes, missing local voice, explicit consent and decline, platform default path, local voice path, silent-end detection, calculator result and blocking the platform fallback for calculator results, and no recorded page exceptions.
- The tests used simulated speech events and did not produce or verify audio. HTTP navigation to localhost was blocked (ERR_BLOCKED_BY_ADMINISTRATOR), so actual mobile Safari, iPhone home-screen mode, Android speech, deployed CSP, service worker activation and offline audio are not verified. No complete regression suite was rerun in this hotfix. Prior results below are historical, not new test counts.
- Real-device acceptance: open the updated app online; set language to English; in Accessibility Center use Test local voice. If silent, tap Try phone/browser voice and consent to possible online processing of public text. Listen for the fixed test sentence. Repeat with a public guide paragraph and Korean, and test stopping, restarting, and returning to the app. Repeat in Safari and installed home-screen app, then Android. For offline testing, use the local voice option in airplane mode after caching; the platform fallback is not guaranteed offline. Confirm no plan, calculator results or custom interpreter text are passed to fallback. Never test real emergency calls.

---

# v0.98.3 Practice Mode Fix Beta — targeted test addendum

Date: 2026-12-10. Base: v0.98.2 complete ZIP. Original simulation only updated an inline status; it succeeded in an injected Chromium test. The user-reported live failure was not reproduced. The new UI exposes a bordered confirmation panel with a mock number, translated success message, focus management and reset control. Neither control contains or invokes a telephone or SMS link. No emergency calls or messages were placed.

Executed: 282 targeted assertions passed in Chromium using the exact release HTML and script contents injected into an about:blank document, with simulated localStorage. Across 8 languages and 4 appearance modes: panel visibility, localized status, aria-expanded, focus, absence of links/forms, reset visibility and focus; additionally calculator at 6%, flashlight open/close, emergency card dialog in all 8 languages, no captured link activations and no uncaught script errors. All six JavaScript files pass Node syntax checks. The existing service worker logic was preserved and the cache version advanced in both app.js and sw.js. Cache asset parity and archive structure checked statically. This is not a full new regression suite; the historical results below refer to previous releases.

Limitations: HTTP and file URL navigation were blocked by the test environment (ERR_BLOCKED_BY_ADMINISTRATOR). Real deployed browser, PWA offline installation, actual service-worker updates, VoiceOver/TalkBack, and independent translation/safety reviews remain pending. No new source verification. On actual devices, use only the practice button and verify the confirmation and reset; never dial or text 911 to test.

---

# v0.98.2 Accessibility & Read-Aloud Beta — testing addendum

Date: 2026-12-10. Base: v0.98.1. Regression result: 627 static and injected Chromium browser-interface assertions passed, plus 29 simulated service-worker assertions (656 total). Six JavaScript files pass Node syntax checks. ZIP integrity and root file list verified at packaging. Assertions are checks of specific behavior, not 656 distinct features or independent user tests.

New checks include: 13 section readers and 92 phrase controls present in all 8 UI languages; 17 visible plain-language summaries in each language and none when disabled; ordinary theme shortcut exits high contrast, device appearance follows simulated dark/light preference changes; section scope, summary and selected text-block playback; speed synchronization and storage; highlighting; pause/resume/stop; Korean phrase selects a Korean local voice; remote-only voices rejected; no saved-plan text sent to the speech mock. Existing checks include 72 calculator cases, 96 emergency cards, 56 script-filtering cases, 32 screen-light cases, 16 non-dialing practice checks, checklist, saved plan, download, simulated printing, keyboard focus, 200% text scaling and mobile reflow in eight languages, selected contrast measurements, and no uncaught interface exceptions. Service-worker mock covers precache, activation, update messages, offline asset lookup, old-cache cleanup and failed install behavior.

Limitations: browser tests inject the HTML and scripts instead of navigating a live HTTPS deployment; previous attempts at local-server navigation were blocked. Storage, voices, speech, clipboard, printing and service-worker lifecycle were simulated. Actual audio output, iOS/Android voice availability, on-device storage persistence, installed app offline behavior, full WCAG conformance, screen-reader operation and translation quality are not established. No new safety/legal source audit was performed. No real calls or SMS were made.

Real-device acceptance: verify all appearance options and toolbar synchronization; turn summaries on/off; read an entire section, summary and paragraph; try a bilingual phrase, speed, pause/resume/stop; confirm no speech on opening the page and no personal-plan audio; test a missing local voice; repeat in airplane mode after app readiness; test VoiceOver/TalkBack and keyboard navigation; verify old emergency plan survives an update and check export, print and delete with fictional details only. Verify the latest version in the installed app after GitHub Pages deploys. Never call/text 911 to test. Obtain independent translation, accessibility and safety/legal reviews before a general release.

---

# v0.98.1 Accessibility rendering hotfix — testing addendum

Root cause: v0.98 declared `style-src 'unsafe-inline'` in its meta CSP, which blocks the linked same-origin accessibility.css. The patched document embeds that stylesheet directly under the allowed inline policy. The standalone CSS is retained as a source copy, not separately loaded.

Re-ran the prior browser/static suite using the stylesheet embedded in the actual HTML, not an independently injected style tag. 603/603 assertions passed, including 90 additional assertions: embedded stylesheet presence and CSS rules (2), computed text size at four levels in eight languages (32), computed letter spacing (8), 64px minimum calculator button height (8), desktop single-column calculator reflow at maximum text size (8), computed body and header colors in both contrast modes across eight languages (32). Base font sizes measured 18, 22, 27, 36 CSS px. 28/28 service-worker simulation assertions passed with the new cache version. Total 631 assertions. All JS syntax, manifest and ZIP structure checked.

Limitations: navigation to a test HTTPS origin was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). HTML was loaded into an injected Chromium document with its embedded CSS; JS and simulated APIs were injected for regression. The CSP policy itself was inspected, not independently tested on a deployed HTTP origin. Physical devices, installed PWA updates, actual screen-reader output and WCAG conformance are still unverified. No new safety or translation audit was performed. The following is the historical v0.98 test record.

---

# v0.98 Accessibility & Inclusion Beta — testing record

Date: 2026-12-10. Base: EWB_v0.97_Complete.zip (12 files). This release adds accessibility.js and accessibility.css (14 files total). No claim of WCAG conformance or actual physical-device testing.

## Executed checks

Chromium/Playwright interface assertions used the actual HTML/CSS/JS injected into a browser document because localhost HTTP navigation was blocked (ERR_BLOCKED_BY_ADMINISTRATOR). Local storage, clipboard, speech synthesis and print were simulated; emergency link activations were intercepted. The downloaded plan text was inspected. Actual local voice output, browser clipboard, PWA installation, storage lifetime, print and offline browser lifecycle remain unverified.

| Group | Passed assertions |
|---|---:|
| Static checks (unique IDs, original IDs preserved, anchors, key parity, 48 scripts, original icons) | 7 |
| Eight languages, direction, version and headings | 24 |
| Calculator boundaries, invalid values, resets | 72 |
| Phone scripts, including all-situations view | 56 |
| Original and disability emergency cards | 96 |
| Flashlight on/off in both contrast modes | 32 |
| Non-dialing practice and reset | 16 |
| Application, safety and disability checklists | 48 |
| Assistance recommendations/reset | 16 |
| Four text sizes in eight languages | 32 |
| Seven plain-language summaries toggle | 16 |
| Spacing, enlarged controls, reduced motion and reset | 32 |
| Combined maximum settings at 320 CSS px, all languages | 8 |
| Simulated local voice selection, rejection of remote-only voice, stop | 24 |
| Plan save/view/edit/download/print/delete | 6 |
| Custom interpreter, copied text and phone link check | 3 |
| Local preference value and quick text-size synchronization | 3 |
| Keyboard entry/focus and Escape/dialog restoration | 3 |
| Original dark mode toggle | 2 |
| Simulated emergency SMS copy, no transmission | 2 |
| Sample contrast (six rendered text/background pairs in each high-contrast theme, >=4.5:1) | 12 |
| Maximum font size 36 CSS px (200% of base 18 px) | 1 |
| Sample enlarged control >=64 CSS px | 1 |
| No browser page errors observed | 1 |
| **Total** | **513** |

Service worker Node VM simulation: 28 assertions passed. Checked all ten runtime assets, staged install (no automatic skipWaiting), explicit apply message, activation and cleanup of earlier app caches only, cache-first retrieval of each asset, root/index/query navigation, no network access for cache hits, ignoring cross-origin and non-app requests, and failure not deleting old cache. This is not a real browser service-worker lifecycle test.

JavaScript syntax checks: all five JS files checked with Node. Manifest JSON, ZIP integrity and package membership checked. No emergency call, SMS or other communications were placed. The prior v0.97 test record is historical, not part of these counts.

## Required physical-device / independent release checks

- Confirm deployment and v0.98 in existing installed iPhone/Android apps, check for updates and apply if shown; save work first and do not clear browser storage unnecessarily. Test online first, then airplane mode plus Wi-Fi off, close/reopen and restore connectivity afterward. Confirm all features and stored preferences, including v0.97 emergency-plan migration. Test update failure and offline readiness on a real staging deployment.
- VoiceOver, TalkBack, NVDA and keyboard-only navigation: labels, logical heading and landmark order, language changes, actual pronunciation and live regions, focus entry and return, Escape/back, no keyboard trap, focus not obscured. Test at 200% browser zoom, OS large text, landscape, 320px, custom text spacing, forced colors, both contrast themes and every script. Test all visible text/control/focus contrast pairs; samples are not an exhaustive contrast audit. Use real users with disabilities and qualified auditors. No formal WCAG 2.2 AA audit was performed.
- Read-aloud: verify local-language voice availability and speech output, offline behavior, stop, language changes, unsupported device messaging and privacy. Confirm no remote voice fallback and that personal plan content is not read. Some devices may have no appropriate local voices.
- Emergency tools: use practice only; inspect actual telephone link targets without activating them. Never call or text 911 for testing. Test light exit, copy to Notes, emergency card readability, text direction, accessible contact links and both old/new preparedness checklists. Verify device-specific satellite and emergency communication limitations independently.
- Plan: use fictional entries; view, edit, export, print, cancel export, delete and verify across reloads. Verify no personal data is transmitted. Exported files remain separate and must be deleted separately. Real browser storage may be lost or isolated.
- Independent review of translations in all languages and English safety, legal and clinical-adjacent claims. Non-English original resource guides are condensed adaptations, and new guidance is unreviewed. Obtain qualified language/safety and disability user review before widespread promotion. Content may change; verify with providers.
- Accessibility settings: all combinations, reset, persistence, browser storage blocked, no diagnosis required. Plain mode adds summaries only to seven core sections; it does not simplify every sentence. No audio guarantee. Written content remains available.

Record version, device/browser, language, task, expected vs actual, pass/fail, severity and reproduction steps. Do not include actual financial, disability, medical or immigration data in feedback. Fix critical issues before public release.
