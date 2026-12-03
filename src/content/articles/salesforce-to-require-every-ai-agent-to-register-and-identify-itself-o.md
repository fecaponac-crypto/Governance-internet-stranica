---
title: "Salesforce to require every AI agent to register and identify itself on each request to its platform"
date: 2026-12-03
dek: "Personal agents will inherit a user's permissions; enterprise agents get their own identities and are metered via Flex Credits. Existing personal agents must be registered by 8 March 2027."
whyItMatters: "Organisations running Claude, Copilot, ChatGPT or home-built agents against Salesforce will need an inventory of those agents, each linked to an accountable owner and the permissions it inherits or is granted. Because personal agents inherit user permissions, over-broad user profiles become agent exposure, so access reviews should cover agent scopes too. The per-agent activity record lets teams distinguish human from agent changes, which matters for data lineage, audit trails and investigating data quality incidents."
categories: [security, ai-governance, platforms]
institutions: []
whoShouldCare: ["CDO", "CISO", "AI governance lead", "Data stewards"]
importance: 4
type: "Product launch"
region: "Global"
status:
  stage: "Announced"
  detail: "Personal agent registration scheduled for GA on 8 December; enterprise agents targeted for February"
whatToCheck:
  - "Identify all personal and integration-based agents currently accessing your Salesforce org so they can be registered before 8 March 2027."
  - "Review the permissions of users whose identities personal agents will inherit, and define individual access scopes for each registered agent."
  - "Confirm that no agent is configured as an ordinary integration, which Salesforce says its terms do not permit."
deadlines:
  - date: 2026-12-08
    what: "Salesforce personal agents and agent registration scheduled to become generally available"
  - date: 2027-03-08
    what: "Deadline to register existing personal agents already in use with Salesforce"
sources:
  - name: "Salesforce"
    title: "Agents pricing and packaging update"
    url: "https://www.salesforce.com/news/stories/agents-pricing-packaging-update/?bc=DB"
    primary: true
  - name: "CDO Magazine"
    title: "Salesforce will require AI agents to register and identify themselves"
    url: "https://www.cdomagazine.tech/aiml/salesforce-will-require-ai-agents-to-register-and-identify-themselves"
related: [oracle-announces-ai-registry-and-ai-generated-business-ontologies-to-g, norway-s-datatilsynet-warns-ai-agents-left-running-after-staff-move-on]
card:
  figure: "8 March 2027"
  caption: "Deadline to register existing personal AI agents accessing Salesforce"
---

Salesforce has announced that any software acting as an agent on its platform must register and identify itself as an agent **on every request**, whether it connects through the Salesforce MCP Server, a customer-built MCP server or the APIs directly. According to Salesforce, presenting an agent as an ordinary integration to avoid registration is not permitted under its terms.

Personal agents sign in with an individual's identity and can do only what that person can do. Enterprise agents, acting for the organisation, will carry their own identities. Their actions are priced at $0.01 for a standard create, read, update or delete on one object (2 Flex Credits) and $0.10 for anything more complex (20 Flex Credits), but Salesforce says it does not meter agent usage today and will give at least 30 days' written notice before it starts. Every registered agent gets its own identity, scoped access and a record of its actions; Salesforce says agent registration replaces the External Client App setup.

Personal agents and registration were scheduled for general availability on 8 December, with **existing personal agents to be registered by 8 March 2027**. Enterprise and partner agents are targeted for February.

*Editor's note: This article relies on Salesforce's own announcement and trade press coverage of it.*
