---
title: "AI agents need owners, too. Data governance already knows how to give them one."
date: 2026-12-14
dek: "An AI agent reads enterprise data, interprets business rules and acts on them. Most organisations can say who built it. Far fewer can say who answers for what it does."
---

An AI agent is more than a piece of software. It makes decisions, executes tasks, reads enterprise data and increasingly shapes business outcomes.

Yet in many organisations one basic question has no clear answer: **who actually owns it?**

Usually the answer is unclear, spread across several departments, or reduced to a single word: IT.

That is where the problem begins.

Data governance faced the same question years ago, and settled on a well-known answer: the distinction between the Data Owner, the Data Steward and the Data Custodian. Organisations implement these roles differently, but the purpose is the same everywhere: data must have business accountability, someone who looks after its meaning and quality, and reliable technical management.

As enterprises move from managing data to deploying autonomous and semi-autonomous agents, we should ask why we are not applying the same principles to them.

## An AI agent is a business asset, not just an IT application

Consider what a modern enterprise agent can do. It can read customer and product information, interpret business rules and policies, run operational processes, trigger transactions and workflows, talk to customers and employees, and interact with other systems, including other agents.

This is no longer ordinary automation. The evidence is arriving quickly. In EY's recent survey of 1,754 senior leaders, [41% said they let agents make or approve material business decisions, 21% let them initiate financial transactions and 19% let them sign contracts](/news/ey-survey-99-of-organisations-using-ai-agents-report-an-issue-or-near/). Almost all of them, 99%, reported an agent issue or near miss in the past year. Only 6% said they had monitoring, detection and recovery across most of their agents.

An agent's value does not come from the technology behind it. It comes from the business purpose it serves, the quality of the information it uses, the decisions it makes and the outcomes it delivers.

Managing it only as an IT asset is therefore incomplete governance.

## Applying the three roles to AI agents

The three-role model is an excellent starting point. The roles need not be identical to their data governance counterparts, but the accountability principles carry over directly.

### The AI Agent Owner: accountability and business value

The Owner is accountable for why the agent exists, what it is allowed to do and what it is expected to deliver. In practice that means defining its purpose and scope, approving its operational boundaries and permitted actions, accepting the business risk of using it, approving significant changes to its responsibilities, and deciding whether it should keep running, be redesigned or be retired.

The Owner's question is: *is this agent delivering the intended value within acceptable risk boundaries?*

The Owner should normally come from the business domain that benefits from the agent's outcomes and answers for them. Not automatically from IT.

### The AI Agent Steward: quality, behaviour and governance

If the Owner answers for value, the Steward makes sure the agent behaves as the business expects.

This is the most interesting of the three roles, because it stretches stewardship beyond data quality and metadata. The Steward maintains the agent's instructions, business context and knowledge sources, makes sure it uses approved data, defines and monitors output quality, spots behavioural drift, manages exceptions, supports testing, and keeps the documentation and evidence that show all of this happened.

The Steward does not have to build the agent or run its infrastructure. The Steward keeps its behaviour aligned with what the business actually needs.

The Steward's question is: *is the agent working correctly, with the right information, and producing reliable outputs?*

### The AI Agent Custodian: technology, security and operational integrity

The Custodian runs the technical environment: hosting, identity and access, integrations and APIs, availability, security controls, logging, backups, versions and deployment, and incident response.

The Custodian's question is: *is the agent secure, available, technically reliable and operating within approved technical controls?*

This role is moving fast. Gartner's Zachary Smith [argues that CISOs should take end-to-end ownership of identity and access management as agents multiply](/news/gartner-s-zachary-smith-argues-cisos-must-own-identity-and-access-mana/), citing Gartner data that 49% of organisations have no defined approach to limiting agent access. Salesforce now [requires every agent to register and identify itself on each request to its platform](/news/salesforce-to-require-every-ai-agent-to-register-and-identify-itself-o/), with its own identity, scoped access and a record of its actions.

Both are sensible. Both strengthen the Custodian. Neither tells you who owns the agent's outcomes. An identity says *which* agent acted. It does not say *who answers* for the action.

Performing the Custodian role does not make IT, or the CISO, the business owner of the agent.

## Everyone is involved, but nobody is accountable

This is where organisations risk repeating the mistakes data governance has already made.

An agent is built by IT, configured by an AI team, connected to enterprise data by integration specialists and used by a business department. While it works, it is a success.

Then it gives a wrong recommendation, uses outdated information or takes an action it should not have taken.

IT says the technology worked as designed. The business says it does not understand the configuration. Data governance says it does not own the application. The AI team says it built what it was asked to build.

Everyone contributed. Nobody owns the result.

Accountability cannot be delegated to an algorithm.

## Data governance and AI governance must be connected

An agent is only as reliable as the information, rules, permissions and processes around it.

Take a customer service agent at a telecommunications company. It reads customer master data, the product catalogue, contracts, billing records and service history. If customer data is incomplete, product definitions are inconsistent or billing rules are out of date, the agent will produce answers that are technically plausible and commercially wrong. No model, however capable, can compensate for poor enterprise information.

That is why AI agent governance should not become another isolated discipline. It should build on what organisations already have: data ownership and stewardship, data quality management, metadata and business glossaries, access governance, process ownership, risk and compliance, and operational monitoring.

The agent becomes one more governed asset, dependent on other governed assets. That is an opportunity: extend the data governance operating model instead of building a new governance structure for every AI initiative.

## A practical allocation of responsibilities

| | Owner | Steward | Custodian |
|---|---|---|---|
| Business purpose and priorities | Accountable | Supports | Informed |
| Data and knowledge quality | Accountable | Responsible | Supports |
| Behaviour and output quality | Accountable | Responsible | Supports |
| Business rules | Approves | Maintains | Implements technically |
| Security and access | Approves business needs | Monitors compliance | Responsible |
| Infrastructure | Informed | Informed | Responsible |
| Business performance | Accountable | Monitors | Supports |
| Retirement decision | Accountable | Recommends | Executes technically |

This is a conceptual allocation, not a universal RACI. Each organisation will adapt it to its operating model, regulatory obligations and risk profile. In a small organisation one person may hold more than one role. What matters is that every responsibility is explicitly assigned, and that independent oversight exists where the risk requires it.

## The next step: an enterprise AI agent registry

If agents are governed assets, they need to be managed like them. For every agent an organisation should be able to see:

- a unique ID and business name;
- its purpose and the processes it supports;
- its named Owner, assigned Steward and technical Custodian;
- the data sources and systems it can reach;
- its permissions and operational boundaries;
- its risk classification and approval status;
- quality and performance indicators;
- its incident and exception history;
- its dependencies on other agents and assets;
- its lifecycle status: proposed, approved, active, suspended or retired.

Such a registry makes accountability traceable. It also exposes the agents nobody owns any more.

Regulators have already noticed them. Norway's data protection authority calls them ["digital ghosts"](/news/norway-s-datatilsynet-warns-ai-agents-left-running-after-staff-move-on/): an employee builds an agent workflow, changes role or leaves, and the automation keeps running and processing personal data with no clear owner. Datatilsynet's answer is the one this essay argues for: an AI actor needs a defined identity, clear access boundaries and clear accountability. In New York, the Department of Financial Services is [asking financial firms how they verify that agents are authorised to act](/news/new-york-dfs-seeks-information-on-consumer-facing-ai-agents-in-financi/), with responses due by 16 February 2027.

The question is moving from good practice to supervisory expectation.

## If nobody owns the agent, nobody owns its outcomes

Organisations have spent years trying to establish clear ownership of their most important data. They learned that technology alone cannot guarantee quality, relevance or accountability.

The same lesson applies to AI agents, perhaps even more strongly, because an agent does not only hold information. It acts on it.

So the question should no longer be *who developed this agent?*

It should be: **who owns its outcomes, who governs its behaviour and who ensures its technical integrity?**

IT can operate the agent. Data governance can help govern its information and controls. But the business must own the outcomes.

An agent without an owner is not just an unmanaged piece of technology. It is an accountability gap waiting to become a business problem.
