---
title: "Gov.uk One Login admin access flaw still unfixed 18 months after red team test, Computer Weekly reports"
date: 2026-12-09
dek: "Insider sources say privileged access to the UK government identity system is still possible from unmanaged and personal devices, without privileged access workstations recommended by the NCSC."
whyItMatters: "Privileged administrator access is the route to bulk personal data and code, so controls over which devices can reach admin interfaces are a data protection measure, not only an IT one. Organisations that rely on, or benchmark against, the NCSC Cyber Assessment Framework should check whether privileged operations are confined to dedicated, trusted devices and whether admin activity is visible to monitoring. Red team findings should be tracked to closure with named owners, since an open finding can persist through reorganisations and platform migrations."
categories: [security, privacy]
institutions: []
whoShouldCare: ["CISO", "DPO", "Identity and access management leads", "Public sector CDOs"]
importance: 3
type: "Case study"
region: "UK"
status:
  stage: "Unconfirmed"
  detail: "Based on insider sources; government declined to comment but did not dispute the report"
sources:
  - name: "Computer Weekly"
    title: "Security vulnerability in One Login still not fixed 18 months after discovery"
    url: "https://www.computerweekly.com/news/366655651/Security-vulnerability-in-One-Login-still-not-fixed-18-months-after-discovery"
related: [uk-ncsc-reports-marked-rise-in-ai-assisted-attacks-using-repurposed-re, uk-government-confirms-ai-enabled-cyber-attack-forced-dwp-to-take-bene]
card:
  figure: "18 months"
  caption: "Reported One Login privileged-access flaw still unfixed since March 2025 red team test"
---

A vulnerability in **Gov.uk One Login** that could let attackers gain privileged administrator access without being detected by security monitoring remains unresolved, according to Computer Weekly. The flaw was identified in a red teaming exercise by consultancy Cyberis in March 2025.

According to insider sources cited by the outlet, the One Login team does not use privileged access workstations (PAWs), and privileged access is still available from unauthenticated devices, including personally owned computers. A since-removed job advert described work on a privileged access management system based on Microsoft Entra, which the outlet says has only been tested for about a month. Computer Weekly previously reported that One Login met **21 of 41 Cyber Assessment Framework outcomes** in April 2025.

The government said it could not comment on operational security arrangements, stressed its monitoring and NCSC-supported testing, and did not dispute the story. One Login serves more than 200 government services.

*Editor's note: This article relies solely on a secondary media report drawing on insider sources, which the government declined to confirm.*
