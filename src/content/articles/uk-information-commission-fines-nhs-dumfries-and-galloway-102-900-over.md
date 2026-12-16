---
title: "UK Information Commission fines NHS Dumfries and Galloway £102,900 over ransomware theft of patient data"
date: 2026-12-16
dek: "Weak passwords, no multifactor authentication for remote access and poor monitoring let INC Ransom take data on at least 474,741 people, including children's mental health records and genetic test results."
whyItMatters: "The penalty notice ties the fine to specific, checkable controls: password length and blocklists, account lockout, MFA on remote and admin access, access rights and exfiltration monitoring. A single backup drive holding two decades of patient records, staff grievance files and third-party data turned one intrusion into a breach affecting more people than the region's population, so retention and data minimisation on backups and shared drives are as relevant as perimeter security. Public bodies should also note the regulator's stated willingness to fine them in serious cases, albeit with heavy reductions."
categories: [security, privacy, regulation]
institutions: [ico]
whoShouldCare: ["DPO", "CISO", "Data stewards", "Legal & compliance"]
importance: 4
type: "Enforcement"
region: "UK"
status:
  stage: "Decision"
  detail: "Board admitted the failings, waived appeal and has paid the fine"
whatToCheck:
  - "Confirm that every account with VPN or remote access genuinely needs it and is protected by multifactor authentication, including administrator accounts."
  - "Review password policy for minimum length, common-password blocking and lockout duration against the weaknesses cited in the penalty notice."
  - "Identify backups and network drives holding long historical records, staff files or third-party data, and check retention, access rights and monitoring for bulk exfiltration."
enforcement:
  case: ico-nhs-dumfries-galloway-ransomware
  action: "Fine"
  authority: "Information Commission (formerly the ICO)"
  parties: "NHS Dumfries and Galloway"
  framework: "UK data protection"
  jurisdiction: "UK"
  amount: 102900
  currency: "GBP"
  law: "UK GDPR Articles 5(1)(f) and 32(1)"
  date: 2026-12-11
  final: true
sources:
  - name: "Information Commission"
    title: "Dumfries and Galloway NHS Board"
    url: "https://ico.org.uk/action-weve-taken/enforcement/2026/12/dumfries-and-galloway-nhs-board/"
    primary: true
  - name: "Information Commission"
    title: "Penalty Notice: Dumfries and Galloway NHS Board"
    url: "https://ico.org.uk/media2/fxjhjpwo/dumfries-and-galloway-nhs-board-mpn.pdf"
  - name: "The Record (Recorded Future News)"
    title: "Scottish health board warned twice before hackers stole two decades of patient data"
    url: "https://therecord.media/nhs-cyberattack-scotland-ransomware"
related: [nydfs-settles-with-rocket-mortgage-and-mr-cooper-for-6-75m-over-mfa-ga, tfl-breach-exposes-data-of-about-265-000-oyster-photocard-holders-incl]
card:
  figure: "£102,900"
  caption: "Fine on NHS Dumfries and Galloway after ransomware exposed 474,741+ people's data"
---

The Information Commission, formerly the Information Commissioner's Office, has fined NHS Dumfries and Galloway **£102,900** after a 2024 ransomware attack by the INC Ransom group. The penalty notice, dated 11 December and announced on 16 December, finds infringements of **Articles 5(1)(f) and 32(1) of the UK GDPR**. The breach affected **at least 474,741 people**, and 7.1 million of more than 8.7 million stolen files were published online.

According to the penalty notice, attackers entered in February 2024 through a VPN using valid credentials for an account that should not have had remote access. The Record reports that auditors had warned the board twice in the preceding months. The board allowed five-character passwords, lacked multifactor authentication for remote access and administrator accounts, granted excessive access rights and could not detect large-scale data theft. The regulator found failings dating back nearly six years, to when the GDPR took effect.

A £490,000 starting figure was cut for cooperation, public-service funding and early settlement. The board admitted the violations and agreed not to appeal; according to The Record, the regulator confirmed the fine has been paid in full.
