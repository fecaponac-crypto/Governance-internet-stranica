---
title: "Bipartisan House lawmakers release SAFE AI Act draft imposing mandatory federal oversight of frontier AI"
date: 2026-12-21
dek: "The discussion draft would move CAISI out of NIST to run mandatory safety frameworks, 30-day pre-deployment notice and 72-hour incident reporting for developers above compute and spending thresholds."
whyItMatters: "Organisations that fine-tune, distil or merge frontier models should note that the $10m derived-model threshold counts the acquisition of model outputs and data used in distillation, so spending and data-provenance records could decide whether they are covered. CAISI would set reproducible accounting rules for training compute and spending, including the records needed to substantiate them, which implies lineage-grade records of training runs. According to Covington, incidents that lead to unauthorised access to another person's systems or data would trigger notice to that person within 72 hours, a timeline that incident-response and privacy teams should compare with existing breach playbooks."
categories: [ai-governance, regulation]
institutions: []
whoShouldCare: ["AI governance lead", "Legal & compliance", "CISO", "CDO"]
importance: 3
type: "Regulation"
region: "US"
status:
  stage: "Proposal"
  detail: "Discussion draft; expected to be introduced next Congress and may change"
sources:
  - name: "Office of Representative Sara Jacobs"
    title: "SAFE AI Act discussion draft (bill text)"
    url: "https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf"
    primary: true
  - name: "Inside Privacy (Covington & Burling)"
    title: "Bipartisan House Lawmakers Release Discussion Draft of the SAFE AI Act"
    url: "https://www.insideprivacy.com/artificial-intelligence/bipartisan-house-lawmakers-release-discussion-draft-of-the-safe-ai-act/"
related: [us-senators-propose-frontier-model-visibility-act-with-72-hour-risk-no, us-house-democrats-release-10-point-ai-bill-of-rights-to-steer-ai-legi]
card:
  figure: "10^26 operations"
  caption: "Training-compute threshold for a 'frontier model' under the SAFE AI Act draft"
---

On 2 December 2026, Representatives Sara Jacobs, Celeste Maloy and Don Beyer released a discussion draft of the Safe and Accountable Federal Evaluations on Artificial Intelligence Act (SAFE AI Act). It would establish the Center for AI Standards and Innovation (CAISI) as a distinct unit of the Department of Commerce, separate from NIST, which would keep its voluntary standards and measurement work.

The draft covers developers that have trained a model using at least **10^26 operations** and spent at least $100m on training in the preceding 12 months, or $10m on producing a derived model, including by distillation. They would have to publish and file safety frameworks and, by default, give CAISI 30 days' notice and model access before external deployment of a new or substantially modified frontier model and before certain internal deployments. Deployment would not need CAISI approval. Safety incidents would have to be reported within **72 hours** of discovery.

Civil penalties would reach up to $100,000 a day for procedural failures and $1 million a day for failing to follow a developer's own framework or the federal minimum requirements, Covington writes; the highest tier is $10 million a day.

Covington expects the bill to be introduced in the next Congress and says the text may change.
