---
title: "New York regulator fines MoneyGram $5m after help desk MFA resets enabled 2024 cyber-attack"
date: 2026-12-23
dek: "NYDFS found MoneyGram's MFA reset relied only on knowledge factors, a high-risk help desk vendor went unassessed for two years and its risk assessment policy fell short of Part 500."
whyItMatters: "The order shows a regulator treating identity-verification data as a control in its own right: manager names, email addresses and phone numbers were judged insecure because the attacker already held them. Teams should check whether credential-reset processes, including those run by outsourced help desks, require a possession or inherence factor. The finding that business owners, not security staff, decided which assets entered risk assessments is a reminder that asset inventories and ownership records need central coverage, and that vendor risk tiers must actually trigger the reviews policies promise."
categories: [security, regulation, privacy]
institutions: []
whoShouldCare: ["CISO", "Legal & compliance", "Third-party risk managers", "DPO"]
importance: 3
type: "Enforcement"
region: "US"
status:
  stage: "Decision"
  detail: "Consent order approved 23 December 2026; not subject to review outside DFS"
enforcement:
  case: nydfs-moneygram-part-500
  action: "Settlement"
  authority: "New York State Department of Financial Services (NYDFS)"
  parties: "MoneyGram Payment Services, Inc."
  framework: "US state"
  jurisdiction: "New York, US"
  amount: 5000000
  currency: "USD"
  law: "23 NYCRR §§ 500.3(a), (d), (g), (l), (m), 500.9(b), 500.11(a), 500.12(a)-(b); penalty under NY Financial Services Law § 408"
  date: 2026-12-23
  final: true
sources:
  - name: "New York State Department of Financial Services"
    title: "Consent Order: In the Matter of MoneyGram Payment Services, Inc."
    url: "https://www.dfs.ny.gov/system/files/documents/2026/12/12-23-26-Moneygram-Consent-Order.pdf"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "MoneyGram agrees to $5 million settlement after 2024 cyberattack"
    url: "https://therecord.media/moneygram-new-york-state-5-million-settlement"
related: [nydfs-settles-with-rocket-mortgage-and-mr-cooper-for-6-75m-over-mfa-ga]
card:
  figure: "$5m"
  caption: "NYDFS penalty on MoneyGram over help desk MFA resets and vendor risk failings"
---

New York's Department of Financial Services (DFS) has settled with MoneyGram Payment Services over a September 2024 cyber-incident. Under a consent order approved on 23 December 2026, the company agreed to a **$5 million civil penalty**.

DFS found that attackers impersonated employees and persuaded staff at MoneyGram's outsourced IT help desk to reset passwords and MFA credentials, including for administrator accounts. The reset procedure checked only knowledge factors, such as a manager's name, email address and phone number, which **rendered MFA ineffective**. The attackers then exfiltrated New York consumers' data, including Social Security numbers, ID document copies and bank account numbers.

DFS also found that MoneyGram did not assess the 'High' risk help desk vendor between September 2020 and October 2022, and that, before May 2024, its risk assessment policy relied on business owners rather than security staff to identify assets for assessment. DFS credited the company's cooperation and remediation.
