---
title: "NYDFS settles with Rocket Mortgage and Mr. Cooper for $6.75m over MFA gaps, late reporting and data disposal"
date: 2026-11-19
dek: "A Rocket Mortgage consent order shows that six cyber events reached the regulator only after examiners asked about them, and that written rules for disposing of nonpublic information were missing until December 2020."
whyItMatters: "NYDFS treated a vague retention line in an IT policy as a breach. It said there was no process for classifying and purging NPI that was no longer needed. Records and data owners should check whether their retention schedules come with documented identification and deletion procedures, and whether disposal actually takes place. Security and compliance teams should also confirm that incident-escalation paths trigger regulator notifications."
categories: [security, regulation, privacy]
institutions: []
whoShouldCare: ["CISO", "Legal & compliance", "Data stewards", "DPO"]
importance: 3
type: "Enforcement"
region: "US"
status:
  stage: "Decision"
  detail: "Consent orders effective 19 November 2026; MFA audits due within 90 days"
enforcement:
  case: nydfs-rocket-mortgage-mr-cooper-part-500
  action: "Settlement"
  authority: "New York State Department of Financial Services (NYDFS)"
  parties: "Rocket Mortgage, LLC ($2m); Nationstar Mortgage LLC d/b/a Mr. Cooper ($4.75m)"
  framework: "US state"
  jurisdiction: "New York, US"
  amount: 6750000
  currency: "USD"
  law: "23 NYCRR Part 500, §§ 500.12, 500.13, 500.17(a); Section 500.9 (Mr. Cooper)"
  date: 2026-11-19
  final: true
sources:
  - name: "New York State Department of Financial Services"
    title: "Consent Order: In the Matter of Rocket Mortgage, LLC"
    url: "https://www.dfs.ny.gov/system/files/documents/2026/11/ea20261119-order-rocket-mortgage.pdf"
    primary: true
  - name: "Data Protection Report (Norton Rose Fulbright)"
    title: "Policies are not enough: recent NYDFS $4.75M and $2M fines"
    url: "https://www.dataprotectionreport.com/2026/12/policies-are-not-enough-recent-nydfs-4-75-m-and-2m-fines/"
related: [new-york-dfs-links-post-quantum-cryptography-readiness-to-part-500-ass]
card:
  figure: "$6.75m"
  caption: "Combined NYDFS penalties on Rocket Mortgage and Mr. Cooper under Part 500"
---

The New York Department of Financial Services (NYDFS) announced two settlements under its Cybersecurity Regulation (23 NYCRR Part 500) on 19 November 2026. Rocket Mortgage agreed to pay **$2 million**. Nationstar Mortgage, trading as Mr. Cooper, agreed to pay **$4.75 million**, according to Norton Rose Fulbright's Data Protection Report.

Rocket Mortgage's consent order covers seven business email compromises between December 2019 and August 2021. The regulator found three breaches of the rules:

- weak multi-factor authentication (MFA), including a gap that opened after a Microsoft Office 365 migration;
- no written procedures for periodically disposing of nonpublic information (NPI) until December 2020;
- failure to report incidents within 72 hours.

Examiners learned of six incidents only during an October 2021 examination.

Mr. Cooper's case began in October 2023, when an attacker posing as an employee had the IT help desk reset a privileged account's password, reached a trusted remote-access tool without an MFA check, and took personal data of substantially all current and former customers. According to the law firm, NYDFS also found a four-year gap between completed risk assessments. Both firms must audit their current MFA controls within 90 days and report the results to NYDFS.
