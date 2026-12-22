---
title: "Hunt.io says AI agents ran much of a hacking campaign against 130+ US and European defence suppliers"
date: 2026-12-21
dek: "The firm found four exposed attacker servers holding two agent frameworks on DeepSeek and Grok backends, plus probes of AI platforms at three US national laboratories. Most activity was targeting, with some confirmed compromise."
whyItMatters: "The operator specifically swept for self-hosted AI tooling such as Open WebUI, LiteLLM, Langflow, Ollama and n8n, probing unauthenticated API and debug endpoints, so teams should confirm their inventory of internet-facing AI platforms is complete and that each sits behind authentication. The pipeline also harvested staff email addresses, breach-aggregator credentials and hardcoded secrets from public GitHub repositories, which argues for monitoring credential exposure and scanning repositories for secrets. For AI governance leads, the report shows model refusals being overridden by an operator, a reminder that model-level safeguards are not a substitute for access controls on your own systems."
categories: [security, ai-governance, ai-industry]
institutions: []
whoShouldCare: ["CISO", "AI governance lead", "Data platform owners", "Legal & compliance"]
importance: 3
type: "Research"
region: "US and Europe"
status:
  stage: "Published"
  detail: "Not attributed to a specific actor; findings not independently verified"
sources:
  - name: "Hunt.io"
    title: "AI Agents Targeted 130+ US and European Aerospace & Defense Suppliers"
    url: "https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "AI agents used in hacking campaign targeting US, European defense industries"
    url: "https://therecord.media/ai-agents-in-hacking-campaign-targeting-defense-companies"
related: [uk-ncsc-reports-marked-rise-in-ai-assisted-attacks-using-repurposed-re, white-house-orders-us-federal-agencies-to-inventory-and-risk-assess-in]
card:
  figure: "130+"
  caption: "US and European defence and aerospace suppliers listed as targets, per Hunt.io"
---

Cybersecurity firm Hunt.io has published research on a suspected campaign in which AI agents ran much of the attack loop against aerospace, defence and national research organisations in the US and Europe. Between mid-October and late November 2026 it found four exposed servers holding nearly 30,000 files, including a list of **130 defence and aerospace suppliers** and two custom frameworks, Hermes and ARTEX, running on DeepSeek and Grok model backends.

According to Hunt.io, a human set targets and scope and at least once overrode a model that refused a target. Most material shows targeting, but the firm reports some confirmed compromise, including **admin access on 138 JFrog Artifactory servers**. The operator also probed AI platforms at three US national laboratories, where two exposed Open WebUI instances were found.

Hunt.io says it shared the report with CISA and national CERTs before publication. It has not attributed the operation; one asset-intelligence spreadsheet among the files was written in Simplified Chinese.

*Editor's note: This article relies on a cybersecurity firm's own research report and news coverage of it; the findings have not been independently verified.*
