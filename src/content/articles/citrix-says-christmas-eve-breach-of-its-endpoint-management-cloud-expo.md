---
title: "Citrix says Christmas Eve breach of its Endpoint Management cloud exposed customer credentials and keys"
date: 2026-12-29
dek: "An attacker exploited a known flaw in obsolete Apache Axis 1.4. Citrix tells all CEM cloud customers to rotate keys, tokens and certificates and to assess their own breach-notification duties."
whyItMatters: "Citrix has left it to customers to decide whether they must notify regulators, and under European and British law the 72-hour clock generally runs from awareness of a reportable breach, so DPOs need to assess now what CEM held about their staff, including location histories. Security teams should rotate every secret stored in CEM, not only those for notified tenants. The breach also shows why software inventories should flag obsolete, unmaintained components in supplier services, not just in-house systems."
categories: [security, privacy]
institutions: []
whoShouldCare: ["CISO", "DPO", "Legal & compliance", "IT asset owners"]
importance: 4
type: "Announcement"
region: "Global"
status:
  stage: "Announced"
  detail: "Citrix disclosed the breach and notified affected customers; attacker not attributed"
whatToCheck:
  - "Determine whether your organisation uses CEM cloud and rotate all API keys, tokens, certificates, directory credentials and Wi-Fi and VPN passwords stored in it, whether or not Citrix notified you."
  - "Assess whether the exposed staff data, including device location histories, makes this a reportable personal data breach under GDPR or UK GDPR and document the decision."
  - "Review logs for unusual activity since 24 December and warn staff about phishing that impersonates colleagues."
sources:
  - name: "The Record (Recorded Future News)"
    title: "Citrix says breach exposed customers’ device management credentials"
    url: "https://therecord.media/citrix-cyberattack-breach-cloud"
related: [sap-confirms-cyber-incident-after-reports-hackers-accessed-its-github, trend-micro-says-hackers-stole-partner-portal-passwords-via-microsoft]
card:
  figure: "CVE-2026-90436"
  caption: "Known Apache Axis 1.4 flaw used to breach Citrix Endpoint Management cloud"
---

Citrix has disclosed that an attacker broke into its **Citrix Endpoint Management (CEM)** cloud service on 24 December and stole customer data, according to The Record. The company said it contacted affected customers directly but did not name them or give a count. Sales intelligence firm Enlyft estimates about 1,700 organisations use Citrix's device-management software.

Citrix said exposed data ranged from staff names, emails and mobile numbers to device location histories, credentials, tokens, certificates and keys, and that it is treating **every stored credential and key for an affected customer as exposed**. The attacker exploited CVE-2026-90436 in Apache Axis 1.4, an unmaintained component that CISA added to its Known Exploited Vulnerabilities catalogue on 18 November.

Citrix said it rebuilt the service and removed the component. On-premises XenMobile Server was not hit by the cloud breach, though unpatched servers have been attacked via the same bug.

*Editor's note: This article relies on a single secondary news report; Citrix's own notice was not reviewed.*
