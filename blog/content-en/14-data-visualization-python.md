# Data visualisation with Python: choosing the right chart

A chart does more than make data attractive: it helps reveal distributions, relationships and differences that can be missed in a table. In the live session I introduced **data visualisation** with **Python**, using **NumPy** and **Matplotlib**.

## Preparing the work

In a notebook I imported libraries using common aliases: `np` for NumPy and `plt` for `matplotlib.pyplot`. Aliases are optional, but recognisable conventions make code easier for others to read.

I created synthetic data with NumPy for the examples. This is useful for learning to build charts, as long as we remember that observed characteristics also depend on how the data was generated.

## Relationships and distributions

A **scatter plot** helps show how two variables are distributed and identify possible groups or isolated points. A **histogram** shows the distribution of one variable. In the demonstration I added mean and median lines so the two measures could be compared on the chart.

Box plots and individual points can be combined in one figure: the former summarises the distribution, the latter shows observations. The choice depends on the question rather than chart complexity.

Titles, labels and legends complete the work: readers should understand which data they are seeing and which conclusions are justified.

## Read a scatter plot without jumping to conclusions

In the notebook I used a scatter plot to inspect two continuous variables, such as age and time. Each point represents an observation. Positions may suggest a pattern, groups or distant values, but the chart alone does not explain the relationship or establish causation.

I coloured participant categories to compare their distributions and dispersion. Keep the legend readable and remember that the data was synthetic: observed differences also depend on how the data was generated.

## Histogram, box plot and parameters

A histogram groups values into intervals, or **bins**, and shows how many observations fall in each. The number of bins changes visible detail: too few can hide the shape, while many can make it hard to read. I also customised bar opacity and borders and added vertical mean and median lines.

A box plot provides another summary: its box shows the central portion of the distribution and the internal line the median. Overlaying individual points reveals observations behind that summary. The chart choice depends on the question: comparing groups, examining one distribution and studying two variables are distinct tasks.

## Customising a chart in a notebook

I built Matplotlib figures with dimensions, axis labels, title and legend. These determine whether someone who did not create the notebook can interpret a chart. On a scatter plot, labels should identify each axis and the legend should explain group colours.

For the histogram, bins divide values into intervals, while opacity and border colour change presentation. Mean and median lines provide references, but do not replace the distribution’s shape: datasets with similar means can differ in dispersion and groups.

A box plot combined with individual points joins summary and observations. I showed options affecting mean and median display. If a change removes an element, inspect not just the chart but later code that may still expect to use it.

[Watch the Data Masters video](https://www.youtube.com/watch?v=27qYXn0SASA)

## Continue reading

- [From an API to a dashboard: an air-quality data analysis project](01-project-work-data-analyst.en.html)
- [Analysing video game sales with Excel](18-excel-vendite-videogiochi.en.html)

Explore my [consulting and training services](../index.html#services).
