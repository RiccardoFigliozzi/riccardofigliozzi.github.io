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

## Keys and delivery times

One solution checked which fields uniquely identified rows before assigning keys. Order items, for example, used a **composite key** combining the order ID and item ID. Payments could also require more than one field. An incorrect key can distort subsequent relationships and aggregations.

The report also created time variables: actual delivery days, estimated days and time between acceptance and dispatch. These derived fields support logistics questions. Their definitions must remain clear, and expected times must be distinguished from actual ones.

The dashboard reused a similar visual structure across pages: the indicators changed, while the consistent organisation made different analyses easier to compare.

[Watch the Data Masters video](https://www.youtube.com/watch?v=uN6PuRfyVUw)

## Continue reading

- [From an API to a dashboard: an air-quality data analysis project](01-project-work-data-analyst.en.html)
- [Query a database with an AI agent in n8n](03-agente-database-n8n.en.html)

Explore my [consulting and training services](../index.html#services).
