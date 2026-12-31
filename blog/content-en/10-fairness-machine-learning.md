# Machine learning and health data: the fairness problem

A model can perform well overall and behave differently across groups of people. The project discussed in the live session explored this question with historical data on US hospital admissions of patients with diabetes, studying **readmission prediction**.

## Understanding the dataset

Before training, understand what each row represents. In this case, one patient could have multiple admissions: automatically treating those rows as duplicates risked deleting information. **Missing values** also used different codes, including question marks and values marked unknown.

Cleaning therefore requires reasoned, documented decisions. I showed how the project addressed record selection, missing data and analysis of **clinical and demographic variables**.

## Comparing models and groups

One solution compared a version without direct **demographic information** against variants focused on specific characteristics. The aim was to examine how variable choices affected results and observed disparities.

No single number resolves the question. Choosing a fairness criterion also requires attention to clinical context: observed differences between groups do not automatically have the same interpretation in every situation.

The exercise shows why accuracy, data quality and **fairness** should be assessed together. A result on historical data remains an experimental analysis, not a clinical recommendation.

## One dataset challenge: the rare class

The brief distinguished readmissions within 30 days from the rest. The live session noted that within-30-day cases represented about **11%** of admissions in the dataset: an imbalanced target. Overall accuracy can hide behaviour on the less frequent class; confusion matrices, discussed in the video, help expose different error types.

Repeated patients require care too. If admissions for the same patient enter both training and evaluation data without a considered split, the comparison can be misleading. Handling repeated records and splitting data should therefore be designed and documented together.

The solution grouped features by themes including admission conditions, treatment and clinical history. Fairlearn was also mentioned as a fairness-analysis tool. Metric choice still depends on the clinical question and groups considered.

[Watch the Data Masters video](https://www.youtube.com/watch?v=pTSDehvFGkM)

## Continue reading

- [Analysing insurance costs: a data analysis project](07-analisi-spese-assicurative.en.html)
- [Skills for data and AI careers: a map of roles](16-competenze-lavoro-dati-ai.en.html)

Explore my [consulting and training services](../index.html#services).
