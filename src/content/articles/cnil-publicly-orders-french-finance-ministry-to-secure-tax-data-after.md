---
title: "CNIL publicly orders French finance ministry to secure tax data after DGFIP breaches hit over 1m people"
date: 2026-12-10
dek: "The CNIL found missing multi-factor authentication, over-broad access rights, no logging or alerting and unlimited retention after two summer 2026 breaches. The ministry has six months to comply."
whyItMatters: "The findings read as a checklist of basic controls that turned one compromised account into nationwide exposure: data owners should confirm that access rights and data partitions match each user's actual scope, not the whole dataset. Teams should verify that defined retention periods are actually enforced in applications, not only documented. Security and privacy leads should check that MFA covers all remote access, that personal devices cannot reach core systems, and that logging and anomaly alerts would detect bulk exfiltration."
categories: [security, privacy, regulation]
institutions: [cnil]
whoShouldCare: ["DPO", "CISO", "Data stewards", "Legal & compliance"]
importance: 4
type: "Enforcement"
region: "France"
status:
  stage: "Decision"
  detail: "Formal notice with a six-month compliance period; no sanction imposed yet"
whatToCheck:
  - "Check that retention periods defined for each application are technically enforced rather than data being kept indefinitely."
  - "Review whether user access rights and data segregation limit a compromised account to its own unit's data rather than the whole dataset."
  - "Confirm that remote access requires multi-factor authentication and that logging and anomaly alerts would detect large-scale data extraction."
enforcement:
  case: cnil-dgfip-data-breaches-security
  action: "Order"
  authority: "CNIL"
  parties: "French ministry of public action and accounts (direction générale des finances publiques, DGFIP)"
  framework: "GDPR"
  jurisdiction: "France"
  law: "GDPR security obligation; data retention"
  date: 2026-12-10
sources:
  - name: "CNIL"
    title: "Cybersécurité : la CNIL met en demeure la direction générale des finances publiques (DGFIP)"
    url: "https://www.cnil.fr/fr/mise-en-demeure-dgfip"
    primary: true
related: []
card:
  figure: "1m+"
  caption: "Individuals and professionals whose tax and cadastral data was stolen from the DGFIP"
---

France's data protection authority, the CNIL, has issued a public formal notice to the ministry overseeing the **DGFIP**, the public finances directorate, after two data breaches in summer 2026. The breaches affected the "e-contacts" taxpayer messaging application and a professional cadastral data server, and the tax and land-registry data of **more than one million** individuals and professionals was stolen.

The CNIL found that no retention periods were applied to e-contacts data. It also cited remote access to two portals without multi-factor authentication, staff using personal computers on which spyware captured credentials, excessive access rights, no segregation between local offices' data, incomplete logging and no alerts for unusual activity.

The formal notice (decision MED-2026-199 of 26 November) gives the ministry six months to comply. If it does, the case will be closed by a decision that is also made public; if not, the CNIL president may refer it to the CNIL's restricted committee, which can impose a sanction.
