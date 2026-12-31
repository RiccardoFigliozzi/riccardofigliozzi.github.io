# A video game sales dashboard in Looker Studio

After exploring a **video game sales** dataset with Excel and SQL, I built a dashboard in **Looker Studio** during the live session. The aim was to move from tables to an interactive view for exploring sales, years and genres.

## Choosing indicators and filters

The dashboard showed indicators such as **total sales**, average sales and number of games. A dropdown filter selected years, while visualisations helped compare available data. Before choosing a visual style, define what each indicator measures and which questions it should answer.

The dataset also contained **missing values**. A dashboard should make them identifiable rather than implicitly turn them into certain information: their treatment affects aggregations and filters.

## From static file to updated source

I uploaded a **CSV**, a snapshot of the data. To see updates, the source must be updated; I mentioned Google Sheets as one possible connected source. Check the configuration and when changes become visible in the report.

## Organising the page

Titles, KPIs, charts and controls should create a readable path. A dashboard need not contain everything: it should make the most important questions easy and let readers explore with filters.

## Connect the dataset and select measures

The dashboard concluded a sequence shown across sessions: first exploring video game data in Excel, then using SQL, then building the Looker Studio report. I uploaded a CSV and used fields for year, titles and sales. An uploaded file is a snapshot of data available at that point.

Indicators included total sales, average and game count. Before using a number as a KPI, establish its aggregation and included rows: average sales and a sum answer different questions. The same care is needed when a report excludes rows with missing values.

## Filters and pages: what changes for readers

I added a dropdown control for year. Other controls were available, but a dropdown is a straightforward starting point for a reader. After adding it, verify which charts it affects and what happens to values with no year.

The sales-over-time chart suggested possible interpretations, but I noted that these depend on source coverage: if the dataset represents only certain sales or channels, a decline cannot confidently be assigned to one cause. I then used a second page for other questions, including genre comparisons. Separate views reduce crowding while preserving a readable path.

## Reading the time chart

I created a sales-by-year chart and replaced a technical field name with a clearer title, “total sales by year”. Titles and legends help readers understand a line without knowing the source column name.

The dataset’s trend raised questions about lower values in some years. I mentioned a possible coverage issue, such as physical versus digital channels: this is a hypothesis to check against the source, not a conclusion established by the chart. Missing years and filters can also change the view.

Looker Studio supports multiple pages and themes. I showed deriving colours from an image. Such choices help when they improve readability and hierarchy; first check that measures and controls answer the original question.

[Watch the Data Masters video](https://www.youtube.com/watch?v=7vjkdBbOqHs)

## Continue reading

- [Analysing video game sales with Excel](18-excel-vendite-videogiochi.en.html)
- [Data analysis and business intelligence with Looker Studio](21-looker-studio-calcio.en.html)

Explore my [consulting and training services](../index.html#services).
