---
title: "Citrix says Christmas Eve breach of its Endpoint Management cloud exposed customer credentials and keys"
date: 2026-12-28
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
  - name: "Citrix"
    title: "Citrix Security Advisory for Impact of CVE-2026-90436 on Citrix Endpoint Management - XenMobile Server"
    url: "https://support.citrix.com/external/article/CTX697472"
    primary: true
  - name: "The Hacker News"
    title: "Citrix Says Hacker Stole Customer Data in Endpoint Management Cloud Breach, Urges Credential Rotation"
    url: "https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html"
  - name: "The Record (Recorded Future News)"
    title: "Citrix says breach exposed customers’ device management credentials"
    url: "https://therecord.media/citrix-cyberattack-breach-cloud"
related: [sap-confirms-cyber-incident-after-reports-hackers-accessed-its-github, trend-micro-says-hackers-stole-partner-portal-passwords-via-microsoft]
card:
  figure: "CVE-2026-90436"
  caption: "Known Apache Axis 1.4 flaw used to breach Citrix Endpoint Management cloud"
---

Citrix disclosed on 28 December 2026 that an attacker broke into its **Citrix Endpoint Management (CEM)** cloud service on 24 December and copied customer data. Companies use CEM to manage employees' phones and laptops. Citrix said it contacted affected customers directly, but has not said how many there are.

Depending on the customer, exposed data ranges from staff names, emails and mobile numbers to device location histories, credentials, tokens, certificates and keys. Citrix is treating **every stored credential and key for an affected customer as exposed**. It tells all CEM cloud customers, notified or not, to rotate them and to assess whether they have breach-notification duties of their own.

The attacker used CVE-2026-90436, a flaw in Apache Axis 1.4, an obsolete component that will not receive a fixed release. It was disclosed on 6 November, and CISA listed it as actively exploited on 18 November, **36 days before the breach**. Citrix has not said when it learned that its service was exposed.

Citrix says it rebuilt the service and found no evidence that other products were accessed. The data theft did not involve customer-run XenMobile servers, but the same flaw is being exploited on unpatched ones, and Citrix urges customers to install its updates.

*Editor's note: We could not open Citrix's incident notice, so its content is taken from The Record and The Hacker News. The advisory on XenMobile Server was checked directly.*
