---
title: "Rocco Panetta says Garante's €805m Meta fine shows ePrivacy device-access rules are enforceable on their own"
date: 2026-12-01
dek: "The Italian decision targets a Facebook Android feature that suggested gallery photos while users browsed. The Garante held that reading information stored on a phone needs prior, specific consent, even when processing stays on the device."
whyItMatters: "Product, privacy and data teams should not treat on-device processing or an operating-system permission as consent for every feature that reads photos, files or metadata on a user's device. The technical report says such a feature should have had a separate request, switched off by default. In this case Meta acknowledged that the ePrivacy Directive has no one-stop-shop and that the Garante can enforce national transposing rules, so teams should not assume their lead GDPR authority will handle device-access questions. Teams should map which app features rely on broad device permissions and document the consent behind each one."
categories: [privacy, regulation, metadata]
institutions: [garante]
whoShouldCare: ["DPO", "Legal & compliance", "Mobile product owners", "Privacy engineers"]
importance: 4
format: "Analysis"
byline:
  name: "Rocco Panetta"
  role: "IAPP Country Leader for Italy and managing partner of PANETTA Law Firm, writing for the IAPP"
type: "Enforcement"
region: "Italy"
status:
  stage: "Decision"
  detail: "Provision No. 815 of 13 November 2026"
whatToCheck:
  - "Identify app features that read photos, videos or their metadata through broad operating-system permissions, and check whether each has its own default-off consent request."
  - "Check whether any in-app setting shows as enabled before the user has granted the matching device permission."
  - "Review whether your ePrivacy compliance assumes a lead GDPR authority will handle complaints, given Meta's acknowledgement in this case that the ePrivacy Directive has no one-stop-shop mechanism."
sources:
  - name: "Garante per la protezione dei dati personali"
    title: "Provvedimento del 13 novembre 2026 [10321455], n. 815"
    url: "https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10321455"
    primary: true
  - name: "IAPP"
    title: "The Garante's recent 805M euro sanction on the ePrivacy Directive"
    url: "https://iapp.org/news/a/the-garante-s-recent-805m-euro-sanction-on-the-e-privacy-directive"
related: [italy-s-garante-fines-meta-805-million-over-facebook-app-s-access-to-a]
card:
  figure: "€805m"
  caption: "Garante fine on Meta over Facebook's access to Android photo galleries"
---

Writing for the IAPP, Rocco Panetta argues that the Garante's **€805 million fine against Meta** shows that ePrivacy rules can be enforced in their own right. He also says that cooperation with regulators can affect the size of a penalty.

Provision No. 815 of 13 November 2026 applies **Article 122 of Italy's Privacy Code**, which transposes Article 5(3) of the ePrivacy Directive. It concerns the Facebook feature "Get suggestions from the gallery when browsing Facebook" for Italian Android users. The case began with a complaint from the Bolzano consumer centre CTCU in July 2025.

The Garante's technical report found that the in-app toggle was preset to "on". It also found that Meta had merged several features with different access needs into a single permission request. Meta argued that the Irish DPC was competent and that processing stayed on the device. The Garante states that Article 122 does not require information to leave the device, and Meta itself acknowledged that the ePrivacy Directive has no one-stop-shop mechanism.
