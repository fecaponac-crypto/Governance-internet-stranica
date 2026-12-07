---
title: "Irish DPC secures commitments from several tech firms not to train AI on private messages accessed by agents"
date: 2026-12-04
dek: "The DPC told companies it leads on under the GDPR that training on private communications is not compliant, and secured commitments on special category data from several of them."
whyItMatters: "The lead GDPR regulator for a number of global technology companies has stated plainly that AI model training based on private communications is not compliant with the GDPR, which sets a clear line for any organisation building or deploying agents connected to email or messaging. Teams should map which data sources their agents can access and whether any of that data flows into model training, including data about non-users who correspond with the account holder. Special category data reached through connected apps needs its own lawful-basis and Article 9 assessment before any training use, and opt-out mechanisms should be documented and working."
categories: [privacy, ai-governance, regulation]
institutions: [irish-dpc]
whoShouldCare: ["DPO", "AI governance lead", "Legal & compliance", "Data stewards"]
importance: 4
type: "Supervision"
region: "EU"
status:
  stage: "Published"
  detail: "Commitments secured; DPC engagement with the companies is continuing"
whatToCheck:
  - "Check whether any AI agent or assistant you build or deploy can access email or messaging data, and confirm that such data is excluded from model training."
  - "Identify connected apps through which agents may reach special category data, such as health data, and verify that none is used for training without full GDPR compliance."
  - "Confirm that users have a clear, working opt-out from AI model training and that your privacy policy explains it."
sources:
  - name: "Data Protection Commission (Ireland)"
    title: "DPC statement on AI agents, other personalised intelligence tools and AI model training"
    url: "https://www.dataprotection.ie/en/news-media/latest-news/dpc-statement-ai-agents-other-personalised-intelligence-tools-and-ai-model-training"
    primary: true
related: [x-suspends-training-ai-on-data-collected-by-its-grok-agent-after-irish, spain-s-aepd-publishes-ten-point-guide-on-delegating-tasks-to-ai-assis]
card:
  figure: "No training"
  caption: "DPC secured commitments that AI will not be trained on private communications"
---

Ireland's Data Protection Commission (DPC) said on 4 December 2026 that it had identified and communicated "critical data protection concerns" to a number of global technology companies, which it did not name and for which it is EU/EEA lead supervisory authority under the GDPR. The concerns cover AI agents, personalised intelligence tools and related model training.

Several of the companies had originally planned to train models on data from email and direct-messaging services obtained through agent interactions. The DPC said it had secured **commitments that AI training on private communications will not now happen**, calling such training a serious intrusion that is **not compliant with the GDPR**. It flagged risks to third parties unaware an agent can read their messages.

Several firms also committed not to use special category data, such as health data, for training. The DPC said its engagement continues, that it will keep assessing these issues with peer EU/EEA authorities, and that it may take further action where necessary.
