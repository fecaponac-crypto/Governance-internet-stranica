---
title: "Sweden's IMY urges organisations with sensitive personal data to move to quantum-safe encryption by 2030"
date: 2026-12-18
dek: "The data protection authority links the call to GDPR security duties, warns of 'harvest now, decrypt later' attacks and says it can check compliance in supervision."
whyItMatters: "IMY links encryption to the GDPR security obligation, says it can check compliance in supervision and urges organisations to review their encryption continuously rather than treat it as static. Teams need to know where asymmetric cryptography protects personal data, especially long-lived categories such as health and biometric records, and plan migration accordingly. Data classification and retention metadata are useful inputs: data kept for decades is most exposed to harvested-ciphertext attacks."
categories: [security, privacy, regulation]
institutions: [imy]
legislation: [eu-gdpr]
whoShouldCare: ["CISO", "DPO", "Data stewards", "Legal & compliance"]
importance: 4
type: "Guidance"
region: "Sweden"
status:
  stage: "Published"
  detail: "Statement; IMY urges migration during 2030 at the latest"
whatToCheck:
  - "Inventory which systems holding extensive or sensitive personal data rely on asymmetric cryptography and record this in your asset or data catalogue."
  - "Identify long-lived data such as patient records and biometric data that would be exposed if encrypted copies harvested today were decrypted later."
  - "Assess whether legacy systems can be migrated to quantum-safe encryption by 2030 and what compensating security measures are needed meanwhile."
sources:
  - name: "IMY"
    title: "Verksamheter behöver påskynda övergången till kvantsäkra lösningar"
    url: "https://www.imy.se/nyheter/verksamheter-behover-paskynda-overgangen-till-kvantsakra-losningar/"
    primary: true
related: [sweden-s-imy-reports-sharp-rise-in-breach-notifications-from-cyber-att, new-york-dfs-links-post-quantum-cryptography-readiness-to-part-500-ass]
card:
  figure: "2030"
  caption: "IMY's deadline for moving sensitive personal data to quantum-safe encryption"
---

Sweden's data protection authority, IMY, has issued a statement calling on organisations with extensive or sensitive processing of personal data to speed up their move to quantum-safe encryption and to complete it **during 2030 at the latest**.

IMY says advances in quantum computing are bringing closer the point at which asymmetric cryptography can be broken, and that there are indications AI models may already weaken some cryptographic systems by finding flaws faster than expected. It ties the call to the GDPR requirement for appropriate technical and organisational security measures and notes it **can examine compliance in its supervision**.

The authority warns of 'harvest now, decrypt later' attacks, which threaten data with long-term value such as patient records and biometric data. Unit head Christelle Bourquin said many organisations will also need extra measures to compensate for emerging weaknesses. IMY adds that large organisations or those with legacy systems may need several years and should start immediately.
