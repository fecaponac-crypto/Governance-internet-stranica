---
title: "Elijah Fernandez urges data leaders to prove deletion, not just publish retention schedules"
date: 2026-12-23
dek: "Writing in CDO Magazine, the healthcare IT practitioner argues that an unenforced retention schedule is not a control and that deletion should be reported to leadership like uptime."
whyItMatters: "Retention periods disclosed under laws such as California's privacy rules or the GDPR's storage-limitation principle become statements an organisation must be able to evidence. Data governance teams can run the oldest-record comparison across major stores as a quick baseline, and extend data inventories to cover extracts, analytics copies, caches and vendor systems. Adding deletion confirmation to system retirement and vendor exit checklists closes a gap the author says commonly goes unmeasured."
categories: [privacy, strategy, data-quality]
institutions: []
whoShouldCare: ["CDO", "DPO", "Data stewards", "Records managers"]
importance: 2
format: "How-to"
byline:
  name: "Elijah Fernandez"
  role: "a healthcare IT practitioner at Cerevity, writing for CDO Magazine"
type: "Guidance"
region: "Global"
status:
  stage: "Published"
sources:
  - name: "CDO Magazine"
    title: "5 metrics to measure data retention and deletion"
    url: "https://www.cdomagazine.tech/data-management/5-metrics-to-measure-data-retention-and-deletion"
    primary: true
  - name: "US Federal Trade Commission"
    title: "FTC Order Will Require Blackbaud to Delete Unnecessary Data, Boost Safeguards to Settle Charges Its Lax Security Practices Led to Data Breach"
    url: "https://www.ftc.gov/news-events/news/press-releases/2024/02/ftc-order-will-require-blackbaud-delete-unnecessary-data-boost-safeguards-settle-charges-its-lax"
    primary: true
related: []
card:
  figure: "Oldest-record test"
  caption: "Compare each store's oldest record with what the retention schedule allows"
---

Elijah Fernandez of Cerevity, writing for CDO Magazine, argues that most organisations can produce a retention schedule but few can show evidence that expired data was actually deleted. He cites the FTC's 2024 action against Blackbaud, in which the agency's complaint alleged the company kept data far longer than necessary and the proposed order required a **data retention schedule** explaining why personal data is held and when it will be deleted.

In his view, deletion is only complete when **every known copy confirms it**, verified from outside the deleting system, since copies persist in extracts, sandboxes, vendor replicas, caches and backups. He recommends an "oldest-record test" comparing each store's oldest record with the schedule, a named owner per domain, and monthly reporting.

He also suggests each retention category should name the decision it serves, its owner and the trigger that starts the clock.
