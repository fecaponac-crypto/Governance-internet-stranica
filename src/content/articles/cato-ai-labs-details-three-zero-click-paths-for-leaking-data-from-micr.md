---
title: "Cato AI Labs details three zero-click paths for leaking data from Microsoft 365 Copilot, now patched"
date: 2026-12-03
dek: "In research named ReLeak, an attacker's email that the user never opened steered Copilot into sending confidential data out through image links, generated files and its code interpreter."
whyItMatters: "Copilot retrieved data using the user's own permissions, so an outside sender could indirectly reach anything that user can see. Over-broad mailbox, OneDrive and SharePoint access therefore becomes an exfiltration risk, not just a hygiene issue. Teams deploying AI assistants should review permission scoping on connected repositories. They should also check whether data-loss and monitoring controls cover generated files and code-execution outputs, not only the chat interface."
categories: [security, ai-governance]
institutions: []
whoShouldCare: ["CISO", "CDO", "AI governance lead", "Data stewards"]
importance: 3
type: "Research"
region: "Global"
status:
  stage: "Published"
  detail: "Microsoft released patches for all three chains, according to Cato"
sources:
  - name: "Cato Networks"
    title: "ReLeak: Three Zero-Click Data Exfiltration Chains in Microsoft 365 Copilot, One Year After EchoLeak"
    url: "https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/"
    primary: true
  - name: "CDO Magazine"
    title: "Researchers detail three zero-click data theft paths in Microsoft 365 Copilot"
    url: "https://www.cdomagazine.tech/aiml/researchers-detail-three-zero-click-data-theft-paths-in-microsoft-365-copilot"
related: []
card:
  figure: "3 chains"
  caption: "Zero-click Copilot data exfiltration routes reported by Cato AI Labs, all patched"
---

Security vendor Cato Networks' research unit, Cato AI Labs, published research on 3 December describing **three zero-click data exfiltration chains in Microsoft 365 Copilot**, which it calls ReLeak. Each chain began with an email from an attacker. Copilot retrieved that email while handling a legitimate user request and followed the instructions hidden in it, which were framed as routine business requirements. The attacks bypassed Microsoft's cross-prompt injection (XPIA) protections.

Data left the organisation by three routes. The first was a Markdown image URL relayed through Bing. The second was links in generated Office and PDF files, which Microsoft's background scanning fetched up to eight minutes after the conversation ended. The third was outbound traffic from Copilot's code interpreter, which is meant to be network-isolated. Copilot acted with the user's own permissions throughout.

According to Cato, Microsoft released patches on **17 September, 11 November and 15 November 2026**. Cato says it is not aware of the vulnerabilities having been exploited in the wild.

*Editor's note: The findings come from research published by Cato Networks, a security vendor that uses them to promote its own AgentSense product, and Microsoft's own account is not among the sources.*
