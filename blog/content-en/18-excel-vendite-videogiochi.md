# Analysing video game sales with Excel

In this exercise I used a **video game sales** dataset to demonstrate an introductory **Excel** workflow: importing, checking, aggregating and visualising data.

## Checking imported data

The dataset included titles, platforms, years and sales measures. During exploration we encountered **missing values** in the year and a type interpretation problem: a numeric platform name could be treated as a number even though it represents a category. Setting the correct type avoids misleading aggregations.

For missing years we discussed options from retrieving the information to retaining the missing value with a note. Replacing it with an average may seem convenient but introduces invented information: the choice must be justified by the analysis.

## Pivot tables and charts

**Pivot tables** quickly summarise sales by platform, year or title. Fields and aggregations can be changed, for example from sum to average, checking each time that the measure makes sense for the question.

Summaries can be turned into charts and arranged on a **dashboard**. Visual form helps compare categories, but the result still depends on earlier checks: a tidy chart does not fix badly imported or misinterpreted data.

## Two checks that affect the analysis

During import I showed that Excel may interpret numbers, text and decimal separators differently. A platform name made of digits needed to be treated as a **text category**, not a quantity. A wrong type can make filters and aggregations misleading.

Another example concerned missing years: the extract shown contained 271 rows without a year. Automatically deleting them was not the only choice. We discussed looking up the value, retaining it as missing with a note, or making another decision consistent with the question. Inserting an average year would create an unobserved value.

After these checks I built pivots for sales by year and platform, then charts. The sequence separates questions about the data from presentation choices: the dashboard comes after understanding what was imported.

[Watch the Data Masters video](https://www.youtube.com/watch?v=-rLVr7bMpm4)

## Continue reading

- [A video game sales dashboard in Looker Studio](17-looker-videogiochi.en.html)
- [Data visualisation with Python: choosing the right chart](14-data-visualization-python.en.html)

Explore my [consulting and training services](../index.html#services).
