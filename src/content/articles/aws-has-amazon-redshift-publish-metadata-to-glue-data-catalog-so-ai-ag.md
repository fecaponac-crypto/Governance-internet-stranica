---
title: "AWS has Amazon Redshift publish metadata to Glue Data Catalog so AI agents can find and query data"
date: 2026-12-23
dek: "Once auto-discovery is switched on, Redshift publishes schema metadata to the catalog. AWS Context then combines it with steward-written business definitions to build a context graph that agents query under existing permissions."
whyItMatters: "Auto-discovery exposes the metadata of every cluster and namespace in an account and Region to anyone who can read Glue catalog assets. Teams should review catalog read access before switching it on, and connect AWS Context with a least-privilege database user, because AWS warns that a superuser bypasses row-level security and masking. Existing Redshift comments, constraints and privileges are not published, so stewards must recreate definitions in the catalog. AWS's own demo shows how a single missing glossary entry about a column's unit can produce a plausible but wrong answer."
categories: [metadata, platforms, security]
institutions: []
whoShouldCare: ["Data stewards", "CDO", "CISO", "AI governance lead"]
importance: 3
type: "Product launch"
region: "Global"
status:
  stage: "Available"
  detail: "Region-dependent; ontologies in AWS Context remain in preview"
sources:
  - name: "AWS Big Data Blog"
    title: "Announcing Amazon Redshift Metadata Discovery: help AI agents find and query your data with AWS Context"
    url: "https://aws.amazon.com/blogs/big-data/announcing-amazon-redshift-metadata-discovery-help-ai-agents-find-and-query-your-data-with-aws-context/"
    primary: true
related: [aws-adds-lineage-to-glue-data-catalog-tracing-source-tables-through-jo, sap-makes-reltio-master-data-management-generally-available-in-busines, salesforce-to-require-every-ai-agent-to-register-and-identify-itself-o]
card:
  figure: "201 → 1"
  caption: "AWS demo answer before and after adding a business glossary, per the company"
---

AWS has announced that Amazon Redshift can now publish metadata automatically to the AWS Glue Data Catalog. This covers databases, schemas, tables, views and materialised views across provisioned clusters and Serverless namespaces. An administrator turns on auto-discovery once per account and Region. After that, objects are republished whenever they are created, changed or dropped, without crawlers.

AWS Context uses this metadata, together with glossary terms and descriptions added by data stewards, to build a context graph. Agents query it through MCP tools. AWS says queries run under existing Redshift privileges, so row-level security and masking still apply, and each answer includes the SQL that ran. Ontologies in AWS Context are **still in preview**.

In an AWS test on the BIRD text-to-SQL benchmark, the answer to one question **changed from 201 to the correct 1** after a business glossary was added. AWS attributes the error to a column labelled as a percentage that actually stores fractions, which nothing in the schema explains.

*Editor's note: This article relies solely on the vendor's own announcement on the AWS Big Data Blog.*
