# Machine learning and health data: the fairness problem

A model can perform well overall and behave differently across groups of people. The project discussed in the live session explored this question with historical data on US hospital admissions of patients with diabetes, studying **readmission prediction**.

## Understanding the dataset

Before training, understand what each row represents. In this case, one patient could have multiple admissions: automatically treating those rows as duplicates risked deleting information. **Missing values** also used different codes, including question marks and values marked unknown.

Cleaning therefore requires reasoned, documented decisions. I showed how the project addressed record selection, missing data and analysis of **clinical and demographic variables**.

## Comparing models and groups

No single number resolves the question. Choosing a fairness criterion also requires attention to clinical context: observed differences between groups do not automatically have the same interpretation in every situation.

The exercise shows why accuracy, data quality and **fairness** should be assessed together. A result on historical data remains an experimental analysis, not a clinical recommendation.

## Defining the classification problem

The dataset contained admissions of patients with diabetes, and the brief focused on readmissions within 30 days. The original variable distinguished several outcomes; the project needed a clear binary target. Because about 11% of admissions in the brief were within 30 days, a classifier favouring the common class could look effective on accuracy alone without being equally useful at identifying the less frequent cases.

The brief proposed baseline models such as logistic regression or a decision tree and an ensemble such as a random forest. The point was not automatically to favour complexity, but to justify preparation, splitting and comparison. The live session discussed AUC, precision and recall, and the confusion matrix: each exposes different aspects of predictions and errors.

## Why fairness comparisons need context

One solution compared a “blind” variant without direct demographic information with variants focused on particular characteristics. Removing a column is a choice to evaluate in the results; it does not automatically prove that a model cannot use other correlated information. The analysis must consider overall performance and behaviour across relevant groups.

Repeated admissions per patient add a validation-design question. How are records split, and what information is available at prediction time? These questions help avoid misleading comparisons and possible leakage. Conclusions remain limited to the historical dataset and are not clinical guidance.

## Variables and missing values

The discussed brief included diagnoses, test results, admission data and demographics. Some missing values used different symbols or labels: identifying them requires understanding fields, not just finding empty cells. The session also mentioned columns with only one value and thus no variation to distinguish records in the dataset.

One solution grouped features into admission conditions, treatment and clinical history. A derived feature concerned prior healthcare encounters. Such a feature requires clarity about what information is available when a prediction is intended.

Fairness evaluation adds a question to overall performance: how are outcomes and errors distributed across examined groups? Fairlearn was mentioned as a tool to support the check. Interpret metrics in clinical and preparation context rather than drawing universal conclusions from the exercise.

[Watch the Data Masters video](https://www.youtube.com/watch?v=pTSDehvFGkM)

## Continue reading

- [Analysing insurance costs: a data analysis project](07-analisi-spese-assicurative.en.html)
- [Skills for data and AI careers: a map of roles](16-competenze-lavoro-dati-ai.en.html)

Explore my [consulting and training services](../index.html#services).
