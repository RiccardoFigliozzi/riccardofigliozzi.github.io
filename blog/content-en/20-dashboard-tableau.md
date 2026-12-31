# Create a sports dashboard with Tableau

**Tableau** combines worksheets, charts and filters in an **interactive dashboard**. In the live session I demonstrated an example using player data, moving from individual visualisations to a page organised for readers.

## Building worksheets

The work begins by choosing **measures and dimensions**. I created a player statistics table and indicators for goals, assists and minutes. Recognisable worksheet names make them easier to find when composing the dashboard.

I also applied a **filter** to focus on a group of players. Duplicating a sheet can help preserve the setup while changing a measure, but check that the filter remains consistent with the indicator.

## Composing the dashboard

Once the sheets were prepared, I inserted them into dashboard **containers**. A horizontal container, for example, places KPIs side by side and distributes them evenly. Titles and formatting can then clarify the page hierarchy.

Appearance matters, but follows checking the data and aggregations: a well-placed indicator must measure what readers think it measures. The best result balances a clear question, correct calculations and readability.

## Build and sort an initial view

The demonstration used player data. In Tableau I selected fields for an initial visualisation and showed a filter to limit names, such as a top-ten selection. A filtered list must then be sorted by the measure of interest: a top ranking by goals does not necessarily match one by minutes played.

I also changed a bar chart’s orientation. It may seem aesthetic, but affects readability: horizontal bars can give long names more room. Check the choice against the displayed measure and active filters.

## KPIs, details and containers

For indicators I created separate worksheets, such as goals, assists and minutes, with recognisable names. Duplicating a sheet can speed up a similar indicator, but inherited filters and aggregations must still be appropriate. Hover details can help too if readers understand which element they describe.

I used vertical and horizontal containers to arrange title, KPIs and charts. A horizontal container places indicators side by side and distributes them; a vertical one organises successive blocks. I then changed labels and colours, such as assigning card categories their respective colours. These details help when they reinforce reading after the underlying data has been checked.

## From player selection to dashboard

In the initial worksheet I filtered players and showed ascending or descending sorting. A “top” group needs a defined ranking measure: filter and displayed measure both affect the result. Switching vertical and horizontal bars adapts the view to space and labels.

A second example used cards. I changed chart type and colours while keeping the measures. The key distinction is the question a view helps answer: one can make category comparisons immediate, another can reveal a distribution. Tooltips can add detail, but should not be the only explanation of an essential measure.

Finally I placed worksheets in dashboard containers. Vertical layout organises blocks top to bottom; horizontal layout places KPIs side by side. Checking sheet dimensions and removing repetitive titles clarifies reading without changing calculations.

[Watch the Data Masters video](https://www.youtube.com/watch?v=Kzc2-YTEC4s)

## Continue reading

- [Data analysis and business intelligence with Looker Studio](21-looker-studio-calcio.en.html)
- [A video game sales dashboard in Looker Studio](17-looker-videogiochi.en.html)

Explore my [consulting and training services](../index.html#services).
