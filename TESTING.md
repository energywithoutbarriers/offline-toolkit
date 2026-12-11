# v0.97 testing record — 2026-12-10

## Executed tests

Source: original v0.96 ZIP extracted and modified in place. All original element IDs and 48 script panels were retained, the three icons are byte-identical, all internal anchors resolve, IDs are unique and all declared static localization keys exist. Eight language dictionaries contain the same 235 keys. All four JavaScript files passed `node --check`.

Chromium / Playwright interface tests: **331 assertions passed**, zero recorded page errors. The environment blocked HTTP navigation to a local server (`ERR_BLOCKED_BY_ADMINISTRATOR`). Tests used an injected document and loaded the exact JS contents with a Map-backed localStorage test double; the print function and telephone-link handling were intercepted. This is not a real installed PWA or device storage test. Actual download of a generated text blob was inspected in Chromium. No calls or texts were placed.

| Assertion group | Count |
|---|---:|
| Language and direction | 8 |
| Installation translations | 8 |
| Calculator cases including exact and near threshold, invalid values | 72 |
| Calculator reset | 8 |
| Individual scripts and all-situations views | 56 |
| Emergency card displays | 40 |
| Full-height white-screen light and exit in both themes | 32 |
| Non-dialing practice and reset | 16 |
| Assistance selection and reset | 16 |
| Checklist counts, check and reset | 48 |
| Mobile reflow at 390px and larger text toggle | 16 |
| Empty plan, save, view (escaped text), edit, download content, simulated print, delete | 7 |
| Custom interpreter, phone link presence, feedback link, no page errors | 4 |
| Total | 331 |

Service worker unit simulation in Node VM: **25 assertions passed**. Verified eight runtime assets added, no forced skipWaiting during install, explicit apply message, activation and prior-cache cleanup, preservation of unrelated cache, root/index/query navigation and seven asset cache hits, ignoring unrelated requests, no fetches on cache hits, failed installation does not activate/delete old cache. This does not reproduce browser service-worker lifecycle, network, caching, storage eviction or updates on actual devices.

## Release-blocking manual tests

- Verify GitHub Actions deployment and version 0.97 at the existing HTTPS URL; all JS and assets load; wait for offline readiness in each installed app. Test close/reopen with airplane mode and Wi-Fi off, then restore service.
- Test upgrade from installed v0.96, preserve fictional saved plan and preferences, close all old app tabs/instances if update waits. Test future staged update in a test branch/device before relying on it. Check Safari and Android Chrome separately.
- Calculator: 2,000 / 119 = just below 6%; 2,000 / 120 = exactly 6% high; 2,000 / 120.01 = just above 6%; 2,500 / 250 = 10%; zero income error; reset clears both. Use fictional data.
- Emergency screen light: on/off, both themes, landscape, large text, backgrounding, hardware Back/Escape and offline. No flash or camera. Practice button: success status only, no actual dialing or messaging. **Never call/text 911 for tests.**
- Emergency cards and SMS copy: use Notes only, confirm bilingual text, Arabic direction, correct translations and native clipboard on phone. Verify real telephone destinations by inspecting HTML, not activating emergency links.
- My Emergency Plan: save fictional data, reopen, edit, view, download (verify actual file), print preview (only plan), cancel export, delete, reopen and ensure data is gone. Confirm no data is transmitted. Check Safari/PWA storage and loss behavior. Delete exported test copies separately.
- Accessibility: VoiceOver and TalkBack headings, form labels, live status, dialog entry/exit focus, keyboard Tab/Shift+Tab/Enter/Space, focus visibility, contrast, 200% text enlargement and 320px reflow, landscape and RTL. Test with older adults. Full WCAG compliance and all contrast pairs not audited. Fix critical findings before public distribution.
- Translation and content review: obtain independent language, utility/legal and emergency safety review; document results and source date. Pilot participants use fictional scenarios and should not rely on unreviewed content in real emergencies.

## Feedback recording

Device / browser / OS | Version | Language | Task | Expected | Actual | Pass/fail | Severity | Reproduction steps. Do not record personal information. Email feedback is opt-in and needs connectivity; avoid private data. No analytics.
