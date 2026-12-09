---
title: "UK AI Security Institute finds open-weight Kimi K3.1 Pro matches Claude Mythos 5 on simulated network attacks"
date: 2026-12-09
dek: "AISI says the frontier cyber capability of June 2026 is now openly downloadable, with Kimi refusing none of its tasks. Neither model breached the institute's hardest range."
whyItMatters: "AISI's results indicate that autonomous attacks on small networks with only baseline controls are now possible with a freely available model at low cost. Security teams should therefore treat basic hardening as a minimum rather than a sufficient defence: patching, reduced privileges, limited exposed services and signed traffic. AI governance leads approving open-weight models for internal use should note AISI's point that safeguards can be removed and released models cannot be recalled. This affects how such models are risk-assessed, access-controlled and monitored."
categories: [security, ai-governance, ai-industry]
institutions: []
whoShouldCare: ["CISO", "AI governance lead", "Security architects", "Risk managers"]
importance: 3
type: "Research"
region: "UK"
status:
  stage: "Published"
  detail: "Results limited to simulated ranges without active defenders"
sources:
  - name: "AI Security Institute"
    title: "Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges"
    url: "https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "Chinese open-weight AI model matches Anthropic's Mythos at hacking, UK tests find"
    url: "https://therecord.media/china-anthropic-mythos-kimi"
related: [uk-ncsc-reports-marked-rise-in-ai-assisted-attacks-using-repurposed-re]
card:
  figure: "3 of 10"
  caption: "Full attacks completed by open-weight Kimi K3.1 Pro on AISI's Doing Life range"
---

The UK's AI Security Institute (AISI) has published test results showing that Moonshot AI's Kimi K3.1 Pro performed comparably to Anthropic's Claude Mythos 5 on three new simulated corporate networks, or "cyber ranges". Kimi K3.1 Pro is an open-weight model that anyone can download, run and modify. The ranges are hardened with baseline controls such as real-time antivirus.

On the Doing Life range, Kimi completed the full attack in **3 of 10 attempts**, against 2 of 10 for Mythos 5. On the harder Doing Life Advanced range, Kimi succeeded once. Neither model completed Zero Energy, the hardest range. AISI said Kimi refused none of its tasks without any jailbreaking, and that successful runs cost **around $42 on average** via API.

AISI notes that the ranges lack active defenders, cloud services and penalties for triggering alerts. It estimates that open-weight models trail the closed frontier by 4–7 months. It also cites the NCSC's view that today's closed frontier is likely to become openly available in 2027.
