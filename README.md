# Energy Without Barriers — NYC Offline Toolkit

**v0.97 Usability & Reliability Beta · December 10, 2026**

Every language. Every generation. Every home.

An independent public health initiative. This is a controlled community beta, not an official application, eligibility determination, legal advice, emergency response service, or accessibility certification. All translations are draft translations, not independently reviewed. Localized resource guides are condensed adaptations of the English originals, not certified full translations. Verify safety and eligibility information with official providers. Keep a paper backup.

## Deploy to the existing GitHub Pages repository

1. Extract the ZIP. Upload all 12 individual files at the repository root of `energywithoutbarriers/offline-toolkit` (not the ZIP or a nested folder).
2. Commit to `main` with `Release v0.97 Usability & Reliability Beta`.
3. Check GitHub Actions for a successful Pages deployment. Keep the existing Pages source (`main`, `/ (root)`) and HTTPS.
4. Open https://energywithoutbarriers.github.io/offline-toolkit/ online. Confirm version 0.97 and offline readiness.
5. For existing v0.96 installations, save important work and close **all** tabs and home-screen instances of the toolkit, then reopen online. The new service worker may wait until old clients close. On v0.97 and later, use **Check for updates**, then **Apply downloaded update** if shown. An explicit apply can reload other open clients; save work in all tabs first. Do not clear browser storage just to force an update: it may erase a saved emergency plan.
6. On iPhone use Safari's Share → Add to Home Screen; enable Open as Web App when offered. Android Chrome: menu → Install app / Add to Home screen. On desktop use the browser's install option if available. The in-app installation guide has instructions in all eight languages.
7. Launch the installed app online; wait for the readiness status. Disconnect for a non-emergency test, close and reopen the app, then restore connectivity. A cache can be evicted or cleared; readiness is not a promise of indefinite availability.

## Files

- `index.html`: main semantic HTML, styles, original resource content and 48 telephone script panels.
- `app.js`: calculator, navigator, translation selection, checklists, scripts, preferences and update controls.
- `translations.js`: 235 keys in each of eight languages (English, Spanish, Korean, Simplified Chinese/Mandarin, Traditional Chinese/Cantonese, Bengali, Russian, Arabic).
- `emergency.js`: emergency cards, copy-only SMS templates, steady white screen, non-dialing practice, and saved-plan controls.
- `sw.js`: eight runtime assets precached before installation completes; staged activation and offline cache-first serving.
- `manifest.webmanifest`, three PNG icons: installation metadata and original icons.
- `README.md`, `VERIFICATION.md`, `TESTING.md`: deployment, source checks, tests and outstanding review.

## What changed

- Full-viewport steady white screen with a large exit control and visually hidden accessible title. The screen does not change device brightness or keep the device awake. The light closes when the page is hidden. Safety guidance remains before activation. A battery-powered flashlight is preferable for extended outages.
- Practice mode is a separate button with text feedback. It never dials, sends an SMS, uses a network API or starts the device dialer. Actual emergency links remain available for actual emergencies only. **Never call or text 911 to test.**
- Localized install instructions, emergency jump navigation, prominent feedback link to the existing email address and scoped verification dates.
- Saved emergency plan: view, edit, download as a plain-text file, print just the saved plan, delete. Exporting requires confirmation; download and print copies are not deleted by clearing the in-app plan. Keep exported files private. Existing v0.96 saved data uses the same local storage key. Do not enter medical records, ID numbers, passwords or sensitive information. Data is not encrypted and is not intentionally uploaded. Browser/device storage may be lost or separate across app installations. No analytics or new permission requests.
- Calculator comparison uses exact decimal arithmetic for the 6% threshold (with numeric fallback), and suppresses misleading rounded 6% displays when close but not equal. Educational estimate only.
- Existing language and display preferences, original tools and guides retained. Accessibility improvements include labels, clear focus outlines, minimum touch target sizing for key controls, reflow, RTL, dialog focus restoration and a non-flashing light. Full WCAG 2.2 AA compliance is NOT established.

## Before wider distribution

Read VERIFICATION.md and TESTING.md. Test the actual deployed app on iPhone and Android with VoiceOver/TalkBack, verify offline caching and update behavior, check native downloads and print, and have qualified reviewers check translations and safety/legal content. Start with fictional test scenarios only. Do not rely on the app as an emergency dispatch or medical service. Calling/texting requires available communications; satellite features are device-dependent. Do not advertise unverified emergency functionality as guaranteed.
