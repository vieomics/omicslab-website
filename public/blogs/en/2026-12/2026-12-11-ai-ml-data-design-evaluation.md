---
slug: ai-ml-data-design-evaluation
date: "2026-12-11"
title: "Common mistakes in data design and model evaluation for AI/ML projects"
description: "A sound workflow starts with data collection and splitting. This article uses two illustrative datasets, GSE00001 and GSE00002, to cover train/test, external validation, z-scores fitted on train, cross-validation/LOOCV, and model evaluation with F1/PR-AUC/CI when cases are few."
authors: [vieomics]
tags: [machine-learning, genomics, AI, article, custom-solutions]
image: ./imgs/ai-ml-kfold-cv.png
citations:
  - https://doi.org/10.1136/bmj-2023-078378
  - https://doi.org/10.7326/M18-1376
  - https://doi.org/10.1186/1471-2105-7-91
  - https://doi.org/10.1073/pnas.102102699
  - https://doi.org/10.1145/2382577.2382579
  - https://doi.org/10.1016/j.patter.2023.100804
  - https://doi.org/10.1371/journal.pone.0118432
  - https://doi.org/10.1148/radiology.143.1.7063747
---

:::info
This article brings together three parts of an AI/ML workflow for biological data: collecting and splitting data, training, and model evaluation. The focus is common mistakes and the checks that help avoid them.

The two illustrative datasets are called **GSE00001** and **GSE00002**. These IDs are labels for the example, not real accessions.
:::

## 1. Collecting and splitting data

![Train/test in one cohort and external validation in a separate cohort](./imgs/ai-ml-train-test-external.png)

*Figure 1 — The design used in this article. GSE00001 is split into 70% train and 30% test; train is used for fitting and selection, test is locked for internal evaluation. GSE00002 is an independent cohort, used only for external validation. There is no separate validation set inside GSE00001. Diagram created for this article.*

Before training, data must be collected, cleaned and split into sets with clear roles. Three steps, in order:

1. **Fix the cohort and the label.** State inclusion and exclusion criteria, the label definition and the measurement time. The label should not change after the split.
2. **Check the data before splitting.** Check missing values, outliers, data version, sample IDs and the metadata fields that will be used.
3. **Split and record the split.** Save the seed, the split ratio and the sample lists for each set so the split can be reproduced.

A minimal design has two datasets:

- **GSE00001** is the main dataset. It is split into train and test. Train is used to fit the model, select features and tune parameters; test is locked and opened once at the end.
- **GSE00002** is an external cohort. It is used only for the final validation, never for model selection, feature selection or threshold selection.

Without GSE00002, the test set of GSE00001 is the highest level of validation, and the result should be called internal validation.

| Set | Used for | Not used for |
|---|---|---|
| GSE00001 — train (70%) | Fitting parameters, selecting features, tuning | Reporting the final result |
| GSE00001 — test (30%) | One evaluation, after every choice is locked | Feature selection, parameter tuning, threshold selection |
| GSE00002 — external validation (100%) | Independent validation in a new cohort | Model selection or parameter tuning |

*Table 1 — The three roles of data. The GSE00001 test set and the GSE00002 external validation answer different questions: does the model work in a known cohort, and does it transfer to a new cohort.*

Test is opened once. If test has been used to choose a feature, a parameter or a threshold, it is no longer an independent test; the reported number becomes an optimistic estimate of the procedure.

## 2. Training the data

### Every data-learning step is fitted on train

This is the most common `StandardScaler` mistake, and the easiest to show. Example: two relative gene-expression features, BRCA1 and BRCA2, in GSE00001, with five training samples and five test samples.

| Set | Sample | BRCA1 | BRCA2 | Label |
|---|---|---|---|---|
| Train | S-047 | 0.8 | 1.6 | 0 |
| Train | S-013 | 1.0 | 1.8 | 0 |
| Train | S-082 | 1.2 | 2.0 | 1 |
| Train | S-026 | 1.4 | 2.2 | 1 |
| Train | S-091 | 1.6 | 2.4 | 1 |
| Test | S-005 | 0.9 | 1.5 | 0 |
| Test | S-068 | 1.1 | 1.7 | 0 |
| Test | S-034 | 1.3 | 1.9 | 1 |
| Test | S-059 | 1.5 | 2.1 | 1 |
| Test | S-017 | 1.7 | 2.3 | 1 |

*Table 2 — An illustrative example with two relative gene-expression features, BRCA1 and BRCA2, five training samples and five test samples. Values are assumed log2 relative expression; label 1 is a case, 0 a control. These are simulated data for learning the calculation, not a study.*

:::info
Five samples per set cannot describe a distribution, support a test or justify a conclusion. The z-score assumes a reasonably stable distribution and a mean/SD estimated from train; with n = 5, that assumption cannot be checked. The example is enough to learn the calculation, not to say anything biological.
:::

**The correct way.** Use only train to compute the mean and standard deviation for each gene. For BRCA1:

- train mean = (0.8 + 1.0 + 1.2 + 1.4 + 1.6) / 5 = 1.2
- train variance = ((0.8−1.2)² + (1.0−1.2)² + (1.2−1.2)² + (1.4−1.2)² + (1.6−1.2)²) / 5 = 0.08
- train standard deviation = √0.08 ≈ 0.2828
- train z-scores: (−1.414; −0.707; 0; 0.707; 1.414)
- test z-scores: (0.9−1.2)/0.2828 = −1.061; (1.1−1.2)/0.2828 = −0.354; (1.3−1.2)/0.2828 = 0.354; (1.5−1.2)/0.2828 = 1.061; (1.7−1.2)/0.2828 = 1.768

BRCA2 is standardised separately, by the same rule: train mean = 2.0; train standard deviation ≈ 0.2828. Its test z-scores are −1.768; −1.061; −0.354; 0.354; 1.061. `StandardScaler` learns a mean/SD for each column, not one shared mean/SD for both genes.

**The wrong way.** Compute the mean and standard deviation on all ten BRCA1 values:

- overall mean = 1.25
- overall variance = 0.0825
- overall standard deviation ≈ 0.2872
- train z-scores: (−1.567; −0.870; −0.174; 0.522; 1.219)
- test z-scores: (−1.219; −0.522; 0.174; 0.870; 1.567)

In the correct version, the test values sit above the training values on the training scale. In the wrong version, the mean and SD have already "seen" the test data, so the scale is pulled toward test. The model learns on a different scale from the one it will meet at deployment. GSE00002, if present, must also be transformed with the GSE00001 train mean/SD, not refitted.

```python
from sklearn.preprocessing import StandardScaler
import numpy as np

# Correct: learn on train, apply to test and GSE00002
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)
X_external_s = scaler.transform(X_external)

# Wrong: learn on train and test together
scaler = StandardScaler()
scaler.fit(np.vstack([X_train, X_test]))
X_train_s = scaler.transform(X_train)
X_test_s = scaler.transform(X_test)
```

The rule applies to every step that learns from data:

| Step | Fit on | Apply to |
|---|---|---|
| Scaling (`StandardScaler`) | train | train, test, GSE00002 |
| Imputation (`SimpleImputer`) | train | train, test, GSE00002 |
| Feature selection (`SelectKBest`) | train, inside each fold | train, test, GSE00002 |
| Dimensionality reduction (`PCA`) | train | train, test, GSE00002 |

*Table 3 — Any step that learns parameters from data must be fitted on train. Test and the external cohort are only transformed with parameters learned from train.*

### Cross-validation, LOOCV and small samples

![A k-fold cross-validation diagram](./imgs/ai-ml-kfold-cv.png)

*Figure 2 — K-fold cross-validation: each fold is held out as validation in turn, and the rest is used for training. In this article, the held-out fold is validation inside cross-validation, separate from the final test set; the source diagram labels it "test data". Source: Wikimedia Commons, [File:K-fold cross validation EN.svg](https://commons.wikimedia.org/wiki/File:K-fold_cross_validation_EN.svg), by Gufosowa, CC BY-SA 4.0; converted to PNG and placed on a background.*

K-fold divides train into k parts; each time, one part is validation and the rest is train. Every sample is validated once. Five or ten folds are common. Repeating K-fold with different fold assignments reports dispersion.

When feature selection or hyperparameter tuning is part of the pipeline, the selection must happen inside the training fold. If features are selected on all training data before the folds are made, information from validation has already entered the selection. **Nested CV** keeps selection in the inner loop and uses the outer loop only for estimation.

LOOCV is the case k = n: one sample is held out each time. It uses almost all data for training, which is attractive when n is very small. It has three limits: n fits; n highly correlated estimates; and high variance, because a different unusual sample can change the result. With large n, 5-fold or 10-fold is usually more practical.

When data are too few, no design turns a small sample into a large one. Three honest options:

1. **Repeated cross-validation** if the model is simple enough, reporting the distribution across folds and seeds.
2. **One train/test split** if only one can be made, calling the result an exploratory estimate.
3. **All data for training**, with an explicit statement that there is no independent evaluation; then there is no basis for claiming the model will work on new patients.

After the model and parameters are chosen in the folds, the final model is refitted on the whole training set. Test does not take part in this step.

## 3. Evaluating the model

### Accuracy is not enough when cases are few

Accuracy is the easiest metric to read and the easiest to misread when classes are imbalanced. Suppose a cohort has 100 cases and 900 controls. A model that predicts "control" for every sample has 90% accuracy, 0% sensitivity and F1 = 0. The 90% is arithmetically correct; it simply does not answer "how many cases were detected".

When cases are fewer than controls, these metrics are more useful:

- **Sensitivity (recall).** The proportion of true cases detected. Important when a missed case is costly.
- **Specificity.** The proportion of non-cases correctly excluded. Important when a false positive leads to unnecessary treatment.
- **Precision (PPV).** The proportion of true cases among positive calls. Depends on prevalence.
- **F1.** The harmonic mean of precision and recall. F1 = 2 × (precision × recall) / (precision + recall). It does not show which direction the model fails in.
- **PR-AUC.** Area under the precision–recall curve, often more informative than ROC-AUC when the positive class is rare.
- **Calibration.** Whether predicted probabilities match observed frequencies.

### Example: three sets and their metrics

| Set | n (cases/controls) | Accuracy (95% CI) | F1 (95% CI) | Sensitivity (95% CI) | Specificity (95% CI) |
|---|---:|---:|---:|---:|---:|
| GSE00001 — train (70%) | 210 (63/147) | 0.95 (0.91–0.97) | 0.92 (0.87–0.97) | 0.95 (0.87–0.98) | 0.95 (0.90–0.98) |
| GSE00001 — test (30%) | 90 (27/63) | 0.86 (0.77–0.91) | 0.77 (0.63–0.88) | 0.82 (0.63–0.92) | 0.87 (0.77–0.94) |
| GSE00002 — validation (100%) | 100 (30/70) | 0.82 (0.73–0.88) | 0.73 (0.59–0.84) | 0.80 (0.63–0.90) | 0.83 (0.72–0.90) |

*Table 4 — Illustrative numbers for reading the table, not real GSE00001/GSE00002 results. Train metrics are in-sample, shown to diagnose fit, not evidence of generalisation. 95% CIs for accuracy, sensitivity and specificity use Wilson; F1 uses a 20,000-sample bootstrap on the assumed confusion matrix.*

Reading: accuracy 0.86 on test sounds good, but F1 0.77 and sensitivity 0.82 mean about 18% of cases are still missed. In the external cohort, accuracy 0.82 and F1 0.73 are lower; this drop is common when the cohort changes. There is no universal "good" F1: read it with prevalence, confidence intervals and the cost of errors. In this example, 0.77 and 0.73 are moderate-to-good, not evidence of a clinical test.

The train–test gap is also a signal. Train has 0.95 accuracy and 0.92 F1; test drops to 0.86 and 0.77; the external cohort to 0.82 and 0.73. How to read it:

- **Train high, test low:** overfitting or a distribution shift between train and test.
- **Train low, test low:** underfitting; the model has not learned the signal.
- **Train high, test high, external low:** the model works in a known cohort but does not transfer.
- **Train low, test high:** suspect leakage or an unusual split; re-check the pipeline.

A high train score is not good news if test is low. It only says the model has fit the training data; the question is the gap to test and to the external cohort.

| Setting | Primary metric | Report with |
|---|---|---|
| Screening, few cases | Sensitivity at a fixed specificity | F1, PR-AUC, PPV/NPV at prevalence, number of missed cases |
| Triage | Sensitivity and specificity | F1, confusion matrix, cost of each error |
| Definitive diagnosis | Specificity | PPV, false-positive rate |
| Risk prediction | Calibration | Brier score, decision curve, AUC |

*Table 5 — Metrics follow the intended use. No metric is best for every case; a high F1 can hide low specificity, and high sensitivity can hide low PPV.*

### Confidence intervals and repeated splits

One split gives one number. That number depends on the split, the seed and the model. In a cohort of a few hundred samples, a different seed can move AUC by several points.

There are two ways to reduce dependence on one split:

- **Repeat the split** with several seeds, reporting the mean, standard deviation and 95% interval.
- **Repeat K-fold** with different fold assignments, reporting the distribution across repetitions.

Do not run several splits and report the one with the best result. The confidence interval no longer applies because the number was selected. The correct approach is to report the whole distribution or use a protocol locked in advance.

### Baselines

A model is only useful if it beats a baseline. The minimum baseline is the majority class; a clinical baseline might be age, sex or a known variable. If the model does not beat the baseline, the added complexity is hard to justify.

### Evaluation on test and the external cohort

The GSE00001 test set is evaluated once, after every choice is locked. GSE00002, if present, is evaluated afterwards, with the same features, the same allele direction and the same label definition. The GSE00002 result is evidence of transfer; the GSE00001 test result is internal evidence.

Three principles summarise this article:

1. **Test is a one-time asset.** If it is used to choose, it is no longer a test.
2. **The metric must match the purpose.** Accuracy is not enough when cases are few; F1, PR-AUC, sensitivity, specificity and calibration answer different questions.
3. **One number is not enough.** Confidence intervals, repeated splits and baselines show how stable the number is.

A sound workflow does not guarantee a good result, but it makes the result readable.

## References

- Collins GS, Moons KGM, Dhiman P, et al. TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ* 385, 2024, e078378. [doi:10.1136/bmj-2023-078378](https://doi.org/10.1136/bmj-2023-078378)
- Wolff RF, Moons KGM, Riley RD, et al. PROBAST: a tool to assess the risk of bias and applicability of prediction model studies. *Annals of Internal Medicine* 170(1), 2019, 51–58. [doi:10.7326/M18-1376](https://doi.org/10.7326/M18-1376)
- Varma S, Simon R. Bias in error estimation when using cross-validation for model selection. *BMC Bioinformatics* 7, 2006, 91. [doi:10.1186/1471-2105-7-91](https://doi.org/10.1186/1471-2105-7-91)
- Ambroise C, McLachlan GJ. Selection bias in gene extraction on the basis of microarray gene-expression data. *PNAS* 99(10), 2002, 6562–6566. [doi:10.1073/pnas.102102699](https://doi.org/10.1073/pnas.102102699)
- Kaufman S, Rosset S, Perlich C, Stitelman O. Leakage in data mining: formulation, detection, and avoidance. *ACM Transactions on Knowledge Discovery from Data* 6(4), 2012, 1–21. [doi:10.1145/2382577.2382579](https://doi.org/10.1145/2382577.2382579)
- Kapoor S, Narayanan A. Leakage and the reproducibility crisis in machine-learning-based science. *Patterns* 4(9), 2023, 100804. [doi:10.1016/j.patter.2023.100804](https://doi.org/10.1016/j.patter.2023.100804)
- Saito T, Rehmsmeier M. The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets. *PLOS ONE* 10(3), 2015, e0118432. [doi:10.1371/journal.pone.0118432](https://doi.org/10.1371/journal.pone.0118432)
- Hanley JA, McNeil BJ. The meaning and use of the area under a receiver operating characteristic (ROC) curve. *Radiology* 143(1), 1982, 29–36. [doi:10.1148/radiology.143.1.7063747](https://doi.org/10.1148/radiology.143.1.7063747)
