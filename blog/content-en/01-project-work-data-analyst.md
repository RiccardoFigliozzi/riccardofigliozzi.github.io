# From an API to a dashboard: an air-quality data analysis project

A **data analysis** project does not begin with a chart. It begins with a question, continues through data collection and validation, and only then moves to presenting the results. For an aspiring data analyst, following this process from start to finish is a practical way to test both technical skills and reasoning.

During a live session I presented a project on **air quality**. It combines several tools: **Python and APIs** for data collection, a spreadsheet for preparation, and a **business intelligence** tool for the report. It also shows how much the decisions between each step matter.

## The question and the data

The project brief asked participants to create an air-quality report using Open-Meteo data. Variables included PM10 and PM2.5 particulate matter and other pollutants. Some participants added weather variables, such as temperature and rainfall, to broaden their analysis.

The first step was to query the API with Python and export the results to CSV or Excel. The purpose was to produce data that could be used in the next stages, not code for its own sake. Some solutions also used a Python notebook for initial exploration, descriptive statistics and charts to identify possible outliers.

One analysis compared air quality across five cities on different continents; another focused on Bergamo and specific variables. In both cases, defining the scope was essential to decide which data to collect and how to interpret them.

## Clean the data before telling the story

After extraction, the brief called for preparation in Excel or Google Sheets. This work is less visible than the final dashboard, but it is crucial to its quality.

Checks and transformations discussed in the live session included:

- looking for **duplicates**;
- identifying and evaluating outliers;
- checking data consistency;
- creating new columns for the analysis;
- using pivot tables to explore groups and preliminary measures.

An outlier should not automatically be removed: it is a signal to investigate, and the decision needs an explanation. Cleaning depends on the available data and the question being asked.

## From analysis to dashboard

Once the data had been prepared, participants could build a report with Power BI, Looker Studio or Tableau Public. The brief required at least two pages: a useful constraint for organising content, without confusing the number of charts with the quality of the analysis.

An effective dashboard does more than display numbers. It should help readers navigate: which indicators matter? How do places or periods compare? What is immediately clear, and what needs further investigation?

That is why my review also considered structure, design and data storytelling. Titles, keywords and short comments can guide readers and explain the meaning of charts. Visualisation becomes a way to communicate, not merely a container for results.

## Turning analysis into a business question

One solution added an idea beyond the brief: imagine an advertising campaign for air purifiers and distribute a hypothetical budget based on pollution data.

The dashboard allowed users to explore results by area and period. The exercise linked data to a possible decision: where should campaign resources be concentrated? This was a working hypothesis, not proof that pollution alone is enough to define a commercial strategy. It did show how a practical question can give an analysis direction.

## Why document your choices

**Documentation** was an important part of the project. Even when an AI tool can help write a script or clean data, it remains essential to explain the process: the initial questions, the data used, the transformations applied and the difficulties encountered.

Documentation can be concise or detailed. In the example presented, a document covered objectives, tools, data acquisition, code, report structure and metrics. The file format mattered less than helping the reader understand the reasoning behind the result.

This also matters for a portfolio. A documented project shows not only knowledge of Python or a BI tool, but also how a problem is tackled, from data collection to communicating conclusions.

## What makes the deliverable useful

The result discussed was more than a dashboard. The deliverable also included the **Python notebook or script**, the report file or link, and documentation explaining objectives and steps. Together they make it possible to trace visualisations back to the operations that produced the data.

One solution added preliminary exploration with Pandas; another documented the relational schema and measures used in a Power BI report. These went beyond the minimum brief. Their value lies in explaining what was added and why, rather than increasing the number of tools used.

**Reference video on Data Masters:** [Python, APIs, Data Cleaning & Data Storytelling](https://www.youtube.com/watch?v=KfajLR944_8).

## Continue reading

- [Analysing e-commerce with SQL and business intelligence](09-sql-ecommerce.en.html)
- [Data visualisation with Python: choosing the right chart](14-data-visualization-python.en.html)

Explore my [consulting and training services](../index.html#services).
