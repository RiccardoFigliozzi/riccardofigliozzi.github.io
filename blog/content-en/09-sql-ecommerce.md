# Analysing e-commerce with SQL and business intelligence

A sales report becomes more useful when we can trace how its data was organised, checked and aggregated. In the project presented in the live session, the process started with several **e-commerce** datasets, passed through **PostgreSQL** and ended in a **dashboard**.

## Giving data a structure

The first step was to import the data and describe relationships between tables. A **relational schema** shows which fields connect information and how entities relate: useful groundwork before writing queries.

The documentation showed the schema and explained table contents, allowing someone who did not build the database to follow the path from source data to final indicators.

## Check before aggregating

Checks included looking for **duplicates** and analysing **outliers**. Minimum, maximum, mean, median and interquartile ranges can suggest where to look, but an unusual value must be assessed in context: distance from other values alone does not make it an error.

## Communicating results

In the report, key KPIs appeared first and charts provided detail. Dashboard quality also depends on the questions it answers: an indicator is more useful when readers understand what it measures and how it was calculated.

The project shows that SQL, exploratory analysis and visualisation are parts of the same work. Documentation connects the decisions and makes results easier to understand and discuss.

## Model orders before calculating KPIs

The e-commerce datasets were not a single flat table. Documentation included a **relational schema** explaining how orders, order items and other information were linked. Before building an indicator, establish what each table row represents: an order may contain several products, and an incorrect join can repeat amounts or counts.

One solution checked keys before assigning them. For order items it used the combination of order ID and item ID; for payments it considered order and payment sequence. Verify a combination’s uniqueness in the data rather than inferring it from column names.

## Explore quality and logistics

The live session showed checks for missing values, duplicates and possible outliers. One solution used values such as “unknown” for missing information: document that choice, because a replacement value is not knowledge of the original. Minimum, maximum, mean and median provide an initial view; percentiles help investigate the distribution.

Derived variables included actual delivery days, estimates and intervals between acceptance and dispatch. A dashboard should explain which dates are subtracted and distinguish an estimate from an observation. KPIs for orders, customers, sellers and revenue then appeared in a recurring layout across pages, making analysis easier to navigate without losing context.

## From schema to report documentation

The relational diagram was accompanied by descriptions of tables and connecting fields. This matters to a report reader: order count, customer count and total sales do not necessarily share a unit of counting. Queries and relationships explain how records become dashboard measures.

Preliminary checks covered missing values and duplicates. One solution represented missing information as “unknown”: documenting that choice explains a category in the report. Similarly, no duplicates found should be understood in relation to the checks performed, not as a guarantee about every quality issue.

A repeated page structure made comparisons easier through familiar KPI placement. A written insight summary complemented charts by stating observations and questions still open.

[Watch the Data Masters video](https://www.youtube.com/watch?v=uN6PuRfyVUw)

## Continue reading

- [From an API to a dashboard: an air-quality data analysis project](01-project-work-data-analyst.en.html)
- [Query a database with an AI agent in n8n](03-agente-database-n8n.en.html)

Explore my [consulting and training services](../index.html#services).
