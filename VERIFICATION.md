# v0.98.5 audio verification status

No new emergency/legal claims added. Audio generated offline using eSpeak from existing English and Spanish plain-language source strings; emergency and city numbers expanded digit by digit for synthesis. No human review of pronunciation, source translation or recording intelligibility. The recordings are draft summaries, not substitutes for emergency services. Previous verification notes below are historical; no new comprehensive factual audit. Other six languages do not yet have prerecorded summaries.

---

## Previous release records (historical)

v0.98.4: Mobile speech compatibility only. References: MDN getVoices (https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices), localService (https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService), voiceschanged (https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/voiceschanged_event), and voice (https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/voice). Optional platform fallback may use online processing after explicit consent; previous local-only descriptions below refer to older releases. New UI translations are drafts. No new legal/safety audit.

v0.98.3: practice-mode presentation change only; no new factual or translation verification. Existing draft and review limitations apply.

v0.98.2 note: usability/read-aloud update; no new official-source or independent translation verification. New plain-language summaries are draft adaptations of existing resource guidance. Historical verification records below are retained.

v0.98.1 note: rendering-only hotfix; no new official-source or translation verification. The v0.98 verification below is retained.

# Selected new disability/accessibility verification — v0.98

Review date: **2026-12-10**. English source checks only. All eight new language versions are model-generated drafts, not independently reviewed; no certification, agency endorsement, medical or legal advice. This is a scoped editorial check, not a full re-audit of the inherited material.

| New topic | Checked finding / limitation | Official or technical source |
|---|---|---|
| Backup power | NYCEM advises registration with utility providers and advance emergency planning for users of powered equipment. App advises consulting medical team/supplier about approved backup, runtime and alternate location; registration does not guarantee uninterrupted service or immediate restoration. 911 for life-threatening failure. | https://www.nyc.gov/site/em/ready/disabilities-access-functional-needs.page ; https://www.nyc.gov/site/em/ready/utility-disruptions.page ; https://www.nyc.gov/site/em/ready/be-ready-new-york.page |
| Utility protections | NYS DPS describes safeguards for qualifying medical emergencies and eligible elderly, blind or disabled households; initial 30-day medical certification and potentially longer life-support certification. Conditions and exceptions apply; not an outage or debt waiver guarantee. | https://dps.ny.gov/node/5396 |
| Accessible communication | Call 911 when possible, text if unable to call safely/effectively. NYC SMS supports English and Spanish and requires supported connectivity and text/data plan. 711 relay supports accessible telephone communication; it is not a substitute for immediate emergency response. | https://www.nyc.gov/site/text911/index.page ; https://portal.311.nyc.gov/article/?kanumber=KA-03309 ; https://portal.311.nyc.gov/article/?kanumber=KA-02674 |
| Accessible preparedness | Plan support networks, accessible transportation and evacuation routes, device supplies, service animal supplies and accessible official alerts. The app offers a checklist and links, not real-time accessible transport or shelter availability. | https://www.nyc.gov/site/em/ready/disabilities-access-functional-needs.page ; https://www.nyc.gov/site/mopd/resources/how-to-prepare.page ; https://www.dhses.ny.gov/node/3511 |
| On-device speech | SpeechSynthesisVoice.localService indicates whether the browser reports a local voice. The app filters for matching local voices and never intentionally uses a remote voice; actual offline performance and privacy behavior depend on the browser/device. | https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService |
| Accessibility target | WCAG 2.2 AA criteria include keyboard operability, contrast, reflow, focus not obscured and minimum target size. The app aims beyond minimum on key controls but no formal conformance assessment was completed. | https://www.w3.org/TR/WCAG22/ |

The new cards are user-selected communication phrases, not diagnostic assertions or clinical advice. Qualified bilingual and disability reviewers should review them before wide distribution. No emergency calls, texts, provider contacts or patient information were used during testing.

---

# Selected source verification record — v0.97

Review date: **2026-12-10**. Scope: selected English emergency, utility rights, contact and assistance claims in the original v0.96 source and preserved in this release. Official sources consulted below. This is an editorial cross-check, not a comprehensive legal, clinical, safety or linguistic audit. No agencies were contacted. All eight language versions require independent review; non-English guides remain condensed adaptations. Links, eligibility and procedures can change. The date does not imply every sentence or outbound link was verified.

| Topic / app section | Finding and scope | Official source |
|---|---|---|
| 911 and Text-to-911 | NYC advises calling if possible; text only when unable to call. NYC SMS service supports English and Spanish and requires a text/data plan and usable communications. Templates request incident and location; do not send automatically. | https://www.nyc.gov/site/text911/index.page |
| Gas leak | Leave promptly; avoid using electrical switches or phones inside; contact 911 from a safe distance. | https://www.nyc.gov/site/hpd/services-and-information/gas.page and https://portal.311.nyc.gov/article/?kanumber=KA-02048 |
| Carbon monoxide, generators | Fresh air and emergency help for alarm/exposure; generators must be outdoors, away from openings. NYC Health specifies 20 feet from open windows/enclosed areas. App summary is not a generator manual. | https://www.nyc.gov/site/em/ready/carbon-monoxide.page and https://www.nyc.gov/site/doh/health/health-topics/carbon-monoxide.page |
| Outages, power-dependent equipment | Battery lights rather than candles, keep cold storage closed, avoid downed lines, plan backup power; call 911 for immediate danger. | https://www.nyc.gov/site/em/ready/be-ready-new-york.page and https://www.nyc.gov/site/em/ready/utility-disruptions.page and https://www.nyc.gov/site/doh/health/emergency-preparedness/emergencies-cyber-power-outage.page |
| Heat / hot water | Contact landlord or building manager, then NYC311 for unresolved nonemergency complaints. | https://portal.311.nyc.gov/article/?kanumber=KA-01036 |
| Utility contact numbers | Con Edison 1-800-752-6633; National Grid NYC gas emergency 718-643-4050 (Brooklyn, Queens and Staten Island service areas). Contact the correct provider for the address. | https://www.coned.com/en/contact-us and https://www.nyc.gov/site/em/ready/gas-disruptions.page |
| No signal / satellite | Supported iPhones and compatible Pixels offer emergency satellite options when ordinary service is unavailable. Try emergency calling first and follow device prompts. Availability varies; PWA cannot launch or guarantee satellite rescue. | https://support.apple.com/en-us/101573 and https://support.google.com/pixelphone/answer/15254448 |
| HEFPA notice | DPS describes written final termination notice and normally 15 days to resolve nonpayment; exceptions and procedures exist. App uses general, non-guaranteed wording. | https://dps.ny.gov/your-rights-residential-gas-electric-or-steam-customer-under-hefpa |
| Deferred payments, billing disputes | DPS describes financial-hardship arrangements and dispute protections when undisputed charges are paid. Conditions apply; seek individualized help. | Same DPS HEFPA page |
| Medical / cold-weather / older adult protections | Medical certification normally maintains service initially for 30 days; further conditions/renewals apply. November 1–April 15 is a special-procedure period, not a universal ban. Special safeguards apply for eligible households; notify utility. | Same DPS HEFPA page and https://dps.ny.gov/node/7456 |
| Third-party notice and language | Third party must consent, ordinarily in writing, and is not liable for bills. DPS offers language assistance. | Same DPS HEFPA page and https://dps.ny.gov/language-access |
| DPS complaint and shutoff hotlines | 1-800-342-3377 (business days 8:30am–4pm); 1-800-342-3355 (business days 7:30am–7:30pm). These are not 24-hour emergency dispatch lines. | Same DPS HEFPA page |
| HEAP and One Shot Deal | NYC HRA contact 718-557-1399; eligibility and application availability vary. No promise of aid or current benefit amounts. | https://access.nyc.gov/programs/home-energy-assistance-program-heap/ and https://access.nyc.gov/programs/one-shot-deal/ |
| Con Edison affordability | Eligible residential customers can receive monthly discounts. | https://www.coned.com/en/accounts-billing/payment-plans-assistance/energy-affordability-program |
| NYSERDA EmPower+ | Income-linked energy improvements; general NYSERDA phone 1-866-NYSERDA / 1-866-697-3732. | https://www.nyserda.ny.gov/EmPower and https://www.nyserda.ny.gov/Contacts |
| Energy burden | US DOE LEAD uses 6% or higher as a high-burden benchmark. App uses monthly gross income and home energy costs as an educational estimate, not program eligibility. | https://www.energy.gov/cmei/scep/low-income-energy-affordability-data-lead-tool |
| Installation instructions | Apple and Chrome document adding/installing web apps. Menus vary; readiness and retention require real-device tests. | https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios and https://support.google.com/chrome/answer/9658361 |
| Accessibility target | WCAG 2.2 AA is a target, not certified compliance. | https://www.w3.org/TR/WCAG22/ |

## Outstanding checks

- Independent qualified translator review of all emergency cards, SMS wording, instructions, UI messages and condensed guides; review Korean with family for usability and an independent qualified reviewer for meaning.
- Full sentence-level legal review including current regulations, exceptions, tenant-specific applicability, eligibility rules, official URLs and seasonal programs; obtain safety specialist review of the full emergency and safety content. No certification or agency endorsement implied.
- Native flashlight/device instructions and satellite availability are device-dependent. Verify actual devices; no real emergency calls/texts for testing.
- Confirm current contact details and program dates at publication and periodically afterward; record changes here. Preserve paper resources and advise users to verify current official guidance online when possible.
