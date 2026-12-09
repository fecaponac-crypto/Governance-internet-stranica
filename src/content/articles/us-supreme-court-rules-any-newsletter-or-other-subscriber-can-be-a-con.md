---
title: "US Supreme Court rules any newsletter or other subscriber can be a 'consumer' under the Video Privacy Act"
date: 2026-12-09
dek: "In Salazar v. Paramount Global, a unanimous Court held that the VPPA covers people who obtain any good or service from a video provider, letting a Meta pixel claim against 247Sports go back to the lower courts."
whyItMatters: "Any organisation with US users that hosts or embeds video can no longer assume the VPPA only reaches paying video subscribers: a newsletter sign-up, account registration or loyalty programme may be enough. Privacy and data teams should map which tracking tools on video pages send video titles, URLs or page titles alongside identifiers such as Facebook IDs, hashed emails or device IDs, including server-side conversion APIs. Where those flows continue, the law requires informed, written consent that is distinct and separate from other terms, which a general privacy policy or cookie banner may not satisfy."
categories: [privacy, regulation]
institutions: []
whoShouldCare: ["DPO", "Legal & compliance", "Data stewards", "Marketing technology owners"]
importance: 4
type: "Enforcement"
region: "US"
status:
  stage: "Court ruling"
  detail: "Reversed and remanded; Paramount's other defences may still be raised"
whatToCheck:
  - "Inventory every page and app that hosts or embeds video and every route by which users can subscribe, register or buy anything from you."
  - "Capture actual network traffic from video pages, including server-side integrations, to see whether video titles, URLs or page titles are sent to third parties with user identifiers."
  - "Check whether consent for sharing viewing information is informed, written and separate from other terms, and whether your consent platform actually blocks transmission until it is given."
enforcement:
  case: salazar-v-paramount-vppa
  action: "Court ruling"
  authority: "US Supreme Court"
  parties: "Michael Salazar v Paramount Global (247Sports)"
  framework: "US federal"
  jurisdiction: "US"
  law: "Video Privacy Protection Act, 18 U.S.C. § 2710(a)(1) and (b)"
  date: 2026-12-09
sources:
  - name: "Supreme Court of the United States"
    title: "Salazar v. Paramount Global, dba 247Sports, No. 25-459 (slip opinion)"
    url: "https://www.supremecourt.gov/opinions/26pdf/25-459_2d83.pdf"
    primary: true
  - name: "Privacy World (Squire Patton Boggs)"
    title: "Breaking: Unanimous Supreme Court expands who can sue under the VPPA"
    url: "https://www.privacyworld.blog/2026/12/breaking-unanimous-supreme-court-expands-who-can-sue-under-the-vppa/"
related: []
card:
  figure: "$2,500"
  caption: "VPPA liquidated damages per violation; any subscriber can now count as a 'consumer'"
---

The US Supreme Court ruled unanimously on 9 December 2026 in *Salazar v. Paramount Global* that a person is a "consumer" under the Video Privacy Protection Act (VPPA) if they rent, buy or subscribe to **any good or service** from a video tape service provider, not only video offerings. Justice Gorsuch wrote the opinion; Justice Barrett concurred separately on standing.

Michael Salazar subscribed to the email newsletter of Paramount's 247Sports website. He alleged that a Meta pixel embedded in its free videos let Facebook identify him and what he watched. The Sixth Circuit had held he was not a consumer. The Act provides **liquidated damages of $2,500 per violation**.

The Court reversed and remanded. Paramount's other defences, that it is not a video tape service provider and did not knowingly disclose personally identifiable information, may still be argued. According to Privacy World, the ruling is likely to fuel more VPPA claims in 2027.
