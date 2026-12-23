---
title: "Five measures that show whether expired data is really being deleted"
date: 2026-12-23
dek: "Writing in CDO Magazine, Elijah Fernandez argues that an unenforced retention schedule is not a control, and sets out five numbers to report to leadership."
whyItMatters: "California's privacy law requires covered businesses to disclose how long they intend to keep each category of personal information, and the GDPR sets a storage-limitation principle. Once a period is published, an organisation needs to be able to show it is followed. Data governance teams can run the oldest-record comparison across major stores as a quick baseline, and extend data inventories to cover extracts, analytics copies, caches and vendor systems. Adding deletion confirmation to system retirement and vendor exit checklists closes a gap the author says commonly goes unmeasured."
categories: [privacy, strategy, data-quality]
institutions: []
whoShouldCare: ["CDO", "DPO", "Data stewards", "Records managers"]
importance: 2
format: "How-to"
byline:
  name: "Elijah Fernandez"
  role: "co-founder and CTO of Cerevity, writing for CDO Magazine"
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
  figure: "5 measures"
  caption: "Coverage, overdue records, deletion lag, verified deletions, holds and exceptions"
---

Most organisations can produce a retention schedule, but far fewer can show that expired data was deleted on time, writes Elijah Fernandez of Cerevity in CDO Magazine. He points to the FTC's 2024 settlement with Blackbaud: the agency alleged the company kept data far longer than necessary, and its order required a **data retention schedule** explaining why personal data is kept and when it will be deleted.

He proposes five measures for leadership:

- **Coverage:** the share of data stores, including copies, vendor systems and backups, with a retention rule and a named owner.
- **Overdue records:** how many records are past their retention date, by system and by how late they are.
- **Deletion lag:** the time from a record becoming eligible to confirmed deletion in every known copy, reported as median and worst case.
- **Verified deletions:** the share confirmed by an independent check, such as re-querying deleted identifiers downstream.
- **Holds and exceptions:** the number and age of legal holds and business exceptions, each with an owner and an end date.

To start, he suggests an **oldest-record test**: compare the oldest record in each major store with what the schedule allows. He also warns against periods that are too short. Cerevity replaced a 30-day deletion rule with a 90-day floor because its own review needed that long.
