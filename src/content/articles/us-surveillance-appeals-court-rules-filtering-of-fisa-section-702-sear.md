---
title: "US surveillance appeals court rules filtering of FISA Section 702 search results counts as a 'query'"
date: 2026-12-23
dek: "The court rejected an exemption for post-query filtering but sided with the government on most FBI administrative searches. ODNI released the redacted rulings on 21 December, after the statutory deadline."
whyItMatters: "The ruling turns on technical detail that data teams will recognise: indexes, temporary result sets, pointers to raw data and filters applied after a search. The court treated a filter that isolates records within retrieved results as a regulated query requiring audit records, not a neutral display step. Privacy and security teams designing access logging for sensitive data stores can draw on this reasoning when deciding whether filtering and index lookups should be logged and justified alongside primary searches."
categories: [privacy, security, metadata]
institutions: []
whoShouldCare: ["DPO", "CISO", "Legal & compliance", "Data stewards"]
importance: 3
type: "Enforcement"
region: "US"
status:
  stage: "Court ruling"
  detail: "Released in heavily redacted form by ODNI on 21 December 2026"
sources:
  - name: "Office of the Director of National Intelligence"
    title: "In re DNI/AG 702(h) Certifications 2026-A, 2026-B, 2026-C, and 2026-D, FISC-R opinion (redacted)"
    url: "https://www.intel.gov/assets/documents/702-documents/declassified/2026/20261216_FISC-R_Opinion_Public_Redacted_U.pdf"
    primary: true
  - name: "EPIC"
    title: "ODNI Releases FISA Section 702 Opinions and Procedures, Months After the Statutory Deadline"
    url: "https://epic.org/odni-releases-fisa-section-702-opinions-and-procedures-months-after-the-statutory-deadline/"
related: []
card:
  figure: "Section 702"
  caption: "Appeals court says filtering Section 702 search results is a regulated query"
---

The Foreign Intelligence Surveillance Court of Review ruled on **16 December 2026** that "post-query filtering actions", tools that narrow results already returned by a search of Section 702 data, are queries under the statute. Its decision affirmed part of a March 2026 Foreign Intelligence Surveillance Court order.

The court **reversed the lower court on FBI administrative searches**. These run terms such as case file numbers against FBI-generated indexes and generally bar US-person terms. It held that a query must be designed to retrieve information about US persons, so most such searches likely fall outside the definition.

ODNI published both rulings and related procedures, heavily redacted, on 21 December. According to EPIC, the release came months after a 13 September deadline, while its FOIA lawsuit continues.
