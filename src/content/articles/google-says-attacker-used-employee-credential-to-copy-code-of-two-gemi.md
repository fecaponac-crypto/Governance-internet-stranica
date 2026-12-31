---
title: "Google says attacker used employee credential to copy code of two Gemini 4 models from a test environment"
date: 2026-12-31
dek: "The intrusion on 24 and 25 December hit a standalone cloud testing environment; Google says customer, user and training data were not accessed and it is working with law enforcement."
whyItMatters: "Model code and weights are high-value assets that often sit in test or development environments with weaker controls than production. Security and AI governance teams should check whether their AI asset inventories cover models, weights and code held in testing environments, and whether access to them depends on single employee credentials without strong authentication and monitoring. Incident response plans should also define how to determine and record precisely what was exfiltrated, a point Google has not yet clarified publicly."
categories: [security, ai-industry, ai-governance]
institutions: []
whoShouldCare: ["CISO", "AI governance lead", "Data platform owners"]
importance: 3
type: "Announcement"
region: "Global"
status:
  stage: "Published"
  detail: "Google is working with law enforcement; attacker not yet identified"
sources:
  - name: "Google"
    title: "Unauthorized exfiltration from a testing environment"
    url: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
    primary: true
  - name: "Data Privacy + Cybersecurity Insider (Robinson+Cole)"
    title: "Privacy Tip #522 – Google Gemini Carbon Code Stolen by Hackers"
    url: "https://www.dataprivacyandsecurityinsider.com/2026/12/privacy-tip-522-google-gemini-carbon-code-stolen-by-hackers/"
related: [sap-confirms-cyber-incident-after-reports-hackers-accessed-its-github]
card:
  figure: "2 Gemini models"
  caption: "Code from Gemini 4 Hydrogen and Carbon copied from a Google test environment"
---

Google has disclosed that an attacker breached a standalone cloud testing environment hosting Gemini models on 24 and 25 December 2026. According to the company, the attacker exploited **a vulnerability involving an employee credential** to obtain copies of code from versions of two widely available models, **Gemini 4 Hydrogen and Gemini 4 Carbon**.

Google says it blocked the attacker's access and has seen no signs of model tampering, insider involvement or access to customer, user or training data, nor of access to other models, including unreleased ones. It is working with law enforcement to identify the attacker. Google also reports repeated attempts to access, distil or exfiltrate model code from it and other AI firms.

Robinson+Cole, which reported the disclosure on 29 December, notes Google did not describe the flaw or exactly what was taken, and says it is unclear whether code or weights were stolen.
