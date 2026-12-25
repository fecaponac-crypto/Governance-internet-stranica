---
title: "US surveillance appeals court rules filtering of FISA Section 702 search results counts as a 'query'"
date: 2026-12-21
dek: "The court rejected an exemption for post-query filtering but sided with the government on most FBI administrative searches. The redacted rulings were released on 21 December and the case goes back to the lower court."
whyItMatters: "The ruling turns on technical detail that data teams will recognise: indexes, temporary result sets, pointers to raw data and filters applied after a search. The court held that a filter that isolates records within retrieved results can itself be a regulated query, not a neutral display step. Privacy and security teams designing access logging for sensitive data stores can draw on this reasoning when deciding whether filtering and index lookups should be logged and justified alongside primary searches."
categories: [privacy, security, metadata]
institutions: []
whoShouldCare: ["DPO", "CISO", "Legal & compliance", "Data stewards"]
importance: 3
type: "Regulation"
region: "US"
status:
  stage: "Court ruling"
  detail: "Released in heavily redacted form by ODNI on 21 December 2026"
sources:
  - name: "Office of the Director of National Intelligence"
    title: "In re DNI/AG 702(h) Certifications 2026-A, 2026-B, 2026-C, and 2026-D, FISC-R opinion (redacted)"
    url: "https://www.intel.gov/assets/documents/702-documents/declassified/2026/20261216_FISC-R_Opinion_Public_Redacted_U.pdf"
    primary: true
  - name: "Office of the Director of National Intelligence"
    title: "ODNI Releases Declassified December 2026 FISC-R Opinion, March 2026 FISC Section 702 Certification Opinion and Related Procedures"
    url: "https://www.intelligence.gov/ic-on-the-record-database/declassified/odni-releases-declassified-december-2026-foreign-intelligence-surveillance-court-of-review-opinion-foreign-intelligence-surveillance-court-march-2026-fisa-section-702-certification-opinion-and-related-procedures"
    primary: true
  - name: "EPIC"
    title: "ODNI Releases FISA Section 702 Opinions and Procedures, Months After the Statutory Deadline"
    url: "https://epic.org/odni-releases-fisa-section-702-opinions-and-procedures-months-after-the-statutory-deadline/"
related: [epic-sues-odni-to-obtain-fisc-opinion-that-recertified-section-702-sur]
card:
  figure: "Section 702"
  caption: "Appeals court says filtering Section 702 search results is a regulated query"
---

The Foreign Intelligence Surveillance Court of Review ruled on **16 December 2026** that "post-query filtering actions", tools that narrow results already returned by a search of Section 702 data, can be queries under the statute. Procedures that exempt them as a category therefore do not comply. Its decision affirmed part of a March 2026 Foreign Intelligence Surveillance Court order.

The court **reversed the lower court on FBI administrative searches**. These run terms such as case file numbers against FBI-generated indexes and generally bar US-person terms. It held that a query must be designed to retrieve information about US persons, so most such searches likely fall outside the definition.

ODNI published both rulings and related procedures, heavily redacted, on 21 December. It says the case returns to the lower court to consider new procedures and open Fourth Amendment questions. Until then, information about US persons found through the deficient processes **cannot be used in court or other official proceedings**. ODNI says written justifications and audit logs have been required for these searches since March.

According to EPIC, the release came months after a 13 September deadline.
