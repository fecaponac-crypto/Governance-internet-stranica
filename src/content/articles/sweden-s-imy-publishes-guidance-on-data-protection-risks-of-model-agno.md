---
title: "Sweden's IMY publishes guidance on data protection risks of model-agnostic AI services"
date: 2026-12-10
dek: "A report from IMY's express sandbox identifies three risks when AI services switch between underlying models, and sets out five safeguards including approved-model lists and traceability of model changes."
whyItMatters: "Model-agnostic services mean the AI component behind a process can change without anyone in the organisation deciding it, which undermines documentation, accuracy and fairness assessments. AI governance and data teams should treat the underlying model as a governed asset: record it in the AI or processing inventory, log each switch with its date, and re-test outputs when it changes. Contracts with providers should give visibility over which models and sub-suppliers process personal data."
categories: [ai-governance, privacy, metadata]
institutions: [imy]
whoShouldCare: ["AI governance lead", "DPO", "Data stewards", "Procurement and vendor management"]
importance: 3
type: "Guidance"
region: "Sweden"
status:
  stage: "Published"
  detail: "Report from IMY's express sandbox; non-binding guidance"
sources:
  - name: "IMY"
    title: "Ny rapport: IMY vägleder för säker användning av modellagnostisk AI"
    url: "https://www.imy.se/nyheter/ny-rapport-imy-vagleder-for-saker-anvandning-av-modellagnostisk-ai/"
    primary: true
related: [spain-s-aepd-publishes-ten-point-guide-on-delegating-tasks-to-ai-assis]
card:
  figure: "5 safeguards"
  caption: "IMY's recommended measures for AI services that switch between underlying models"
---

Sweden's data protection authority, IMY, has published a report from its express sandbox on using **model-agnostic AI services**, which can switch between different underlying models. IMY notes that organisations choose them to avoid lock-in to one model and to gain flexibility on cost and performance.

The report names three central risks. Different models may give varying results for similar tasks, which can lead to unfair treatment. Updates or automatic model switches can change reliability without users knowing. Oversight and control over personal data can weaken when several suppliers and models are involved.

IMY recommends **five safeguards**: use only the models a needs analysis shows are required; keep a list of approved models matched to tasks and limit users' freedom to switch; test new models and evaluate them regularly; document which models are used, when they change and how this affects results; and train staff. Project leader David Suh stressed clear routines for model choice and close cooperation with the service provider.
