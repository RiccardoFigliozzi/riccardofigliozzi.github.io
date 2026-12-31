# Data visualisation with Python: choosing the right chart

A chart does more than make data attractive: it helps reveal distributions, relationships and differences that can be missed in a table. In the live session I introduced **data visualisation** with **Python**, using **NumPy** and **Matplotlib**.

## Preparing the work

In a notebook I imported libraries using common aliases: `np` for NumPy and `plt` for `matplotlib.pyplot`. Aliases are optional, but recognisable conventions make code easier for others to read.

I created synthetic data with NumPy for the examples. This is useful for learning to build charts, as long as we remember that observed characteristics also depend on how the data was generated.

## Relationships and distributions

A **scatter plot** helps show how two variables are distributed and identify possible groups or isolated points. A **histogram** shows the distribution of one variable. In the demonstration I added mean and median lines so the two measures could be compared on the chart.

Box plots and individual points can be combined in one figure: the former summarises the distribution, the latter shows observations. The choice depends on the question rather than chart complexity.

Titles, labels and legends complete the work: readers should understand which data they are seeing and which conclusions are justified.

## A synthetic dataset for practice

The demonstration used performance times and participant categories. After a first scatter plot, I used different colours for the groups. This makes concentrations and dispersion easier to see, but apparent differences remain **hypotheses to investigate**, especially because the data was generated for the exercise.

I added vertical mean and median lines to the histogram. Comparing them supports reasoning about the distribution’s shape; in this example they were close partly because the data was generated with a normal distribution. Do not expect the same behaviour from every real dataset.

A notebook executes cells individually but depends on a working execution environment or **kernel**. I showed how to select one: if a cell will not run, checking the kernel and available libraries is a useful first step before changing chart code.

[Watch the Data Masters video](https://www.youtube.com/watch?v=27qYXn0SASA)

## Continue reading

- [From an API to a dashboard: an air-quality data analysis project](01-project-work-data-analyst.en.html)
- [Analysing video game sales with Excel](18-excel-vendite-videogiochi.en.html)

Explore my [consulting and training services](../index.html#services).
