# Privacy policy

**Publisher:** Styvens Wentz EI (Entrepreneur individuel, French sole proprietorship), trading as Pixel & Quill Studio  
**SIREN:** 131 995 391 — **SIRET:** 131 995 391 00011 — **APE code:** 6201Z (computer programming)  
**Address:** 138 avenue Victor Hugo, 75016 Paris, France  
**Contact:** [contact@pixelandquillstudio.com](mailto:contact@pixelandquillstudio.com)  
**Last updated:** December 28, 2026

## 1. Publisher and scope
Pixel & Quill Studio (“the publisher”) is the trade name of Styvens Wentz, an individual entrepreneur (EI). This policy applies to this website and to **all the games published by Pixel & Quill Studio**, present and future. Styvens Wentz EI is the data controller for the processing described below, except where a platform provider (for example Google for Google Play Games, Google Play Billing and AdMob) acts as an independent controller for its own services.

Each game does not necessarily use every service described here. **The services actually used by a game, its minimum age and its in-game privacy settings are listed on that game's page**, in the “Good to know” section ([see the games](/games/)).

## 2. What Pixel & Quill Studio does not do
- The games do not ask you to create an account with the publisher: Pixel & Quill Studio has **no account system of its own**. The publisher only operates a minimal server on Cloudflare Workers and D1 for specific features: purchase verification and the anti-reuse purchase ledger (point 4.3), and, in Sentence, the Weekly Challenge and gift codes (point 4.8).
- Pixel & Quill Studio does not directly collect **your real name, email address, precise location, contacts or photos**.
- Pixel & Quill Studio does not sell your data.

## 3. This website
This website offers an audience-measurement tool, used only with your consent (see below), and an optional newsletter signup form. Your language choice, like your choice to accept or decline audience measurement, is stored only in your browser (local storage) and is never sent to the publisher. The hosting provider GitHub may log technical connection data (including IP addresses) for security purposes, under its own [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### Audience measurement (Google Analytics 4)
With your consent, this website uses **Google Analytics 4**, provided by **Google Ireland Limited** (Gordon House, Barrow Street, Dublin 4, Ireland). This tool is used only to produce audience statistics that are as anonymous as possible (pages viewed, approximate country or city, device type, visit source). No advertising is set from this website. Google signals and ad personalisation are disabled.

**Legal basis:** your consent (GDPR art. 6(1)(a) and the French Data Protection Act, art. 82). The Google script is not loaded and no measurement cookies are set until you have accepted.

**Cookies concerned:** `_ga` and `_ga_*`, set by Google for a maximum of 13 months.

**Transfers:** some data (for example an IP address) may be transferred to the United States. Google safeguards these transfers with the EU–US Data Privacy Framework and the European Commission's standard contractual clauses. More information: [Google Privacy Policy](https://policies.google.com/privacy) and [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites).

**Withdrawing consent:** you can accept or decline audience measurement, and withdraw your consent at any time, through the “Cookie settings” link at the bottom of every page. If you decline or withdraw, the `_ga` and `_ga_*` cookies are deleted. You can also install the [Google Analytics opt-out browser add-on](https://tools.google.com/dlpage/gaoptout).

Your choice (acceptance or refusal) is remembered in your browser (local storage) for 6 months, after which you are asked again.

### Newsletter (optional)
If you subscribe to the newsletter, your email address, your language and the date of your consent are processed to send you news about the studio's games. **Legal basis:** your consent (GDPR art. 6(1)(a)), confirmed by a double opt-in email. **Processor:** Brevo (Sendinblue SAS, 106 boulevard Haussmann, 75008 Paris, France), which hosts the data in the European Union. Every email contains an **unsubscribe link**, and you can withdraw your consent at any time, also by writing to the contact address above. **Retention:** until you unsubscribe; addresses that never confirm the subscription are deleted after 30 days, and data is deleted at the latest 3 years after the last interaction with the newsletter.

**Spam protection (Cloudflare Turnstile):** when you start using the newsletter form, this website loads **Cloudflare Turnstile**, provided by **Cloudflare, Inc.**, to distinguish people from bots. Cloudflare then processes technical data, including your IP address and information about your browser and device. The verification token is sent to Brevo with your signup request, and Brevo has Cloudflare verify it. **Legal basis:** the publisher's legitimate interest in protecting the form against spam and abuse (GDPR art. 6(1)(f)). This data may be transferred outside the European Union, notably to the United States; Cloudflare safeguards these transfers with Standard Contractual Clauses and the EU–US Data Privacy Framework. More information: [Cloudflare Turnstile privacy policy](https://www.cloudflare.com/turnstile-privacy-policy/).

## 4. Data processed in the games
### 4.1 Local save (on your device)
Your progress, purchases unlocked, settings, the character sex and name you may choose in the game, your **age bracket** (never your date of birth) and the version of the terms you accepted are stored **on your device**, in an encrypted file. As a guest, they do not leave your device; if you sign in to a platform game service, a copy may also be kept in your cloud save (see 4.2). The publisher has no access to it. It is deleted when you uninstall the game or clear its data.

### 4.2 Platform game services (optional)
Some games offer optional sign-in to a platform game service such as **Google Play Games** (achievements, leaderboards, cloud saves). You can always play without signing in. If you sign in, the platform processes your player ID, gamer name, achievements, scores and, where applicable, a copy of your save, under its own rules (for Google: [Google Privacy Policy](https://policies.google.com/privacy)). Where a game provides for it (for example Sentence), this copy also holds your first-launch answers: your **age bracket** (never your year or date of birth), the version of the terms you accepted, and your character’s sex and name. These answers are restored when you sign in with the same account, for example on another device; the age bracket stored in the cloud then takes precedence over the one entered on the device. Your ad consent choice is not part of it: it stays stored on each device.

### 4.3 In-app purchases
Purchases are handled through the app store (for example **Google Play Billing**). **The publisher never receives your payment details.** The game only receives the purchase confirmation from the store (product ID, purchase token) to unlock the content. To fight fraudulent purchases, prevent reuse and handle refunds, the game sends this confirmation (app name, product ID and purchase token, with no name, email or payment details) to a service operated for the publisher on **Cloudflare Workers** and **Cloudflare D1** (Cloudflare, Inc., database hosted in the **eastern North America** region), which checks it with Google Play. Along with this confirmation, the game sends a **cryptographic hash (SHA-256)** of your technical device identifier (never the original identifier). To prevent reuse and track refunds, a **purchase ledger** stores only a **cryptographic hash (SHA-256)** of the Google Play purchase token (never the raw token), the product ID, whether the product is a consumable, the purchase state, the hash of the technical device identifier of the first device that verified the purchase, and the dates the entry was created and last updated and, where applicable, the date the purchase was revoked. Entries for **consumables** are deleted after **12 months**; entries for **non-consumables** are kept **while the entitlement exists**. Cloudflare also processes technical connection data (such as your IP address) to route and secure requests. To limit abuse, the server keeps **short-lived request counters** on Cloudflare D1, keyed by a hash of your IP address and by a hash of your technical device identifier, over windows of **10 minutes** (number of requests, start and expiry of the window). Expired counters are deleted by a daily cleanup, **at the latest the following day**.

### 4.4 Advertising and consent
Free games may show ads served by **Google AdMob** (for example banners, interstitials and optional rewarded ads). AdMob may process your device's advertising ID, your IP address, technical information (model, OS, language) and ad interaction data, in order to serve and measure ads and to prevent fraud.

In **Sentence**, AdMob may also serve ads provided by partner networks, through AdMob mediation: **Unity Ads** (Unity Technologies, [Unity privacy policy](https://unity.com/legal/privacy-policy)), **Meta Audience Network** (Meta Platforms, [Meta privacy policy](https://www.facebook.com/privacy/policy/)) and **Liftoff Monetize** (Liftoff, formerly Vungle, [Liftoff privacy policy](https://liftoff.ai/privacy-policy/)). These partners may process the same categories of data as AdMob (advertising ID, IP address, technical information, ad interactions). They receive your consent choice collected by the UMP form; for players under 15, the game applies the same restrictions as for AdMob (non-personalised ads).

In the European Economic Area, the United Kingdom and Switzerland, a consent form (**Google User Messaging Platform – UMP**, compliant with the IAB TCF framework) is shown at first launch:
- if you **accept**, **personalised ads** may be shown;
- if you **decline**, only **non-personalised ads** (based on context) are shown, with processing limited to permitted purposes (serving, measurement, fraud prevention).

**Under 15.** If the age given at first launch is under 15 (the age of digital consent in France), the game tells Google (UMP and AdMob “under the age of consent” setting): no consent form is shown and **only non-personalised ads** are served. Ads are also limited to content suitable for the game's audience.

You can **change or withdraw your consent at any time** from the game's settings (the exact menu is given on the game's page). Withdrawal does not affect the lawfulness of prior processing. You can also reset or delete your advertising ID in your device settings (on Android: *Settings → Google → Ads*). More information: [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites).

### 4.5 Emails sent to the publisher
If you write to Pixel & Quill Studio, your email address and message are used only to reply to you.

### 4.6 Audience measurement in the games (Google Analytics for Firebase)
Some games, including **Sentence**, use **Google Analytics for Firebase**, provided by **Google Ireland Limited**, to understand how the game is used and to improve it.

**When measurement takes place.** It only starts once the advertising consent step (UMP) has been completed at launch, and only if the declared age bracket is **15 or older**. No measurement takes place for players under 15, or when the age is unknown. In the European Economic Area, the United Kingdom and Switzerland, you must also have accepted, in the UMP form, storing or accessing information on the device and measuring content performance: without that agreement, nothing is sent. Outside these regions, no form is shown. The conditions are checked again each time you return to the game.

**What is sent.** A few events: the game being opened (with whether it came from the daily reminder), and the start and end of a run (character played, prison, number of days survived, type of ending, whether the character was released). Added to this is data that Google Analytics for Firebase collects automatically: an app instance identifier (specific to the installation, not linked to an account), sessions and usage time, device model, system and app version, language, and an approximate location derived from the (masked) IP address.

**What is not sent.** The inmate name you enter, your Google or Play Games account, your age bracket, any user ID, and the advertising ID (its collection by Google Analytics is turned off). Google’s consent signals for using data for advertising and for ad personalisation are always denied.

**Purposes and retention.** To produce overall statistics on how the game is used and on advertising revenue. This data is not sold. Google keeps it for the limited period set in the publisher’s Google Analytics account.

**Legal basis and choices.** Where the UMP form applies, measurement relies on your consent (Art. 6(1)(a) GDPR and ePrivacy rules). You can change or withdraw this choice at any time in the game: *Settings → Privacy & ads → Manage ad choices*. More information: [Google Privacy Policy](https://policies.google.com/privacy) and [Privacy and Security in Firebase](https://firebase.google.com/support/privacy).

### 4.7 Crash reports in the games (Firebase Crashlytics)
Some games, including **Sentence**, use **Firebase Crashlytics**, provided by **Google Ireland Limited**, to detect and fix crashes.

**When a report is sent.** When a game crashes (including a crash of the game engine), Crashlytics records a report on the device without sending it. The report is only sent at a later launch, once the advertising consent step (UMP) has been completed, and only if the declared age bracket is **15 or older**. In the European Economic Area, the United Kingdom and Switzerland, you must also have accepted, in the UMP form, the same purposes as for audience measurement (section 4.6): storing or accessing information on the device and measuring content performance. Outside these regions, no form is shown. If these conditions are not met, pending reports are deleted from the device without being sent. A crash that happened before the consent step, or during an earlier launch, may therefore be sent at a later launch if the conditions are met by then.

**What is sent.** The technical state of the game at the time of the crash: the execution trace (addresses and names of the program’s functions), the type of error or signal and, for engine crashes, technical data in minidump format that Google only keeps while processing it; the date and time of the crash; the app identifier and version; the system and its version; the device model, processor architecture, memory and storage space; whether the device is rooted, the screen orientation and whether the game was in the background. Added to this are a Crashlytics installation identifier, the Firebase installation identifier and a random session identifier, specific to the installation and not linked to an account. When audience measurement (section 4.6) is active, the latest game events described in that section may accompany the report. In **Sentence**, **GDScript errors** are also reported to Crashlytics as non-fatal errors, containing only the **technical error location and error type**, under the exact same age (15 and over) and consent rules.

**What is not sent.** The game adds no user ID, no custom data and no log to the reports: not the inmate name you enter, not your Google or Play Games account, not your age bracket, not the advertising ID.

**Purposes and retention.** To diagnose and fix crashes and to measure how often they happen. This data is not sold or used for advertising. According to the Firebase documentation, Crashlytics keeps crash traces, data extracted from minidumps and the associated identifiers for 90 days, then starts deleting them.

**Legal basis and choices.** Where the UMP form applies, sending reports relies on your consent (Art. 6(1)(a) GDPR and ePrivacy rules). You can change or withdraw this choice at any time in the game: *Settings → Privacy & ads → Manage ad choices*. Reports not yet sent are then deleted at the latest at the next launch. More information: [Google Privacy Policy](https://policies.google.com/privacy) and [Privacy and Security in Firebase](https://firebase.google.com/support/privacy).

### 4.8 Game server: Weekly Challenge and gift codes (Sentence)
In **Sentence**, the **Weekly Challenge** and **gift codes** run on a service operated for the publisher on **Cloudflare Workers** and **Cloudflare D1** (Cloudflare, Inc., database hosted in the **eastern North America** region).

- **Weekly Challenge:** when you take part, the server stores the week concerned, your **player ID** generated by the game, the **hash (SHA-256) of your technical device identifier** (even if you are signed in to Google Play Games), your **Google Play Games player ID** if you are signed in, your **nickname** (your Google Play Games name if available, otherwise your character’s name), your **score** (score in **points**, best **days** survived, **undos** used, **victory** flag, score timestamp), your number of **attempts** and your **rewards**. Other players can see your nickname, player ID, score and score timestamp in the leaderboard, as well as, where applicable, the crown earned the previous week and the permanent victory badge. Each reward records its identifier, your player ID, the week, its type and reason, the jokers and badge granted, and its creation and claim dates. When you claim a reward, the server also stores the **hash of the technical device identifier** of the device that claimed it and a **one-time request identifier (nonce)**, to deliver the reward only once. These data are deleted **12 months after the end of the week**.
- **Permanent Weekly Challenge victory badge:** when you win a Weekly Challenge, the server stores on Cloudflare D1 your **player ID**, the **week of your first victory** and the badge’s **award timestamp**. If you are signed in to Google Play Games, it may also store your **Google Play Games player ID**, kept with the badge for the same duration and deleted with it. This badge may be shown next to your nickname in the Weekly Challenge leaderboard and in the prison leaderboards. It is kept **while the badge exists**, until a deletion request, unlike the other Weekly Challenge data, which are deleted 12 months after the end of the week. To show these badges in the prison leaderboards, the game sends the server the **Google Play Games player IDs** of the players displayed there, and the server only answers whether each of them has the badge. To limit abuse, this lookup uses the short-lived counters described in section 7, keyed by a hash of the IP address.
- **Gift codes:** when you redeem a gift code, the server stores the redemption per **device** (hashed device identifier) and per **Google Play Games account** (when signed in), along with a redemption identifier, your player ID, the code, jokers granted, redemption date and a **one-time request identifier (nonce)**, to enforce the one-redemption limit and deliver the reward only once. These data are deleted **12 months after the code expires**.

Cloudflare also processes technical connection data (such as your IP address) to route and secure requests.

Cloudflare also processes technical connection data (such as your IP address) to route and secure requests. To limit abuse, the server keeps **short-lived request counters** on Cloudflare D1, keyed by a hash of your IP address and by a hash of your technical device identifier, over windows of **10 minutes** (number of requests, start and expiry of the window). Expired counters are deleted by a daily cleanup, **at the latest the following day**.

To prevent fraud and cheating, purchase verification, the Weekly Challenge and gift code redemption also use **Google Play Integrity**: the game sends an integrity token, which the server has Google decode, together with technical information such as the app version. This checks the authenticity of the app, the integrity of the device and the app licence. Cloudflare Workers keeps technical logs for a few days, including integrity check results for purchase verification and, for refund or cancellation notifications received from Google Play, a partial hash of the purchase token.

## 5. Purposes and legal bases (GDPR)
| Purpose | Legal basis |
|---|---|
| Running the game, saving progress | Performance of a contract (Art. 6(1)(b) GDPR) |
| Unlocking and restoring purchases | Performance of a contract |
| Achievements, leaderboards, cloud saves (if you sign in) | Performance of a contract, at your request |
| Personalised ads | Consent (Art. 6(1)(a) GDPR and ePrivacy rules) |
| Non-personalised ads, security and fraud prevention | Legitimate interest (Art. 6(1)(f) GDPR) in funding free games |
| Replying to your emails | Legitimate interest (Art. 6(1)(f) GDPR) |
| Audience measurement on the website (Google Analytics 4) | Consent (Art. 6(1)(a) GDPR and ePrivacy rules) |
| Audience measurement in the games (Google Analytics for Firebase) | Consent (Art. 6(1)(a) GDPR and ePrivacy rules) |
| Crash reports in the games (Firebase Crashlytics) | Consent (Art. 6(1)(a) GDPR and ePrivacy rules) |
| Weekly Challenge (leaderboard and rewards) and gift code redemption | Performance of a contract (Art. 6.1.b GDPR), at your request |
| Purchase ledger (preventing reuse and handling refunds) and gift code redemption limits | Legitimate interest (Art. 6.1.f GDPR), preventing fraud and abuse |

## 6. Recipients and transfers
The only recipients are the platform and advertising services used by the game concerned, currently **Google** services (Google Ireland Limited / Google LLC: Play Games, Play Billing, AdMob and UMP), as well as AdMob's advertising partners (in Sentence: Unity Ads, Meta Audience Network and Liftoff Monetize) to the extent of your consent. Some data may be transferred outside the European Union (notably to the United States); Google safeguards these transfers with the European Commission's standard contractual clauses and the EU–US Data Privacy Framework. If a future game uses another provider, it will be listed on that game's page and in this policy. Purchase verification and the purchase ledger, as well as Sentence’s Weekly Challenge and gift codes, are operated by **Cloudflare, Inc.** (**Cloudflare Workers** and **Cloudflare D1** database hosted in the **eastern North America** region), acting as a processor for the publisher; Cloudflare safeguards transfers outside the European Union with Standard Contractual Clauses and the EU–US Data Privacy Framework.

When audience measurement on this website has been accepted, **Google Ireland Limited / Google LLC** (Google Analytics 4) is also a recipient, under the conditions described in section 3.

If you subscribe to the newsletter, **Brevo** and **Cloudflare, Inc.** (Cloudflare Turnstile) are also recipients, under the conditions described in section 3.

When a game’s audience measurement is active (section 4.6), **Google Ireland Limited / Google LLC** (Google Analytics for Firebase) is also a recipient of the data described in that section, with the same transfer safeguards as above.

When sending a game’s crash reports is allowed (section 4.7), **Google Ireland Limited / Google LLC** (Firebase Crashlytics) is also a recipient of the data described in that section, with the same transfer safeguards as above.

## 7. Retention
- Local save: until you uninstall the game or clear its data.
- Copy in the cloud save (if you are signed in): until you delete it from your platform account (for Google: Google Play Games settings), under the platform’s rules.
- Platform, billing and advertising data: according to the retention periods of the provider concerned.
- Purchase ledger on Cloudflare D1 (hash of purchase token, product ID, consumable or non-consumable type, state, hash of the first device’s technical identifier, creation, update and revocation dates): **12 months** for consumables; **while the entitlement exists** for non-consumables.
- Weekly Challenge data on Cloudflare D1 (week, player ID, hashed device identifier, Google Play Games ID if signed in, nickname, score in points, days, undos, victory flag, attempts and rewards, including the hashed identifier of the claiming device and the one-time request identifier): **12 months after the end of the week**.
- Permanent Weekly Challenge victory badge on Cloudflare D1 (player ID, week of first victory, award timestamp, Google Play Games player ID if linked): **while the badge exists**, until a deletion request.
- Gift code redemptions on Cloudflare D1 (redemption identifier, code, player ID, hashed device identifier, Google Play Games ID if signed in, jokers, date and one-time request identifier): **12 months after the code expires**.
- Abuse-prevention counters on Cloudflare D1 (hashes of IP address and device identifier, request count, start and expiry times): **10-minute** windows; expired counters are deleted by a daily cleanup, **at the latest the following day**.
- Technical logs of the game server (Cloudflare Workers): a few days.
- Emails sent to the publisher: for as long as needed to handle your request, then 3 years at most.
- Audience-measurement cookies (`_ga`, `_ga_*`): 13 months at most, and only if you have accepted.
- Audience-measurement choice (browser local storage): 6 months.
- Audience measurement in the games (Google Analytics for Firebase): kept by Google for the limited period set in the publisher’s Google Analytics account.
- Crash reports in the games (Firebase Crashlytics): on the device, until they are sent or deleted at the next launch; at Google, 90 days according to the Firebase documentation.

## 8. Your rights
Under the GDPR and the French Data Protection Act, you have the right of access, rectification, erasure, restriction, objection and portability, the right to withdraw your consent at any time, and the right to set instructions on what happens to your data after your death. Most of these rights can be exercised directly, and you can ask the publisher to access or delete data stored on its Cloudflare D1 server:
- by clearing the game's data or uninstalling it (local save);
- from the game's ad settings (ads);
- via your platform account, for example your Google account (game services, purchases, advertising ID);
- through the “Cookie settings” link at the bottom of every page of the website (audience measurement).
- from the game’s ad settings, where they are offered in your region (audience measurement and crash reports in the games);
- by writing to [contact@pixelandquillstudio.com](mailto:contact@pixelandquillstudio.com) to request access to or **deletion** of your data stored on Cloudflare D1 (Weekly Challenge, gift codes or purchase ledger), stating your **Weekly Challenge nickname** and/or your **Google Play Games player ID** (or the gift code used and approximate date) so we can locate your records.

For any question, email the publisher at [contact@pixelandquillstudio.com](mailto:contact@pixelandquillstudio.com); a reply is given within one month. If you believe your rights are not respected, you may lodge a complaint with the **CNIL** (3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France — [www.cnil.fr](https://www.cnil.fr)) or with the data protection authority of your country.

## 9. Children
Each game states its minimum age on its page and in its store listing. Pixel & Quill Studio does not knowingly collect data from children under 13. When a game asks for your age at first launch, only the age bracket is kept, on the device and, if you are signed in to a platform game service, in your cloud save. If you believe a child has provided data, contact the publisher so it can be deleted. No audience measurement in the games (section 4.6) takes place for players under 15. No crash report (section 4.7) is sent for these players: reports recorded on their device are deleted without being sent.

## 10. Security
Local saves are encrypted. Communications with platform services are encrypted (HTTPS). The games request no sensitive permissions (location, contacts, camera, microphone) unless a game's page says otherwise and explains why.

## 11. Changes
Pixel & Quill Studio may update this policy, for example when a new game or feature is released. The date at the top of this page will be updated and, for significant changes, you will be informed in the games concerned and asked to accept the policy again.

## 12. Contact
Styvens Wentz EI (Entrepreneur individuel, French sole proprietorship), trading as Pixel & Quill Studio — SIREN 131 995 391 — SIRET 131 995 391 00011 — 138 avenue Victor Hugo, 75016 Paris, France — [contact@pixelandquillstudio.com](mailto:contact@pixelandquillstudio.com)
