# Analysing video game sales with Excel

In this exercise I used a **video game sales** dataset to demonstrate an introductory **Excel** workflow: importing, checking, aggregating and visualising data.

## Checking imported data

The dataset included titles, platforms, years and sales measures. During exploration we encountered **missing values** in the year and a type interpretation problem: a numeric platform name could be treated as a number even though it represents a category. Setting the correct type avoids misleading aggregations.

For missing years we discussed options from retrieving the information to retaining the missing value with a note. Replacing it with an average may seem convenient but introduces invented information: the choice must be justified by the analysis.

## Pivot tables and charts

**Pivot tables** quickly summarise sales by platform, year or title. Fields and aggregations can be changed, for example from sum to average, checking each time that the measure makes sense for the question.

Summaries can be turned into charts and arranged on a **dashboard**. Visual form helps compare categories, but the result still depends on earlier checks: a tidy chart does not fix badly imported or misinterpreted data.

## Prepare the file before formulas

The exercise dataset covered video game sales, titles, platforms and years. After importing it into Excel I checked fields with filters and formatting. One issue was a value made of digits: when it identifies a platform, it is a label and should be treated as text even though it resembles a number.

I also showed how the decimal separator affects interpretation. Before sums or averages, check that Excel recognised numeric fields as numbers and retained categories as categories. A correct formula applied to the wrong data type does not repair the import.

## Decide how to handle missing years

Filtering the missing-year value in the shown file produced 271 rows. We distinguished an empty row from a row with a title and sales but no year: deleting the latter loses the other information too. Options included retrieving the year from a reliable source or retaining it as missing and documenting it in notes.

Only after these checks did I create pivot tables aggregating sales by year, platform and title. Settings allow the aggregation to change, but sum versus average must follow the question. Charts and the dashboard come last: they make summaries readable, not decide whether the data is correct.

## Build and read pivot tables

I built a pivot table summing global sales by year. The result can be sorted to find years with higher totals, or the summary function can be changed. Choose sum versus average before interpreting a chart: a sum gives the recorded total, while an average describes the included rows’ mean value.

I then proposed views by platform and title. The same field supports different comparisons depending on the selected dimension. Before commenting on a ranking, check filters, missing years and the sort field: sorting by a rank column is not necessarily the same as recalculating a ranking from sales.

Charts can be assembled in an Excel dashboard; I also mentioned bringing analysis into Power BI for more structured interactive reporting. The tool choice does not remove preliminary checks: missing values and import interpretation follow the data when presentation changes.

[Watch the Data Masters video](https://www.youtube.com/watch?v=-rLVr7bMpm4)

## Continue reading

- [A video game sales dashboard in Looker Studio](17-looker-videogiochi.en.html)
- [Data visualisation with Python: choosing the right chart](14-data-visualization-python.en.html)

Explore my [consulting and training services](../index.html#services).
