---
title: "Datalere sets out how to build a governed metadata architecture that AI agents can query"
date: 2026-12-02
dek: "In a two-part series, the Denver consultancy argues every piece of metadata an agent reads needs one source of record, a named owner and a rule for resolving conflicting definitions."
whyItMatters: "The guide treats metadata that agents read at run time as active: an error in it flows straight into answers with no human check. Governance teams should confirm that every definition a planned agent uses has a named source of record, an accountable owner and a recorded rule for which definition applies in which domain. The guide also suggests recording each agent's own metadata, including its owner, design decisions and controls, and routing agent-drafted descriptions and PII tags to stewards for review."
categories: [metadata, ai-governance, data-quality]
institutions: []
whoShouldCare: ["Data stewards", "CDO", "AI governance lead", "Data architects"]
importance: 2
format: "How-to"
byline:
  name: "Datalere"
  role: "a data consultancy, in a series written by Abdul Fahad Noori"
type: "Guidance"
region: "Global"
status:
  stage: "Published"
sources:
  - name: "Datalere"
    title: "Metadata Governance for AI Agents, Part 2: Capturing Metadata and Connecting Agents"
    url: "https://datalere.com/articles/metadata-governance-for-ai-agents-part-2-capturing-metadata-and-connecting-agents?feed=true"
    primary: true
  - name: "Datalere"
    title: "Metadata Governance for AI Agents, Part 1: Designing the Architecture"
    url: "https://datalere.com/articles/metadata-governance-for-ai-agents-part-1-designing-the-architecture"
    primary: true
related: [oracle-announces-ai-registry-and-ai-generated-business-ontologies-to-g, norway-s-datatilsynet-warns-ai-agents-left-running-after-staff-move-on]
card:
  figure: "3 streams"
  caption: "Ingested, contributed and derived metadata feeding one platform that agents query"
---

Datalere, a Denver data consultancy, has published a two-part guide by Abdul Fahad Noori on metadata governance for AI agents. It draws on a September Denver Data Dialogues talk by Sean Hewitt and was co-hosted with catalog vendor OvalEdge.

The framework organises metadata into **three streams**: metadata ingested from source systems, metadata contributed by stewards and experts, and metadata derived by the platform, such as lineage. These streams are arranged in five layers. Datalere says custodians and developers should own ingested metadata, while owners and stewards own curated content. Where definitions conflict, it suggests scoping each one to a domain and recording its acceptable use.

The guide also sets out how agents can reach metadata: through MCP tools, free-text-to-SQL or catalog APIs. Panellist Shannon Prince suggested running the first effort as a pilot of **90 days or less**.

*Editor's note: Both sources are the consultancy's own articles, which also promote its services and those of its event co-host OvalEdge.*
