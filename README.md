# v0.98.5 — Recorded audio fallback beta

Deploy all 45 files at the existing GitHub Pages repository root. This release retains the existing speech synthesis tools and adds independent native MP3 players for 13 public plain-language section summaries in English and Spanish, plus one test recording per language (28 MP3 files). The other six languages retain device speech and show an explicitly English test clip. These synthetic recordings are draft accessibility aids, not certified translations or independently reviewed pronunciation. No personal plan, calculator result, or other user-supplied data is recorded. Online initial caching is required; audio may be lost if storage is cleared. On iPhone or Android, confirm v0.98.5, open Accessibility Center, play Recorded audio test, then try Recorded audio summary in an English or Spanish section. Test again after closing and reopening in airplane mode. Do not remove the installed app or clear data without exporting saved plans. Native audio controls and existing speech controls are separate. Full section and dynamic text still rely on existing speech synthesis. See AUDIO_TRANSCRIPTS.json for exact source text (911 and 311 are spoken digit by digit).

---

## Previous release records (historical)

# Energy Without Barriers — NYC Offline Toolkit

**v0.98.4 Mobile Read-Aloud Compatibility Beta · December 10, 2026**

Every language. Every generation. Every home.

An independent public health initiative. This is a controlled community beta, not an official application, eligibility determination, legal advice, emergency response service, or accessibility certification. All translations are draft translations, not independently reviewed. Localized resource guides are condensed adaptations of the English originals, not certified full translations. Verify safety and eligibility information with official providers. Keep a paper backup.

## v0.98.4 mobile read-aloud compatibility update

The previous implementation rejected all voices not reported as local by the browser. Normal Read aloud remains local-first. Try phone/browser voice is a separate, explicit opt-in for public text; it requests permission, then uses the platform's language-selected default voice. A compatible voice or audible playback is not guaranteed. No microphone, app-server speech endpoint, or automatic audio. The voice test uses a fixed public sentence. Voice availability refreshes after load, on focus and when the page becomes visible. Speech is requested directly in the click handler; the current utterance is retained and a ten-second start watchdog reports missing start events. Browser start events do not prove audible playback. The optional platform voice may use online processing; do not use this option for private information. If speech still fails, use the device's native screen reader or Speak Screen/Select to Speak features. Test online first, then in airplane mode. Actual iPhone/Android playback remains unverified.

## v0.98.3 practice mode improvement

Practice mode displays a separate, large, labeled confirmation panel with the mock number and translated confirmation text. It never calls or texts. Reset hides the panel and returns focus to the start button. The previous small inline confirmation worked in an injected browser test; the reported live-device failure could not be reproduced. If the issue persists, check the deployed version and provide device/browser details.

## Deploy to the existing GitHub Pages repository

1. Extract the ZIP. Upload all 15 individual files at the repository root of `energywithoutbarriers/offline-toolkit` (not the ZIP or a nested folder).
2. Commit to `main` with `Fix v0.98.3 practice mode`.
3. Check GitHub Actions for a successful Pages deployment. Keep the existing Pages source (`main`, `/ (root)`) and HTTPS.
4. Open https://energywithoutbarriers.github.io/offline-toolkit/ online. Confirm version 0.98.3 and offline readiness.
5. For existing v0.97 and earlier installations, save important work and close **all** tabs and home-screen instances of the toolkit, then reopen online. The new service worker may wait until old clients close. On v0.97 and later, use **Check for updates**, then **Apply downloaded update** if shown. An explicit apply can reload other open clients; save work in all tabs first. Do not clear browser storage just to force an update: it may erase a saved emergency plan.
6. On iPhone use Safari's Share → Add to Home Screen; enable Open as Web App when offered. Android Chrome: menu → Install app / Add to Home screen. On desktop use the browser's install option if available. The in-app installation guide has instructions in all eight languages.
7. Launch the installed app online; wait for the readiness status. Disconnect for a non-emergency test, close and reopen the app, then restore connectivity. A cache can be evicted or cleared; readiness is not a promise of indefinite availability.

## Files

- `index.html`: main semantic HTML, styles, original resource content and 48 telephone script panels.
- `app.js`: calculator, navigator, translation selection, checklists, scripts, preferences and update controls.
- `translations.js`: 319 keys in each of eight languages (English, Spanish, Korean, Simplified Chinese/Mandarin, Traditional Chinese/Cantonese, Bengali, Russian, Arabic).
- `emergency.js`: emergency cards, copy-only SMS templates, steady white screen, non-dialing practice, and saved-plan controls.
- `accessibility.js`, `accessibility.css`: accessibility preferences, disability checklist, navigation focus and responsive display.
- `readaloud.js`: section and phrase playback, local-first voice selection with explicit public-text platform fallback, speed and speech controls.
- `sw.js`: eleven runtime assets precached before installation completes; staged activation and offline cache-first serving.
- `manifest.webmanifest`, three PNG icons: installation metadata and original icons.
- `README.md`, `VERIFICATION.md`, `TESTING.md`: deployment, source checks, tests and outstanding review.

## Historical v0.98.2 audio and appearance features

- A single Appearance selector includes device setting, ordinary light and dark, and high-contrast light and dark. The toolbar theme shortcut now exits high contrast and updates the selector rather than silently changing a hidden preference. Device setting follows changes in system appearance. Existing stored high-contrast preferences are retained. Reset returns to the device setting. Other accessibility controls have explanatory hints.
- Optional plain-language summaries now cover all 13 main sections plus four assistance programs (HEAP, One Shot Deal, Con Edison discounts and NYSERDA EmPower+). Full detailed guidance remains available. Localized guides remain condensed draft adaptations, not full certified translations.
- Every main section has Read aloud controls: entire section, summary, or a selected text block; four reading speeds, pause/resume, stop and text-block highlighting. Individual phone-script phrases and emergency SMS templates also have playback controls. The existing central reader remains available. Selecting a different reading stops the previous one. Speech does not start automatically; no personal saved-plan fields or saved plan text are read. Speed is saved locally. The standard Read aloud button accepts browser-reported matching local voices. Cantonese is matched separately from Mandarin. The separate Try phone/browser voice button requests permission to use the platform-selected voice for public guide text only; the platform may use an online speech service or select a different voice. Personal plans, calculator results, assistance recommendations and custom interpreter text are excluded from this fallback. Actual voice availability, playback and offline speech depend on the device; no guarantee of offline audio.
- All 15 files must be uploaded together to the existing root. The service worker cache is versioned and includes the new readaloud.js. Storage keys for prior emergency plans and display preferences remain unchanged. The existing inline accessibility stylesheet remains embedded under the CSP; maintainers must keep the standalone CSS synchronized.
- This is a usability update, not a new review of legal, emergency, translation, or accessibility conformance. See TESTING.md for new test results and VERIFICATION.md for previous source review.

## Historical v0.98 features (appearance and speech behavior superseded by later versions)

- Global Accessibility Center: four sizes (100%, 122%, 150%, 200% of base), high contrast light/dark, increased text spacing, enlarged controls, reduced motion and optional plain-language summaries for seven core sections. Full guidance is never hidden. The existing larger-text and dark-mode buttons remain; the high-contrast choice overrides the visual theme while active. Settings are local, optional, and resettable; no diagnosis is requested.
- Optional read-aloud for eight selected public information topics. The app accepts only browser-reported local voices matching the selected language, with no remote voice fallback. Voices may be unavailable or fail even when labeled local; no guarantee of offline audio. No microphone permissions, personal plan text or automated reading. Stop cancels reading; changing language or leaving the app stops active reading. Screen readers and written text remain available.
- Seven additional disability communication messages (56 language/message combinations, 96 total with existing cards), no automatic dispatch; new cards do not append a request to call 911. Disability preparedness guide includes medical device power planning, qualifying utility protections, accessible communication and a five-item session-only checklist. Existing plan can record general backup arrangements but no sensitive health information.
- New styles and script are included in versioned offline cache. Selected new disability claims checked 2026-12-10; all translations are unreviewed drafts. New source links require internet to open.
- Accessibility improvements are a WCAG 2.2 AA design target, not certification. See TESTING.md for measured and pending checks.

## Retained from v0.97

- Full-viewport steady white screen with a large exit control and visually hidden accessible title. The screen does not change device brightness or keep the device awake. The light closes when the page is hidden. Safety guidance remains before activation. A battery-powered flashlight is preferable for extended outages.
- Practice mode is a separate button with text feedback. It never dials, sends an SMS, uses a network API or starts the device dialer. Actual emergency links remain available for actual emergencies only. **Never call or text 911 to test.**
- Localized install instructions, emergency jump navigation, prominent feedback link to the existing email address and scoped verification dates.
- Saved emergency plan: view, edit, download as a plain-text file, print just the saved plan, delete. Exporting requires confirmation; download and print copies are not deleted by clearing the in-app plan. Keep exported files private. Existing v0.96 saved data uses the same local storage key. Do not enter medical records, ID numbers, passwords or sensitive information. Data is not encrypted and is not intentionally uploaded. Browser/device storage may be lost or separate across app installations. No analytics or new permission requests.
- Calculator comparison uses exact decimal arithmetic for the 6% threshold (with numeric fallback), and suppresses misleading rounded 6% displays when close but not equal. Educational estimate only.
- Existing language and display preferences, original tools and guides retained. Accessibility improvements include labels, clear focus outlines, minimum touch target sizing for key controls, reflow, RTL, dialog focus restoration and a non-flashing light. Full WCAG 2.2 AA compliance is NOT established.

## Before wider distribution

Read VERIFICATION.md and TESTING.md. Test the actual deployed app on iPhone and Android with VoiceOver/TalkBack, verify offline caching and update behavior, check native downloads and print, and have qualified reviewers check translations and safety/legal content. Start with fictional test scenarios only. Do not rely on the app as an emergency dispatch or medical service. Calling/texting requires available communications; satellite features are device-dependent. Do not advertise unverified emergency functionality as guaranteed.

## v0.98.1 accessibility rendering correction
The v0.98 meta Content-Security-Policy permitted inline styles but blocked the linked accessibility.css. The controls updated preferences without applying the stylesheet. v0.98.1 embeds the exact accessibility stylesheet in index.html, retaining accessibility.css as a source copy for maintainers (both are included in the cache). Keep these copies synchronized when editing. No external style origin was added. Cache names changed in app.js and sw.js; existing storage keys remain unchanged. The original runtime functions and translations are retained; only the visible version labels and accessibility styles changed. Use Check for updates and Apply downloaded update when online; do not clear site data as that can erase plans.
