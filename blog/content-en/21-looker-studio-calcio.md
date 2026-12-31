# Data analysis and business intelligence with Looker Studio

A useful dashboard begins long before choosing colours. In the live session I introduced **Looker Studio** through the relationship between **data analysis** and **business intelligence**, using football data as an example.

## From raw data to decisions

Data analysis includes collection, cleaning, exploration and interpretation. Business intelligence also uses those results to make information accessible to decision-makers. In practice the activities overlap: a report can raise new questions and require further data checks.

## Checking data types

In the dataset, some market value fields needed to be interpreted as numbers. The season required care when converting to a temporal format. I also showed **null values**: before making a table attractive, understand what they represent and how they affect analysis.

## Creating useful visualisations

The example imagined a team considering players and contract expiry dates. In that context a table, **conditional formatting** or a filter can highlight relevant information.

Looker Studio organises these elements into a report, but selecting metrics remains the analyst’s responsibility. A clear visualisation makes data easier to discuss; it does not replace checking data quality.

## Prepare the source before charting

In the football dataset, some market values were interpreted as text and needed checking as numbers. The season required care when converting it into a time dimension. If a data type does not match its meaning, sorting and measures may not behave as expected.

I built a table with position, country, contract and market value. This preliminary view can suggest questions, such as which players to investigate or which contracts expire in a given period. A bar chart of values can then offer another perspective on the same source.

**Conditional formatting** can highlight rows or cells meeting a condition, such as an expiry date. Before using it for decisions, check nulls, date format and the rule’s definition: colour draws attention but does not certify data quality.

[Watch the Data Masters video](https://www.youtube.com/watch?v=5xUtsVtzA1Y)

## Continue reading

- [Create a sports dashboard with Tableau](20-dashboard-tableau.en.html)
- [A video game sales dashboard in Looker Studio](17-looker-videogiochi.en.html)

Explore my [consulting and training services](../index.html#services).
