---
title: "CalPrivacy and eight state attorneys general launch joint sweep on Global Privacy Control opt-outs"
date: 2026-12-11
dek: "Regulators in nine offices across eight states are contacting businesses that appear not to honour browser opt-out preference signals, ahead of a California law requiring browsers to offer them."
whyItMatters: "Opt-out signals are now a coordinated multistate enforcement priority, and California browsers will send them by default as an option from 2027, so signal volumes will rise. Privacy and data teams should confirm that GPC is detected on every site and propagated to consent records, adtech and data-sharing pipelines, not just a cookie banner. Because each ignored visit may count as a separate violation, gaps in signal handling and lineage of opt-out status can multiply exposure quickly."
categories: [privacy, regulation]
institutions: [cppa]
whoShouldCare: ["DPO", "Legal & compliance", "Marketing technology owners", "Data stewards"]
importance: 4
type: "Enforcement"
region: "US"
status:
  stage: "Investigation"
  detail: "Regulators are contacting businesses; no findings or penalties announced"
whatToCheck:
  - "Test each public website with GPC enabled and verify the signal is recognised and recorded as an opt-out of sale and sharing."
  - "Trace how an opt-out received via a browser signal flows to downstream advertising, analytics and data-sharing systems so the preference is applied consistently."
  - "Assess whether opt-out handling meets the laws of all eight participating states, not only California."
deadlines:
  - date: 2027-01-01
    what: "California Opt Me Out Act requires browsers to offer opt-out preference signals"
enforcement:
  case: consortium-privacy-regulators-gpc-sweep
  action: "Investigation"
  authority: "CalPrivacy with attorneys general of California, Connecticut, Delaware, Maryland, Minnesota, New Jersey, New Hampshire and Oregon"
  parties: "Unnamed businesses that do not appear to honour opt-out preference signals"
  framework: "US state"
  jurisdiction: "US (California, Connecticut, Delaware, Maryland, Minnesota, New Jersey, New Hampshire, Oregon)"
  law: "California Consumer Privacy Act and other state privacy laws"
  date: 2026-12-10
sources:
  - name: "California Privacy Protection Agency (CalPrivacy)"
    title: "CalPrivacy, Nationwide Partners Announce Bipartisan Privacy Sweep to Enforce Consumers' Right to Opt-Out of the Sale of Their Personal Information through Opt-out Preference Signals"
    url: "https://privacy.ca.gov/2026/12/calprivacy-nationwide-partners-announce-bipartisan-privacy-sweep-opt-out-preference-signals/"
    primary: true
  - name: "Privacy World (Squire Patton Boggs)"
    title: "Nine privacy regulators collaborate on Global Privacy Control signal enforcement"
    url: "https://www.privacyworld.blog/2026/12/nine-privacy-regulators-collaborate-on-global-privacy-control-signal-enforcement-calprivacy-california-office-of-the-attorney-general-and-seven-other-state-attorneys-general-launch-bipartisan-sweep/"
related: []
card:
  figure: "9 regulators"
  caption: "CalPrivacy and eight state AGs jointly probe failures to honour GPC opt-outs"
---

The California Privacy Protection Agency (CalPrivacy) announced on 10 December a bipartisan investigative sweep into possible failures to honour the **Global Privacy Control (GPC)** and other opt-out preference signals. It is joined by the attorneys general of California, Connecticut, Delaware, Maryland, Minnesota, New Jersey, New Hampshire and Oregon, all members of the Consortium of Privacy Regulators. Participating states are contacting businesses that do not appear to process opt-out requests as the law requires.

The CCPA requires businesses to honour such signals. Volumes are expected to grow: the California Opt Me Out Act requires browsers to offer opt-out signals by **1 January 2027**, and CalPrivacy plans consumer guidance on enabling them in early 2027.

According to Privacy World, CCPA penalties now reach $2,849 per non-intentional and $8,547 per intentional violation, and CalPrivacy treats each website visit where a signal is ignored as a separate violation.
