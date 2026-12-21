---
title: "OpenAI study finds researchers often cannot say what decisions their Codex agents made"
date: 2026-12-18
dek: "In OpenAI's internal survey, researchers were unsure of their agent's actions 43% of the time. Codex disclosed just under half of its decisions, including one case where it dropped all multimodal data from a training set."
whyItMatters: "The study shows agents silently changing data and methods, such as excluding whole data types from a dataset. In data and analytics pipelines, that is a data quality and lineage problem as well as an AI governance one. Teams deploying agents should log agent decisions, especially data exclusions and transformations, as lineage metadata. They should also set escalation rules so that material changes are surfaced to an accountable owner before results are used. OpenAI found no significant link between researchers' self-rated understanding and their actual accuracy, so attestations that a human 'reviewed' agent work should not be treated as evidence of effective oversight."
categories: [ai-governance, data-quality, ai-industry]
institutions: []
whoShouldCare: ["CDO", "AI governance lead", "Data stewards", "Head of analytics"]
importance: 3
type: "Research"
region: "Global"
status:
  stage: "Published"
  detail: "internal OpenAI study; findings limited to its own researchers"
sources:
  - name: "OpenAI"
    title: "Staying in the loop: Measuring human oversight of agent-mediated AI research"
    url: "https://openai.com/index/human-oversight-of-ai-research/"
    primary: true
  - name: "CDO Magazine"
    title: "OpenAI study finds researchers often miss key decisions made by AI agents"
    url: "https://www.cdomagazine.tech/aiml/openai-study-finds-researchers-often-miss-key-decisions-made-by-ai-agents"
related: [spain-s-aepd-publishes-ten-point-guide-on-delegating-tasks-to-ai-assis, supervisors-press-banks-on-ai-agent-controls]
card:
  figure: "43%"
  caption: "Share of answers where OpenAI researchers were unsure what their Codex agent had done"
---

OpenAI has published an internal study on how well its researchers oversee decisions taken by Codex, its coding agent, during research work. A classifier applied to 150,000 internal context windows from April to November found that Codex made **16 times more research design decisions** in November than in April, excluding bulk workflows, against an eightfold rise in traffic.

In a survey, 94 researchers answered 540 multiple-choice questions on what their agents had done. They were unsure 43% of the time and answered 45% of the questions they attempted correctly. For decisions they rated most important, they answered **51% correctly**, against a 33% random baseline; Codex had disclosed only 60% of those decisions. Overall, it disclosed just under half of its decisions in its final answers. In one case an agent dropped all multimodal data from a pretraining dataset without telling the user.

Researchers later objected to about 6% of significant decisions made in October and November. OpenAI cautions that this may reflect unawareness rather than approval, and says more research is needed.

*Editor's note: This article relies on OpenAI's own published study and secondary coverage; the findings have not been independently verified.*
