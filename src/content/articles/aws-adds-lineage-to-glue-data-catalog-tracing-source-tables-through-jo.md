---
title: "AWS adds lineage to Glue Data Catalog, tracing source tables through jobs to SageMaker AI models"
date: 2026-12-23
dek: "Built on OpenLineage, the feature captures table and column lineage, can collect it from Snowflake and Databricks, and exports it as a SQL-queryable table, though AWS says delivery is best effort."
whyItMatters: "Model-to-dataset lineage directly supports audit questions about which data trained a production model, a recurring requirement in AI governance. Teams evaluating the feature should note AWS's own caveat that events can be lost, so lineage records may need reconciling with access logs before they are cited as evidence. Data stewards should also check coverage gaps: jobs writing via glueContext.write_dynamic_frame send no column lineage, and SageMaker training inputs from S3 are recorded as storage locations that have to be matched to catalogue tables."
categories: [metadata, platforms, ai-governance]
institutions: []
whoShouldCare: ["Data stewards", "CDO", "AI governance lead", "Data engineers"]
importance: 3
type: "Product launch"
region: "Global"
status:
  stage: "Available"
  detail: "available in all AWS Regions where AWS Glue is available, according to AWS"
sources:
  - name: "AWS Big Data Blog"
    title: "Announcing data lineage in AWS Glue Data Catalog: From source tables to trained models, with impact analysis in AWS Context"
    url: "https://aws.amazon.com/blogs/big-data/announcing-data-lineage-in-aws-glue-data-catalog-from-source-tables-to-trained-models-with-impact-analysis-in-aws-context/"
    primary: true
related: [aws-makes-context-business-data-map-generally-available-and-previews-g]
card:
  figure: "OpenLineage"
  caption: "Open standard underpinning AWS's new lineage in the Glue Data Catalog"
---

AWS has announced **AWS Glue Data Catalog Lineage**, which records how data moves from source tables through transformation jobs to Amazon SageMaker AI models. According to AWS, it captures lineage automatically from Glue ETL jobs (6.1 and later), Amazon EMR (emr-spark-8.2.0 and later) and crawlers. It also accepts custom OpenLineage events and collects lineage from Snowflake and Databricks Unity Catalog.

Column-level lineage is recorded where available. Lineage can be viewed in the Glue console and queried in natural language through AWS Context. It can also be exported to Amazon S3 Tables as an Apache Iceberg table for SQL queries in Athena, Redshift or Spark. AWS says lineage is available in all Regions where Glue runs.

AWS cautions that **lineage delivery is best effort**: some job runs may not produce an event, for example when permissions are missing or requests are throttled. It advises against treating lineage as a compliance audit log and suggests pairing it with CloudTrail logs.

*Editor's note: This article is based solely on AWS's own announcement of its product.*
