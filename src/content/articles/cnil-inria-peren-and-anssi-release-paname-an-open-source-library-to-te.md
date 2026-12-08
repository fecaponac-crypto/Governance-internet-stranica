---
title: "CNIL, Inria, PEReN and ANSSI release PANAME, an open-source library to test AI models for personal data leakage"
date: 2026-12-08
dek: "The first version standardises five audit steps, from connecting to a model to generating a report, and was trialled with about thirty volunteer companies before release. The partners stress a clean result does not rule out leaks."
whyItMatters: "CNIL links the tool to EDPB Opinion 08/2024, under which a model trained on personal data cannot be presumed anonymous and developers wanting to fall outside the GDPR need a documented analysis, in most cases including extraction tests. Teams that treat trained models as anonymous should check whether that claim is backed by such tests and recorded evidence. PANAME offers a standardised, regulator-endorsed way to run these tests in development pipelines, but its results should be documented as one input to a risk assessment, not as proof of anonymity."
categories: [ai-governance, privacy, security]
institutions: [cnil]
whoShouldCare: ["AI governance lead", "DPO", "Data scientists and ML engineers", "CISO"]
importance: 3
type: "Announcement"
region: "France"
status:
  stage: "Available"
  detail: "first version released as open source; workshop planned for early 2027"
sources:
  - name: "CNIL"
    title: "La CNIL, Inria, le PEReN et l’ANSSI publient PANAME, la librairie en source ouverte pour évaluer la confidentialité des modèles d’IA"
    url: "https://www.cnil.fr/fr/paname"
    primary: true
related: []
card:
  figure: "5 audit steps"
  caption: "PANAME standardises privacy audits of AI models from model connection to final report"
---

France's data protection authority CNIL, research institute Inria, digital regulation unit PEReN and cybersecurity agency ANSSI have published the **first version of PANAME** (Privacy AuditiNg of Ai ModEls), an open-source library for auditing whether AI models can leak personal data.

The tool runs extraction techniques such as membership inference, data reconstruction and attribute inference, in black-box or white-box settings. Its modular design covers five audit steps: model connection, dataset set-up, attack execution, risk metrics and report generation. Wrappers are provided for OpenAI-style APIs, GGUF and TorchClassifier models. Before release it was tested with **around thirty volunteer companies**.

The partners caution that a negative audit result cannot definitively exclude leakage. They will soon launch a scientific challenge and plan a hands-on workshop in early 2027.
