---
title: "Colorado adopts ADMT rules setting presumption of 'material influence' and 45-day consumer response window"
date: 2026-12-15
dek: "The rules implementing SB 26-189 take effect on 14 January 2027. Deployers can rebut the presumption by showing an output was a de-minimis factor, must return the scores used and must offer human review unless they can show it is not commercially reasonable."
whyItMatters: "The rebuttable presumption makes documentation central: deployers can rely on records showing that a decision rested on a preset threshold or on independent review of substantial other information. The 45-day duty to provide the personal data used in an individual decision, including any final score or classification, and to act on correction requests means teams should check they can retrieve this information for each consumer. Outsourcing does not move responsibility, because deployers stay responsible for decisions based on a third party's output. Developers building on others' ADMT need a process to pass upstream documentation on or incorporate it into their own disclosures."
categories: [ai-governance, regulation, metadata]
institutions: []
legislation: [colorado-admt-act]
whoShouldCare: ["AI governance lead", "DPO", "Legal & compliance", "Data stewards"]
importance: 4
type: "Regulation"
region: "US"
status:
  stage: "Adopted"
  detail: "Rules take effect 14 January 2027; the statute applies to decisions from 1 January 2027"
whatToCheck:
  - "Inventory the systems that produce scores, rankings or thresholds used in Colorado employment, credit, housing, insurance, health or education decisions, and record whether each falls within the 'materially influence' presumption."
  - "Confirm that for each individual decision you can retrieve the personal data and the final score or classification used within 45 days, and keep records of each decision for at least three years, as the statute requires of deployers."
  - "Review vendor contracts for third-party ADMT to make sure suppliers provide the documentation and update notices you need, since the deployer remains responsible for decisions based on their output."
deadlines:
  - date: 2026-12-25
    what: "ADMT rules due to be published in the Colorado Register"
  - date: 2027-01-01
    what: "SB 26-189 takes effect and applies to consequential decisions made from this date"
  - date: 2027-01-14
    what: "Colorado Attorney General's ADMT rules take effect"
sources:
  - name: "Colorado General Assembly"
    title: "Senate Bill 26-189: Concerning the use of automated decision-making technology in consequential decisions"
    url: "https://leg.colorado.gov/bill_files/116489/download"
    primary: true
  - name: "Inside Privacy (Covington & Burling)"
    title: "Colorado Adopts ADMT Rules: Key Requirements for Deployers and Developers of ADMT"
    url: "https://www.insideprivacy.com/state-privacy/colorado-adopts-admt-rules-key-requirements-for-deployers-and-developers-of-admt/"
related: [fpf-urges-colorado-to-narrow-admt-de-minimis-test-and-tie-developer-di, advocates-say-colorado-s-revised-admt-draft-rules-let-deployers-shift]
card:
  figure: "14 Jan 2027"
  caption: "Date Colorado's rules implementing its ADMT law (SB 26-189) take effect"
---

On 19 November 2026 the Colorado Department of Law adopted rules implementing SB 26-189, the state's law on automated decision-making technology (ADMT) in consequential decisions. According to Covington & Burling, the Attorney General issued a formal opinion on 9 December, and the rules will be published on 25 December and take effect on **14 January 2027**. The statute applies to decisions made from 1 January 2027.

The rules presume that an ADMT score, ranking or other inference "materially influences" a decision if the deployer reviews it, uses it to screen data or decides without human involvement. Deployers can rebut this by showing the output was a "de-minimis factor". They have 15 days to answer requests for additional information and **45 days** (subject to extension) to give a substantive response, including the personal data used and any final score or ranking. Consumers must be able to request meaningful human review to the extent commercially reasonable, and **deployers bear the burden of showing with specific evidence that it is not**. Reviewers need actual authority to override the decision. Developers building on another developer's ADMT must either pass the upstream documentation on or incorporate it into their own disclosures.
