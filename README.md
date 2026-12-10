# Energy Without Barriers — NYC Offline Toolkit v0.96 Emergency & Safety Beta

December 10, 2026. Independent educational tool, not an emergency service, dispatch center, or official government resource. New emergency guidance was checked against the official English sources listed below. All translations remain draft and require independent language and safety review; existing legal and assistance information is retained from v0.95 and was not comprehensively reverified in this update. No emergency communications are sent by the app. Do not depend on the app alone: keep a printed plan and battery-powered flashlight.

## Deploy to the existing GitHub Pages repository
1. Extract the ZIP. Upload all ten individual files at the root of `energywithoutbarriers/offline-toolkit` (not the ZIP or enclosing folder). The nine existing files replace v0.95; `emergency.js` is new. Commit to `main`.
2. Keep Pages set to `main` / `(root)` with HTTPS. Confirm successful deployment in Actions.
3. Open the site online. Look for version 0.96 and the offline-ready message. Existing home-screen users can open online, close and reopen the app after the worker activates; use the update button if needed. If still stale after confirming the deployment, reinstall as a last resort. A worker update may reload the app and discard unsaved form entries; finish your work first. Reinstalling may remove the locally saved plan.
4. On iPhone, Safari > Share > Add to Home Screen (enable Open as Web App if offered). On Android, use Chrome's Install app / Add to Home screen. Open the installed app online and confirm readiness. Test in airplane mode with Wi-Fi disabled, then restore communication service. Browser/OS storage may be cleared.

## What's new
- Prominent emergency navigation and 911 dialer links. Telephone and text communication require supported connectivity; the app does not detect or dispatch emergency assistance.
- Eight-language emergency instructions, 5 emergency-card scenarios across all 8 languages (English-only for English, bilingual otherwise), power outage, gas and CO safety, battery conservation, no-signal and compatible-device satellite SOS guidance.
- Steady white-screen light with large off button, no flashing, no camera permissions or brightness adjustment. It closes when the document becomes hidden where supported; device auto-lock may still occur. Prefer a separate battery flashlight. Native flashlight instructions included.
- English and Spanish emergency SMS templates (the languages supported by NYC Text-to-911). Users copy, complete and send manually only when they cannot call. No automatic messaging or location sharing.
- Optional emergency plan with explicit local save and delete. Data is unencrypted browser storage, can be visible on shared devices, and may be cleared. No medical records, passwords or IDs. Maintain a paper backup. No personal plan entries are included in the print stylesheet. No analytics, geolocation, camera, SMS or external translation API.
- Preserves v0.95 calculator, 7 assistance situations, 48 phone scripts, 9/20 item checklists, full original English guides and condensed localized guide adaptations, feedback, theme and text size preferences, RTL and printing. The UI now has 208 translation keys in each of 8 languages.

## Verification performed
- Node JavaScript syntax checks; static HTML checks (unique IDs, internal anchor targets, translation keys and manifest icon paths); ZIP integrity.
- Chromium in-memory document using the actual bundled scripts: 160 grouped language-dependent cases (40 emergency card combinations, 16 white-screen checks across light/dark themes, 32 calculator cases, 48 phone-script filters, 8 assistance navigator groups and 16 checklist groups). All passed; no page JavaScript exceptions observed. Also checked RTL, mobile-width horizontal overflow, local plan explicit save/delete with mocked storage, 911 link targets (not dialed), and both SMS copy templates with mocked clipboard.
- Node simulated service worker: all 8 runtime assets precached, old version cache cleanup, unrelated cache preservation, offline root and asset requests, scope/method filtering. This is a simulation, not an actual offline browser test.
- Real local HTTP navigation was blocked by the test environment (ERR_BLOCKED_BY_ADMINISTRATOR). Live HTTPS, installed PWA updates, real storage and clipboard on devices, full screen-reader accessibility, emergency dialer handoff and satellite connections have not been verified. No calls or texts to 911 were made.

## Before public release
Use fictional data. Test the installed app on iPhone and Android, offline reload, each language, screen light and easy exit, system dark/light modes, large text, VoiceOver/TalkBack, keyboard, 200% zoom, print, actual local plan persistence/deletion, SMS copying into Notes (never send to 911), and existing v0.95-to-v0.96 update. Verify all safety content and translations independently with qualified reviewers. Confirm emergency numbers and utility/legal information with official agencies. No claim of WCAG compliance or agency endorsement.

## Official sources for new guidance (checked December 10, 2026)
- NYC Text-to-911: https://www.nyc.gov/site/text911/index.page
- NYC Emergency Management utility disruptions: https://www.nyc.gov/site/em/ready/utility-disruptions.page
- NYC emergency preparedness: https://www.nyc.gov/site/em/ready/be-ready-new-york.page
- NYC Health power outages: https://home4.nyc.gov/site/doh/health/emergency-preparedness/emergencies-power-outage.page
- Apple Emergency SOS via satellite: https://support.apple.com/en-us/101573
- Google Pixel Satellite SOS: https://support.google.com/pixelphone/answer/15254448
- Apple flashlight: https://support.apple.com/en-us/105001
- Samsung Galaxy flashlight: https://www.samsung.com/us/support/answer/ANS10003351/
- Apple low power mode: https://support.apple.com/en-us/101604
- Google Pixel battery: https://support.google.com/pixelphone/answer/6090612
- FEMA power outage guidance: https://www.ready.gov/power-outages

## Maintenance
Increment the cache version in both `app.js` and `sw.js` for every release, and synchronize the asset arrays. Keep personal records out of GitHub. Feedback uses a user-initiated email link; never include private details. Current cache: `ewb-toolkit-v096-20261210-1`. All eight runtime files must be precached before activation. The manifest's ID, start URL and scope remain unchanged to preserve installed app identity.
