---
title: "CISA warns attackers are using agentic offensive frameworks to speed up intrusions against US organisations"
date: 2026-12-03
dek: "The alert names ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI, and says the tools change the speed and scale of attacks rather than the techniques used, urging exposure reduction, better detection and rehearsed response."
whyItMatters: "According to CISA, AOFs use the same techniques and target the same vulnerabilities as before but operate at greater speed and scale, so existing gaps in access controls and internet exposure can be exploited faster. Data and security teams should confirm that service principals and public-facing appliances hold only the access they need, that system owners are named and authorised to take preapproved containment actions, and that logs feeding detection are stored where attackers cannot tamper with them. CISA also says incident playbooks should cover API authorisation abuse and exposure of secrets or credentials."
categories: [security, ai-industry]
institutions: []
whoShouldCare: ["CISO", "Data owners", "AI governance lead", "Incident response teams"]
importance: 4
type: "Guidance"
region: "US"
status:
  stage: "Published"
  detail: "CISA alert issued 30 November 2026"
whatToCheck:
  - "Review whether service principals and public-facing appliances are restricted to only the internal resources they need."
  - "Confirm that system owners are designated and authorised to carry out preapproved, tested containment actions during an incident."
  - "Check that security and operational logs are centralised in a SIEM protected from tampering and that detections cover high-volume automated activity and unusual outbound traffic."
sources:
  - name: "CISA"
    title: "Defending Against Malicious Use of Agentic Offensive Frameworks"
    url: "https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks"
    primary: true
  - name: "Data Privacy + Cybersecurity Insider (Robinson+Cole)"
    title: "Threat Actors Using Agentic Offensive Frameworks for Cyber Attacks"
    url: "https://www.dataprivacyandsecurityinsider.com/2026/12/threat-actors-using-agentic-offensive-frameworks-for-cyber-attacks/"
related: [uk-ncsc-reports-marked-rise-in-ai-assisted-attacks-using-repurposed-re, nist-workshop-report-on-si-incident-management-lists-sp-800-61-update]
card:
  figure: "5 AOFs named"
  caption: "ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI cited in CISA's alert"
---

The US Cybersecurity and Infrastructure Security Agency (CISA) published an alert on 30 November 2026 warning that threat actors are using **agentic offensive frameworks (AOFs)** such as ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI. CISA describes AOFs as LLM-driven frameworks that use 'super intelligence' agents to automate stages of offensive cyber activity.

CISA says it has observed and responded to numerous AOF-related incidents across federal civilian agencies, state, local, tribal and territorial governments and critical infrastructure. According to the agency, AOFs do not change attackers' techniques or targeted vulnerabilities but let them hit **more organisations and more attack paths** faster.

The alert urges organisations to act immediately: limit internet-facing assets, patch promptly, adopt phishing-resistant MFA, enforce least privilege, segment networks, centralise logs in a protected SIEM, watch for bursts of automated activity and anomalous outbound traffic, and rehearse incident playbooks. The Canadian Centre for Cyber Security contributed.
