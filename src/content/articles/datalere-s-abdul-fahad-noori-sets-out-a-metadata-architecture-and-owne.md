---
title: "Datalere's Abdul Fahad Noori sets out a metadata architecture and ownership model for AI agents"
date: 2026-12-03
dek: "In a two-part guide, the Denver consultancy argues agents need governed metadata on inputs, outputs and themselves, with named owners and a source of record for each kind of metadata."
whyItMatters: "For teams deploying agents, the piece offers a checklist: confirm that every definition an agent uses has a named source of record and a recorded rule for where it applies. It also suggests treating agents as governed assets with documented owners, design decisions and quality and ethical controls. Where quality rules live in several tools, such as dbt and a catalog, governance should decide which is authoritative before agents depend on them."
categories: [metadata, ai-governance, data-quality]
institutions: []
whoShouldCare: ["CDO", "Data stewards", "AI governance lead", "Data architects"]
importance: 2
format: "How-to"
byline:
  name: "Abdul Fahad Noori (Datalere)"
  role: "a writer for Datalere, a Denver-based data consultancy"
type: "Guidance"
region: "Global"
status:
  stage: "Published"
  detail: "Part 1 of a two-part series"
sources:
  - name: "Datalere"
    title: "Metadata Governance for AI Agents, Part 1: Designing the Architecture"
    url: "https://datalere.com/articles/metadata-governance-for-ai-agents-part-1-designing-the-architecture?feed=true"
    primary: true
related: [oracle-announces-ai-registry-and-ai-generated-business-ontologies-to-g, norway-s-datatilsynet-warns-ai-agents-left-running-after-staff-move-on]
card:
  figure: "3 streams"
  caption: "Ingested, contributed and derived metadata in the proposed agent architecture"
---

Writing for Datalere, Abdul Fahad Noori draws on a September talk by Sean Hewitt, a data governance expert at Datalere, to argue that **AI agents act on whatever metadata they are given, even when it is wrong**. He cites a clinic whose fax-filing agent misfiled pages because senders supplied incorrect dates.

The guide names five pieces of metadata agents rely on: meaning, calculation, fitness for purpose, trust and controls. Agents should also carry metadata about themselves, including owner, consumers, standards, design decisions and controls. Hewitt's reference architecture organises metadata into **three streams**: ingested (owned by custodians, developers and agent owners), contributed (owners, stewards, experts and users) and derived (computed by the platform).

The author says each kind of metadata needs one source of record, with conflicting definitions scoped to domains through acceptable-use metadata. A second part covers platforms, automation and how agents read metadata.

*Editor's note: This article relies solely on a consultancy's own guidance piece, which also promotes its assessment services.*
