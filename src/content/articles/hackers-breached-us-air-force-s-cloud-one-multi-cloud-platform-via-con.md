---
title: "Hackers breached US Air Force's Cloud One multi-cloud platform via control plane, Reuters reports"
date: 2026-12-01
dek: "Intruders exploited a software flaw to reach the control plane of a platform combining Microsoft, Amazon, Oracle and Alphabet services; migrations were paused and the extent of any data theft is unclear."
whyItMatters: "The reported route in was the control plane, not a single application, which means one compromised layer could expose data across several providers at once. Organisations running multi-cloud estates should check whether their data inventory records which provider and which control-plane identities can reach each sensitive dataset, and whether privileged access to management planes is reviewed as strictly as access to the data itself. The Air Force's decision to pause migrations also shows why migration plans need a security gate that can halt data moves when an incident is found."
categories: [security, platforms]
institutions: []
whoShouldCare: ["CISO", "CDO", "Cloud platform owners", "Data stewards"]
importance: 3
type: "Announcement"
region: "US"
status:
  stage: "Unconfirmed"
  detail: "Reported by Reuters; the Air Force neither confirms nor denies the breach"
sources:
  - name: "CDO Magazine"
    title: "Hackers breach US Air Force's Cloud One platform, raising multi-cloud security concerns"
    url: "https://www.cdomagazine.tech/us-federal-news-bureau/hackers-breach-us-air-forces-cloud-one-platform-raising-multi-cloud-security-concerns"
  - name: "CBS News"
    title: "U.S. Air Force cloud platform breached by hackers, report says"
    url: "https://www.cbsnews.com/news/u-s-air-force-cloud-platform-breached-by-hackers/"
related: [sap-confirms-cyber-incident-after-reports-hackers-accessed-its-github, report-says-accenture-contractor-connected-personal-claude-code-agent]
card:
  figure: "Control plane"
  caption: "Attackers reached Cloud One's control plane via a software vulnerability, Reuters reported"
---

Hackers breached Cloud One, the US Air Force's main cloud-computing platform, according to a 27 November Reuters report cited by CDO Magazine. The intrusion was discovered during work to upgrade the system. Cloud One combines services from **Microsoft, Amazon, Oracle and Alphabet** and supports applications for personnel data, pay, logistics, maintenance, air defence and weapons tracking.

Reuters reported that the attackers exploited a software vulnerability to reach the platform's **control plane**, which one source compared to a "universal remote". The Air Force paused migration of back-office applications, blocked updates to applications already on the platform and brought in US Cyber Command. Reuters could not establish whether data was stolen.

The Air Force told CBS News it does not comment on the security posture or vulnerabilities of specific networks, neither confirming nor denying the breach. The Defense Department said its systems are safe and that it will maintain all mission-critical operations. Leidos, Cloud One's main contractor since May, declined to comment on the hack.

*Editor's note: This article relies on secondary coverage of a Reuters report based on unnamed sources; the Air Force has not confirmed the breach.*
