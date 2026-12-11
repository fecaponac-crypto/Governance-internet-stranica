---
title: "Databricks makes Unity Catalog support for AWS, Azure and Google Cloud secret managers generally available"
date: 2026-12-10
dek: "Secrets stay in the cloud secret manager while Unity Catalog governs per-secret access across workspaces, logs reads and fetches current values at runtime, according to Databricks."
whyItMatters: "Credentials used by pipelines and agents to reach external systems become catalogued, permissioned objects alongside data assets, which lets access reviews cover them. Teams on Databricks should inventory secrets currently hard-coded or duplicated across workspace secret scopes, decide who owns each secret, and assign READ SECRET at the narrowest level. Security teams can combine Unity Catalog audit logs with cloud provider logs to evidence who accessed which credential."
categories: [security, platforms, metadata]
institutions: []
whoShouldCare: ["CISO", "Data platform owners", "Data stewards"]
importance: 2
type: "Product launch"
region: "Global"
status:
  stage: "Available"
  detail: "On AWS, Azure and Google Cloud; Databricks Runtime 17.3 LTS or above"
sources:
  - name: "Databricks Blog"
    title: "Use secrets from AWS Secrets Manager, Azure Key Vault and Google Cloud Secret Manager on Databricks with unified governance"
    url: "https://www.databricks.com/blog/surface-and-govern-cloud-secrets-unity-catalog"
    primary: true
related: [salesforce-to-require-every-ai-agent-to-register-and-identify-itself-o]
card:
  figure: "READ SECRET"
  caption: "New Unity Catalog privilege to grant access per schema or per individual cloud secret"
---

Databricks has made Unity Catalog support for **AWS Secrets Manager, Azure Key Vault and Google Cloud Secret Manager** generally available, according to a company blog post. Previously, the company says, secrets lived in a single workspace with no per-secret access control, leading teams to hard-code them or copy them into every workspace.

Teams connect a cloud secret manager to a Unity Catalog schema, optionally filtering by Azure scopes, AWS tags or GCP labels. Access is granted through a **READ SECRET privilege** per schema or per secret to users, groups or service principals. Unity Catalog stores only names and metadata; values stay in the cloud vault and are read at runtime, so rotations need no redeployment, Databricks says. Unity Catalog audit logs record who read which secret.

The feature carries no extra Databricks charge and requires serverless compute or Databricks Runtime 17.3 LTS or above.

*Editor's note: This article relies solely on the vendor's own announcement.*
