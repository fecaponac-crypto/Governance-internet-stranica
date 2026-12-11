---
title: "AI firm says 22 US Air Force Iron Bank container images depend on code from listed Chinese companies"
date: 2026-11-27
dek: "American Intelligence says the dependencies sit below the records Iron Bank keeps, and that dozens of images also carry actively exploited flaws or end-of-life software. The firm says its findings are separate from reported intrusions."
whyItMatters: "The claimed gap is a metadata problem: build records pinned file hashes and project versions but did not capture the transitive dependencies compiled into each image. Teams relying on curated or 'hardened' images should check whether their software inventories and SBOMs record dependencies down to the module level, including publisher, and whether end-of-life and archived components are tracked as lifecycle attributes. Without that lineage, supplier-risk and sanctions screening cannot see code that a vulnerability scan will not flag."
categories: [security, metadata]
institutions: []
whoShouldCare: ["CISO", "Data platform owners", "Legal & compliance", "Procurement and supplier risk"]
importance: 3
type: "Research"
region: "US"
status:
  stage: "Published"
  detail: "vendor findings based on public data read on 1 November 2026; methodology not published"
sources:
  - name: "American Intelligence Corporation"
    title: "Air Force's Platform One Uses Code from Chinese Military Companies"
    url: "https://www.americanintelligence.com/news/iron-bank-supply-chain-findings"
    primary: true
  - name: "Computer Weekly"
    title: "US investigates more hacks of defence infrastructure"
    url: "https://www.computerweekly.com/news/366655893/US-investigates-more-hacks-of-defence-infrastructure"
related: [hackers-breached-us-air-force-s-cloud-one-multi-cloud-platform-via-con, uk-ncsc-reports-marked-rise-in-ai-assisted-attacks-using-repurposed-re]
card:
  figure: "22 images"
  caption: "Iron Bank images said to depend on code from four Section 1260H-listed Chinese firms"
---

American Intelligence, an AI company, has published findings that **22 hardened container images** in Iron Bank, the repository of the US Air Force's Platform One, depend on code published by Alibaba, Tencent, Huawei and Baidu. According to the firm, all four are on the Department of War's Section 1260H list of Chinese military companies.

The company says the code enters through open-source projects' own declared dependencies, beneath Iron Bank's hardening manifests. It reports that **only 54 of 1,616 manifests** list any packages and none names the listed companies. It also claims 16 images use versions with flaws in CISA's Known Exploited Vulnerabilities catalogue and 40 run on, or are, end-of-life software.

The firm says it disclosed the findings to the Air Force weeks earlier and that they are separate from the intrusion Reuters reported. Computer Weekly reports separate, unconfirmed investigations into compromised Cyber Command networks.

*Editor's note: This article relies on a company's own published findings and secondary news coverage; the claims have not been independently verified.*
