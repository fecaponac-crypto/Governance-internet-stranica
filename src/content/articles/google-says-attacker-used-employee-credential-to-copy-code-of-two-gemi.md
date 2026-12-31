---
title: "Google says attacker used employee credential to copy code of two Gemini 4 models from a test environment"
date: 2026-12-29
dek: "Alphabet called the incident material in a US securities filing but has not said whether model weights were taken. It says customer, user and training data were not accessed."
whyItMatters: "Model code and weights are high-value assets that often sit in test or development environments with weaker controls than production. Security and AI governance teams should check whether their AI asset inventories cover models, weights and code held in testing environments, and whether a single employee credential can reach them. Incident response plans should also define how to determine and record precisely what was exfiltrated, a point Google has not yet clarified publicly."
categories: [security, ai-industry, ai-governance]
institutions: []
whoShouldCare: ["CISO", "AI governance lead", "Data platform owners"]
importance: 4
type: "Announcement"
region: "Global"
status:
  stage: "Published"
  detail: "Google is working with law enforcement; attacker not yet identified"
whatToCheck:
  - "List where model code, weights and copies of sensitive data sit in test and development environments."
  - "Check whether one employee credential can reach and export them, and whether bulk copying raises an alert."
  - "Make sure your logs could show exactly what was copied, so you can answer that question after an incident."
sources:
  - name: "Google"
    title: "Unauthorized exfiltration from a testing environment"
    url: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "Testing environment for two AI models penetrated by attacker, Google says"
    url: "https://therecord.media/google-gemini-cyberattack-ai"
  - name: "The Decoder"
    title: "Alphabet calls the Gemini code theft \"material\" but won't say whether model weights were stolen too"
    url: "https://the-decoder.com/alphabet-calls-the-gemini-code-theft-material-but-wont-say-whether-model-weights-were-stolen-too/"
  - name: "ABC News (Australia)"
    title: "Google warned top AI model, now raided by hackers, could cause 'harm at severe scale'"
    url: "https://www.abc.net.au/news/2026-12-30/stolen-google-gemini-ai-hydrogen-carbon-codes-warning/107545856"
  - name: "Data Privacy + Cybersecurity Insider (Robinson+Cole)"
    title: "Privacy Tip #522 – Google Gemini Carbon Code Stolen by Hackers"
    url: "https://www.dataprivacyandsecurityinsider.com/2026/12/privacy-tip-522-google-gemini-carbon-code-stolen-by-hackers/"
related: [sap-confirms-cyber-incident-after-reports-hackers-accessed-its-github]
card:
  figure: "2 Gemini models"
  caption: "Code from Gemini 4 Hydrogen and Carbon copied from a Google test environment"
---

Google disclosed on 29 December 2026 that an attacker broke into a standalone cloud testing environment hosting Gemini models on 24 and 25 December. The attacker exploited **a vulnerability involving an employee credential** and copied code from versions of two publicly available models, **Gemini 4 Hydrogen and Gemini 4 Carbon**.

Google says it blocked the attacker's access. It has seen no signs of model tampering, insider involvement or access to customer, user or training data, and no indication that its other models were accessed, including unreleased ones. It is working with law enforcement to identify the attacker.

Alphabet, Google's parent company, also reported the incident to the US Securities and Exchange Commission and **described it as "material"**, according to The Decoder.

The main open question is whether the attacker also took the model weights, the numerical values that would allow a working copy to be built. Google's statement mentions only code, and **the company has not said whether weights were taken**. That matters because Google's own safety report on Carbon warned of severe harm if the model were used without its added safeguards, according to ABC News in Australia. A person familiar with the matter told the Financial Times that recreating either model from the code alone would be difficult, The Decoder reports.

*Editor's note: We rely on press reports for the securities filing, the safety report and the Financial Times' reporting. Google has not described the vulnerability.*
