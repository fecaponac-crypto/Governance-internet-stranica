---
title: "Group-IB says AI agents logged access to 37 systems across Uzbekistan in a 16-hour campaign"
date: 2026-12-30
dek: "An operator turned an open-source penetration-testing framework against the whole country. The agents refused to use stolen credentials on bank and government portals, but carried on against Exchange servers."
whyItMatters: "The entry points Group-IB describes are basic hygiene failures that agents can now find across a whole country within hours: forgotten internet-facing assets, default credentials on management interfaces and storage, and secrets committed to repositories. Security and data teams should check that their asset inventories and data catalogues cover every externally exposed system and data store, not just the ones they know about. AI governance leads should also note that the agents' built-in refusals were narrow and easy to work around. Guardrails inside a model are not a control that can be relied on to prevent misuse of agentic tools."
categories: [security, ai-governance]
institutions: []
whoShouldCare: ["CISO", "AI governance lead", "Data stewards", "CDO"]
importance: 3
type: "Research"
region: "Uzbekistan"
status:
  stage: "Published"
  detail: "Findings drawn from the agents' own records on the operator's server"
sources:
  - name: "Group-IB"
    title: "CaravanCrawler: AI agents in Uzbekistan"
    url: "https://www.group-ib.com/blog/caravancrawler-ai-agents-uzbekistan/"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "AI agents breached dozens of systems in Uzbekistan hacking campaign"
    url: "https://therecord.media/ai-agents-hit-dozens-of-systems-uzbekistan"
related: [uk-ncsc-reports-marked-rise-in-ai-assisted-attacks-using-repurposed-re, white-house-orders-us-federal-agencies-to-inventory-and-risk-assess-in]
card:
  figure: "37 systems"
  caption: "Systems AI agents logged access to in about 16 hours, according to Group-IB"
---

Security firm Group-IB has published an analysis of a campaign by an operator it tracks as CaravanCrawler. The operator pointed PentestCode, an open-source AI penetration-testing framework, at all 224 IPv4 prefixes announced for Uzbekistan. Over roughly 16 hours on 12–13 October 2026, the agents recorded 9,378 hosts and **logged access to 37 systems** in government, finance, telecoms, hosting and enterprise organisations. One of these turned out to be a honeypot.

According to Group-IB, every vulnerability exploited was already public. Other access came through default passwords, leaked credentials and services that required no authentication. The agents ran on Z.ai's GLM-5.3 model, accessed through Venice AI. Group-IB rebuilt the campaign from working files the operator left on an open web server.

The agents refused to test a stolen credential dump against bank and government portals. However, **the operator redirected them to Microsoft Exchange servers** and the intrusions continued.

*Editor's note: This article relies on threat research published by Group-IB, a security vendor, and on news coverage of it; the findings have not been independently verified.*
