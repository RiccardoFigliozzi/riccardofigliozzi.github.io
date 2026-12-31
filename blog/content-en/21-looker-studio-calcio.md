# Data analysis and business intelligence with Looker Studio

A useful dashboard begins long before choosing colours. In the live session I introduced **Looker Studio** through the relationship between **data analysis** and **business intelligence**, using football data as an example.

## From raw data to decisions

Data analysis includes collection, cleaning, exploration and interpretation. Business intelligence also uses those results to make information accessible to decision-makers. In practice the activities overlap: a report can raise new questions and require further data checks.

## Checking data types

In the dataset, some market value fields needed to be interpreted as numbers. The season required care when converting to a temporal format. I also showed **null values**: before making a table attractive, understand what they represent and how they affect analysis.

## Creating useful visualisations

The example imagined a team considering players and contract expiry dates. In that context a table, **conditional formatting** or a filter can highlight relevant information.

Looker Studio organises these elements into a report, but selecting metrics remains the analyst’s responsibility. A clear visualisation makes data easier to discuss; it does not replace checking data quality.

## From source to report fields

In the demonstration I uploaded a player dataset and inspected the source in Looker Studio. The preview already exposed issues: some market values were read as text, some dates needed conversion and not all contracts had an expiry. Before selecting charts, understand what each field represents and how the tool interprets it.

I selected information relevant to the hypothetical question, including name, position, country, contract and market value. The starting question was a team evaluating players and contract expiries. A detailed table identifies cases to investigate; a bar chart can compare values if the numeric field is configured correctly.

## Highlight information without hiding limits

I converted a table into other views, including a heatmap table, and demonstrated conditional formatting. A rule can draw attention to expiries in a period, but must match the field’s actual format. If a date is missing or unexpectedly imported, colour can imply certainty the data does not provide.

Underlying visualisation data can be inspected: in the example this exposed null values in important fields. Return to the source, correct or document the issues, and only then refine presentation. A well-designed dashboard makes questions visible; it does not turn incomplete data into reliable data.

## Use fields for a market question

In the football-team example, the table combined position, country, contract and market value. A table shows several characteristics of one player; a bar chart can sort and compare a measure such as market value. That comparison requires the value to be interpreted as a number, not text.

Contract expiry adds a time dimension: which players merit further investigation in a period? I showed a conditional-formatting rule to highlight a value. Test the rule against actual data, especially contracts without dates or dates imported in an unexpected format.

Inspecting underlying table data also exposed null market values. A dashboard should not confuse those with zero: missing information can change rankings and aggregations.

[Watch the Data Masters video](https://www.youtube.com/watch?v=5xUtsVtzA1Y)

## Continue reading

- [Create a sports dashboard with Tableau](20-dashboard-tableau.en.html)
- [A video game sales dashboard in Looker Studio](17-looker-videogiochi.en.html)

Explore my [consulting and training services](../index.html#services).
