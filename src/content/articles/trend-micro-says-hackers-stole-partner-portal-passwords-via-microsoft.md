---
title: "Trend Micro says hackers stole partner portal passwords via Microsoft IIS 'NemesIIS' flaw"
date: 2026-12-15
dek: "The security company says one of more than 50,000 potentially exposed assets was breached, leaking partner names, emails, usernames and portal passwords. It has reset the passwords and is notifying authorities."
whyItMatters: "The exposure of a security vendor's partner portal shows that a single unpatched internet-facing IIS server can produce a reportable personal data breach. Teams should confirm that their own IIS estate has been inventoried and patched against CVE-2026-142748. Organisations that are Trend Micro partners should check whether staff reused portal passwords elsewhere and warn them about phishing that impersonates the company. The disclosure also leaves open how the passwords were stored, which is a reminder to review how portal and partner credentials are hashed in your own systems."
categories: [security, privacy]
institutions: []
whoShouldCare: ["CISO", "DPO", "Legal & compliance", "Vendor risk managers"]
importance: 3
type: "Announcement"
region: "Global"
status:
  stage: "Published"
  detail: "Company disclosure; number of affected people not stated"
sources:
  - name: "Trend Micro"
    title: "【重要】お客さま情報の漏洩に関するお知らせ (Notice of customer information leak)"
    url: "https://www.trendmicro.com/ja_jp/about/announce/announces-20261215-01.html"
    primary: true
  - name: "The Record (Recorded Future News)"
    title: "Japanese cybersecurity giant Trend Micro breached through Microsoft vulnerability"
    url: "https://therecord.media/trend-micro-nemesiis-breach"
related: []
card:
  figure: "50,000+"
  caption: "Potentially vulnerable assets Trend Micro says it found; data leaked from one server"
---

Trend Micro has disclosed that attackers exploiting **NemesIIS**, a Microsoft IIS vulnerability made public on 8 December, took data from one of its IIS servers. The data related to its partner portal and comprised names, company names, email addresses, usernames and portal login passwords.

The company says it identified **more than 50,000 potentially affected assets** across the group, deployed defences and contained attack attempts early, yet one server still leaked data. It has reset all affected passwords, says it has seen no unauthorised logins so far and is contacting affected customers individually. It says its products, services and contracts were not affected. Under its legal obligations, it is also reporting the incident to the relevant authorities.

According to The Record, the flaw (CVE-2026-142748) is rated 9.8 out of 10 and permits unauthenticated remote code execution. Trend Micro has not said how many people were affected, when the compromise occurred, whether the server had been patched or how the passwords were stored.

*Editor's note: This article relies on Trend Micro's own breach notice and secondary news coverage; no regulator has commented.*
