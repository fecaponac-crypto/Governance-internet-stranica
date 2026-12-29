---
title: "Yale New Haven Health to pay $7m to three US states after MFA lapse led to breach of 5.83m patients"
date: 2026-12-28
dek: "New York, Connecticut and Massachusetts say an engineer briefly disabled multi-factor authentication on the VPN, letting in a hacker. The settlement also requires five years of annual security assessments."
whyItMatters: "The case shows that a temporary control change, here disabling MFA on a VPN, can be enough to establish a security failure. Change management for security controls needs approval, time limits and logging. The required safeguards explicitly include data retention and deletion, so data owners should check whether broad patient databases and derived sensitive attributes, such as the cancer-patient flag, are kept longer or more widely than needed. Health and other regulated organisations can use the list of mandated measures as a benchmark against their own programmes."
categories: [security, privacy, regulation]
institutions: []
whoShouldCare: ["CISO", "DPO", "Legal & compliance", "Data stewards"]
importance: 3
type: "Enforcement"
region: "US"
status:
  stage: "Decision"
  detail: "Settlement with three state attorneys general; annual assessments for five years"
enforcement:
  case: ny-ct-ma-ag-yale-new-haven-health-breach
  action: "Settlement"
  authority: "Attorneys general of New York, Connecticut and Massachusetts"
  parties: "Yale New Haven Health"
  framework: "US state"
  jurisdiction: "New York, Connecticut and Massachusetts (US)"
  amount: 7000000
  currency: "USD"
  date: 2026-12-28
  final: true
sources:
  - name: "Connecticut Attorney General"
    title: "Attorney General Tong Leads $7 Million Settlement with Yale New Haven Health over Data Breach"
    url: "https://portal.ct.gov/ag/press-releases/2026-press-releases/settlement-with-yale-new-haven-health-over-data-breach"
    primary: true
  - name: "New York State Attorney General"
    title: "Attorney General James Secures $7 Million From Yale New Haven Health for Failing to Protect Patients' Data"
    url: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-7-million-yale-new-haven-health-failing-protect"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "Yale New Haven Health to pay $7 million for cybersecurity failings leading to 2025 breach"
    url: "https://therecord.media/yale-new-haven-health-to-pay-7-million-for-breach"
related: [uk-information-commission-fines-nhs-dumfries-and-galloway-102-900-over]
card:
  figure: "$7m"
  caption: "Paid by Yale New Haven Health to three states over breach of 5.83m patients' data"
---

Yale New Haven Health, a Connecticut academic health system, will pay **$7 million** to New York, Connecticut and Massachusetts after a breach that compromised data on about **5.83 million patients**, including 4.38 million in Connecticut and 595,372 in New York. Connecticut, which led the case, will receive $4.43 million and New York about $1.37 million. The settlement was announced on 28 December 2026.

The states' investigation found that a hacker had repeatedly tried to enter the system's VPN using 28 IP addresses and credentials from 561 compromised accounts. The attempts succeeded in October 2024, after a firewall engineer temporarily disabled certain multi-factor authentication procedures. Within 48 hours the attacker moved across the network and deployed ransomware on 20 servers. The attacker then reached patient records containing Social Security numbers, contact details and a flag identifying cancer patients, more than five gigabytes in all.

The settlement requires a comprehensive security programme, staff training, an incident response plan and annual assessments for five years. It also requires safeguards covering authentication, encryption, segmentation, and data retention and deletion. Yale New Haven Health said all affected patients were notified and patient care was not disrupted.
