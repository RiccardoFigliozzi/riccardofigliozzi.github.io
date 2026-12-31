# A video game sales dashboard in Looker Studio

After exploring a **video game sales** dataset with Excel and SQL, I built a dashboard in **Looker Studio** during the live session. The aim was to move from tables to an interactive view for exploring sales, years and genres.

## Choosing indicators and filters

The dashboard showed indicators such as **total sales**, average sales and number of games. A dropdown filter selected years, while visualisations helped compare available data. Before choosing a visual style, define what each indicator measures and which questions it should answer.

The dataset also contained **missing values**. A dashboard should make them identifiable rather than implicitly turn them into certain information: their treatment affects aggregations and filters.

## From static file to updated source

I uploaded a **CSV**, a snapshot of the data. To see updates, the source must be updated; I mentioned Google Sheets as one possible connected source. Check the configuration and when changes become visible in the report.

## Organising the page

Titles, KPIs, charts and controls should create a readable path. A dashboard need not contain everything: it should make the most important questions easy and let readers explore with filters.

## From a table to multiple views

The data had already been explored in Excel and SQL before the Looker Studio import. After connecting the CSV, I created a sales-by-year chart and added a descriptive title. The question was not merely what trend appeared, but what the dataset covered before interpreting any rise or fall.

I added dropdown controls and organised further information on a second page. Multiple pages can separate an overview from analysis by genre or title without crowding one screen.

I also distinguished a static uploaded CSV from a connected source: an uploaded file needs a source update for new data, while a linked sheet’s behaviour depends on its connection and settings. Before sharing a report, check that filters and indicators reflect the available data.

[Watch the Data Masters video](https://www.youtube.com/watch?v=7vjkdBbOqHs)

## Continue reading

- [Analysing video game sales with Excel](18-excel-vendite-videogiochi.en.html)
- [Data analysis and business intelligence with Looker Studio](21-looker-studio-calcio.en.html)

Explore my [consulting and training services](../index.html#services).
