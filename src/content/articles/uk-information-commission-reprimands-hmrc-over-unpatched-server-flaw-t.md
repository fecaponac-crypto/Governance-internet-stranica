---
title: "UK Information Commission reprimands HMRC over unpatched server flaw that exposed 8.5 million contact records"
date: 2026-12-18
dek: "HMRC left a known Oracle WebLogic flaw unfixed while a data centre migration slipped; attackers took call centre records, and those affected were never notified."
whyItMatters: "The case shows how a risk acceptance tied to a planned migration can become a long-running security failure once the migration date slips. Teams that hold personal data on legacy platforms should make sure any decision to defer patching has an owner and an expiry date, and that it is reviewed against the migration timeline. Low-sensitivity datasets such as call centre logs still count: the regulator said the absence of complaints does not show an absence of harm. Organisations should also record their reasoning when they decide not to notify the people affected by a breach."
categories: [security, privacy, regulation]
institutions: [ico]
whoShouldCare: ["CISO", "DPO", "Data owners", "Legal & compliance"]
importance: 4
type: "Enforcement"
region: "UK"
status:
  stage: "Decision"
  detail: "Reprimand; HMRC accepts the findings in full"
whatToCheck:
  - "Check whether any risk acceptances for unpatched vulnerabilities depend on migration or decommissioning dates that have since slipped."
  - "Confirm that the timelines for fixing high-risk vulnerabilities in your patch policy are actually met on legacy systems holding personal data, including through regular scanning and penetration tests."
  - "Review whether logs of customer contacts, such as call centre records, are covered by your inventory of personal data and by your breach-notification assessments."
enforcement:
  case: ico-hmrc-weblogic-breach
  action: "Reprimand"
  authority: "Information Commission (ICO)"
  parties: "HM Revenue and Customs (HMRC)"
  framework: "UK data protection"
  jurisdiction: "UK"
  law: "UK data protection legislation"
  date: 2026-12-18
sources:
  - name: "HM Revenue and Customs (GOV.UK)"
    title: "HMRC's response to the Information Commission report on a 2023 data incident"
    url: "https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "British tax agency was hacked and never told 8.5 million people their data was stolen"
    url: "https://therecord.media/british-tax-agency-hacked-and-never-told-victims"
related: [uk-information-commission-fines-nhs-dumfries-and-galloway-102-900-over]
card:
  figure: "8.5 million"
  caption: "Customer contact records taken from an unpatched HMRC legacy server in 2023"
---

The UK Information Commission has **reprimanded HM Revenue and Customs (HMRC)** after attackers exploited CVE-2017-10271, a known flaw in an Oracle WebLogic server, in late 2023. They took **8.5 million customer contact records**: names, addresses and the dates and times people contacted HMRC. According to The Record, HMRC learned of the flaw in March 2023. It judged the risk 'acceptable' because it planned to leave the data centre, but the migration slipped. Its own policy required high-risk fixes within 30 days.

The National Cyber Security Centre alerted HMRC in January 2024. The Record reports that the regulator found the breach 'could have been avoided', that HMRC had run no vulnerability scans or penetration tests on the systems, and that it had breached data protection law from 2018 until 2024. Patching began only in February 2024 and finished that December. The regulator had already reprimanded HMRC over security in January 2022. The regulator did not find that HMRC was required to notify those affected, and HMRC says it will not contact them.

HMRC says it accepts the findings in full. It expects to close its remaining legacy data centres by the end of 2028.
