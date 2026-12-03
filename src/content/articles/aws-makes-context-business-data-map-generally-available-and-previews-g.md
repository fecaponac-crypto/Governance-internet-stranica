---
title: "AWS makes Context business-data map generally available and previews Greenlight rules engine for AI agents"
date: 2026-12-03
dek: "Announced at re:Invent, the tools link data to business terms, rules and policies and check agent actions against defined boundaries; CDO Magazine also reports new agent identities in AWS IAM."
whyItMatters: "Context-graph tools of this kind depend on the business glossary, documented rules and policy metadata that data governance teams maintain; gaps or conflicting definitions there will flow straight into agent behaviour. Teams evaluating Greenlight should establish who owns the natural-language rules it turns into enforced boundaries, and how they are reviewed and versioned. Separate agent identities in IAM would allow access reviews and audit logs to distinguish agent actions from human ones, which privacy and security teams may need to map into existing access-governance and record-keeping processes."
categories: [metadata, ai-governance, security]
institutions: []
whoShouldCare: ["CDO", "Data stewards", "AI governance lead", "CISO"]
importance: 3
type: "Product launch"
region: "Global"
status:
  stage: "Available"
  detail: "AWS Context generally available; AWS Greenlight in preview"
sources:
  - name: "Amazon (About Amazon)"
    title: "Welcome to the AWS re:Invent News Briefing"
    url: "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates"
    primary: true
  - name: "CDO Magazine"
    title: "AWS adds data context, automated reasoning and agent identities for enterprise AI"
    url: "https://www.cdomagazine.tech/aiml/aws-adds-data-context-automated-reasoning-and-agent-identities-for-enterprise-ai"
related: [oracle-announces-ai-registry-and-ai-generated-business-ontologies-to-g, sap-makes-reltio-master-data-management-generally-available-in-busines]
card:
  figure: "AWS Context"
  caption: "Business-context graph for AI agents now generally available, AWS says"
---

Amazon Web Services used its re:Invent conference in Las Vegas to announce data and control features for enterprise AI agents. **AWS Context is now generally available**. According to AWS, it builds a "living map" of how a company's data relates, connecting to data and documents in place and mapping the business terms, rules and policies agents need. AWS says creating and storing context graphs will be free across services including Aurora, RDS, DynamoDB, Athena, Redshift and S3 Tables.

**AWS Greenlight is in preview.** Organisations describe the rules agents must follow in natural language, and AWS says the service uses automated reasoning to convert them into deterministic rules that are applied every time. CDO Magazine reports it can draft rules from business data, procedures, security standards and runbooks.

CDO Magazine also reports new agent and workload identities in AWS IAM, enabling agent-specific permissions and an auditable record of agent activity.

*Editor's note: This article relies on AWS's own announcement and on secondary news coverage; capability claims have not been independently verified.*
