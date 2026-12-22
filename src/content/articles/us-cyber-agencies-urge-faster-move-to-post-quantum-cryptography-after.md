---
title: "US cyber agencies urge faster move to post-quantum cryptography after frontier AI maths advances"
date: 2026-12-02
dek: "ONCD, NSA and CISA say AI-disclosed weaknesses pose no immediate, widespread threat to current cryptography, while the NSA and New York's financial regulator set out inventory-led steps to migrate."
whyItMatters: "Regulators are tying post-quantum readiness to controls organisations already run: NYDFS points to the asset inventory (500.13) and risk assessment (500.9) duties, including third-party exposure. Security and data governance teams should check whether asset and data inventories record which algorithms protect which datasets, and how long that data must stay confidential. That metadata is what lets teams prioritise long-lived sensitive data for migration and document compensating controls where systems cannot be upgraded."
categories: [security, regulation, ai-industry]
institutions: []
whoShouldCare: ["CISO", "Data stewards", "Legal & compliance", "CDO"]
importance: 4
type: "Guidance"
region: "US"
status:
  stage: "Published"
  detail: "No universal private-sector migration deadline has been set"
whatToCheck:
  - "Check whether your asset inventory identifies the specific cryptographic algorithms used by each system, not just the systems themselves."
  - "Flag datasets needing long-term confidentiality that sit on internet-facing or widely depended-on systems, and prioritise them for migration."
  - "For NYDFS-regulated entities, confirm the next Part 500 risk assessment covers cryptographic vulnerabilities, including those of third-party service providers."
sources:
  - name: "CISA"
    title: "Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
    url: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities"
    primary: true
  - name: "Inside Privacy (Covington & Burling)"
    title: "U.S. Government Cybersecurity Agencies Urge Accelerated Transition to Post-Quantum Cryptography Amid Advances in Artificial Intelligence"
    url: "https://www.insideprivacy.com/cybersecurity-2/u-s-government-cybersecurity-agencies-urge-accelerated-transition-to-post-quantum-cryptography-amid-advances-in-artificial-intelligence/"
related: [new-york-dfs-links-post-quantum-cryptography-readiness-to-part-500-ass, sweden-s-imy-urges-organisations-with-sensitive-personal-data-to-move]
card:
  figure: "PQC"
  caption: "US agencies urge faster post-quantum migration after frontier AI cryptography findings"
---

On 2 December the White House Office of the National Cyber Director, the NSA and CISA issued a joint statement saying frontier AI models built by US companies can now solve previously unsolved mathematical problems, with "real implications" for cryptographic systems. AI companies have disclosed discoveries affecting some cryptography in use. The agencies assess this is **not an "immediate and widespread threat"**, but call for an expeditious upgrade. The statement builds on Executive Order 14412 of June 2026.

According to Covington's Inside Privacy, the NSA issued an advisory on 2 December. It recommends inventorying cryptography, moving to TLS 1.3, reissuing certificates that rely on deprecated algorithms, applying vendor updates, and using segmentation or other compensating controls for systems that cannot be upgraded. On 3 December, NYDFS encouraged regulated entities to use their **Part 500 asset inventories** to find vulnerable algorithms and to weigh these advances in their risk assessments. Nine technology firms, including Amazon, Anthropic, Google, Microsoft and OpenAI, endorsed moving to NIST PQC standards "as soon as possible".
