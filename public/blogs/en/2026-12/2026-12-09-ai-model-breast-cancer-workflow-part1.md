---
slug: ai-model-breast-cancer-workflow-part1
title: "Building an AI model for breast cancer classification (Part 1): foundations and a workflow from question to reproducibility"
description: "Six decisions that determine whether a machine-learning model on NGS data is worth trusting: fix the clinical question, audit the data for technical noise, choose a validation design for a small sample, fit a baseline with in-fold feature selection, choose evaluation metrics that fit the clinical use, and make the result reproducible. The first of two posts; Part 2 applies the workflow to a public multimodal cfDNA cohort."
series: AI for breast-cancer classification
seriesOrder: 1
authors: [vieomics]
tags: [machine-learning, cancer-genomics, AI, article, custom-solutions]
image: ./imgs/ml-ai-system-workflow.png
citations:
  - https://doi.org/10.1186/1471-2105-7-91
  - https://doi.org/10.1136/bmj-2023-078378
  - https://doi.org/10.1145/2939672.2939785
  - https://jmlr.org/papers/v12/pedregosa11a.html
  - https://doi.org/10.1186/s12915-025-02371-z
---

:::info
A model that fits the training data well is not necessarily one that holds up in clinical use. NGS datasets often have a small sample — a few hundred patients — and thousands of correlated features. Model quality is less about the complexity of the algorithm and more about the rigour of the evaluation design.

This post summarises the core workflow before a biomedical classifier is worth trusting. [Part 2](/en/blogs/ai-model-breast-cancer-cfdna-practice-part2) applies it directly to a public multimodal cfDNA dataset.
:::

![A simplified machine-learning workflow: inputs, training, trained model, inference and outputs](./imgs/ml-ai-system-workflow.png)

*Figure 1 — A simplified machine-learning workflow: data and objectives are used during training to produce a model; at inference, new inputs pass through the model to produce outputs. The evaluation questions in this post sit inside the training block: how the data are split, how features are selected, and how the model is compared. Source: Wikimedia Commons, [File:Workflow of a machine-learning-based AI system.png](https://commons.wikimedia.org/wiki/File:Workflow_of_a_machine-learning-based_AI_system.png), by YOKOTA Kuniteru, CC BY-SA 4.0; unchanged.*

## 1. Fix the clinical question before choosing an algorithm

Do not start with “which model”. Start with the clinical purpose:

- **Disease group and comparator.** Distinguishing cancer from healthy controls (case–control) is not the same as distinguishing cancer from benign lesions (triage). The two questions have different costs of error and different clinical meaning.
- **Setting.** In community screening, prevalence is low; the same sensitivity and specificity produce a very different positive predictive value from a hospital setting.
- **Target label.** Fix the label before running the model. Changing the label definition midway invalidates the threshold and the interpretation.

The same cohort can answer several questions — cancer versus non-cancer, cancer versus benign, early-stage versus healthy — but the answers are not interchangeable. The reported number has to belong to the right question.

### The label in the Part 2 dataset

The dataset used in Part 2 has 515 discovery samples: 273 breast-cancer (BC), 108 benign lesions and 134 healthy participants. The label is binary: y = 1 for BC, y = 0 for benign plus healthy. This is a **cancer versus non-cancer** label, not a cancer versus benign label.

| Class | Samples | What it means |
|---|---:|---|
| BC (y = 1) | 273 | A diagnosed breast-cancer case |
| Benign (y = 0) | 108 | A benign breast lesion |
| Healthy (y = 0) | 134 | No breast disease in the released cohort |
| Total | 515 | |

*Table 1 — The label used in Part 2. The negative class combines two clinically different groups.*

**What the label means.** The positive class is a diagnosed cancer; the negative class merges benign lesions and healthy participants. That merge is a design choice. It increases the number of negative samples and makes the classifier easier to train, but it does not answer “cancer or benign”, and it does not represent the prevalence of a screening population.

**How it is used for classification.** Each sample has 3,927 features from five assay families. The model learns a mapping from the feature vector to a probability P(BC | x); a threshold turns that probability into a positive or negative call. The evaluation therefore has two parts: ranking (AUC) and the operating point (sensitivity at a fixed specificity).

**How it relates to a clinical decision.** In this setting, a positive call could support a decision to move to further diagnostic workup — imaging, biopsy or follow-up — not a decision to start treatment. It can support treatment indirectly by shortening the path to a definitive diagnosis, but it does not choose a therapy. The label contains no information about stage, hormone receptor status, HER2 status, treatment response or survival, so the model cannot choose a therapy. A negative call also does not exclude cancer. A different clinical question needs a different label: cancer versus benign for triage, a screening cohort with a time-to-diagnosis label for early detection, or a response/recurrence label for treatment.

The external cohort in Part 2 has 43 BC and 76 benign samples and no healthy group. It can therefore test a cancer-versus-benign decision, but not a cancer-versus-healthy one.

### From one feature to a decision

To see how the label becomes a classifier, take one feature from the released table: `T_CNA_10:91633125-91633224`, a targeted copy-number region on chromosome 10. The value is lower in BC than in benign and healthy samples, but the distributions overlap (Figure 2). The same logic applies to a gene-expression feature; the cfDNA table uses copy-number, methylation, cleavage-site and end-motif features. If the feature were a gene-expression value, the same plot would use relative expression on the y-axis; the threshold rule and the metrics are unchanged.

![Distribution of one targeted copy-number feature by class, with two candidate thresholds](./imgs/ml-single-feature-threshold.png)

*Figure 2 — Distribution of one targeted copy-number feature (`T_CNA_10:91633125-91633224`) by class. BC samples sit lower than benign and healthy samples, but the distributions overlap. The dashed lines mark two thresholds: A, about 70% sensitivity and specificity; B, about 95% specificity. The same feature produces very different decisions depending on the threshold.*

A simple rule is: call a sample positive if the feature value is below a threshold. The threshold can be chosen in several ways; here we use two operating points to show the trade-off. The first is near the point where sensitivity and specificity are balanced (about 70% each). The second fixes specificity at about 95%, which is closer to a screening or rule-out setting.

| Operating point | Threshold | TP | FP | TN | FN | Sensitivity | Specificity | PPV | NPV | Accuracy |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced (~70% sensitivity/specificity) | 0.517 | 196 | 73 | 169 | 77 | 0.718 | 0.698 | 0.729 | 0.687 | 0.709 |
| High specificity (~95%) | 0.377 | 44 | 13 | 229 | 229 | 0.161 | 0.946 | 0.772 | 0.500 | 0.530 |

*Table 2 — A single-feature threshold on the discovery cohort (n = 515). Positive if the feature value is below the threshold. The single-feature AUC is 0.760. TP, true positive; FP, false positive; TN, true negative; FN, false negative; PPV, positive predictive value; NPV, negative predictive value.*

The thresholds here are chosen on the same 515 samples for illustration; in a real analysis they would be estimated from out-of-fold predictions or a separate training set.

The table is the whole argument in miniature. At the balanced threshold, the rule catches 71.8% of cancers but flags 30.2% of non-cancers; at the high-specificity threshold, it flags only 5.4% of non-cancers but misses 83.9% of cancers. Neither is a good clinical test. The exercise is still useful: it shows how a continuous feature, a label and a threshold become a confusion matrix, and why the same feature can look useful or useless depending on the operating point.

It also shows why one feature is not a classifier. The feature has a real association with the label — the single-feature AUC is 0.760 — but the overlap is large. A multivariable model can combine several features, but the evaluation logic does not change: choose the threshold from out-of-fold predictions, report the operating point, and compare against a baseline. The next sections take that logic through the rest of the workflow.

## 2. Audit NGS-specific noise before splitting

Sequencing data are sensitive to technical factors. Before splitting, check:

- **Repeated patients.** Two samples from the same person are not independent. Do not place them on both sides of the training/validation boundary, or the model can recognise the patient instead of the disease (Figure 3A).
- **Batch effects.** Check whether hospital, collection date or library preparation correlates with the disease label. If it does, the model can learn technical noise rather than biological signal (Figure 4).
- **Preprocessing leakage.** Features should be computed per sample from raw reads. Normalising or filtering genes on the whole cohort before splitting leaks information from the validation set into training (Figure 3B).
- **Missing values and duplicates.** Check whether missingness differs by class; a feature that is missing more often in one group can become a proxy for the label.

A useful test is to ask whether a classifier can predict the train/test label from the features alone. If it can, the two sets are not exchangeable, and a random-split estimate is not measuring what it appears to measure.

![Two audit failures: splitting by sample instead of patient, and fitting preprocessing before the split](./imgs/ml-audit-split-leakage.png)

*Figure 3 — Two audit failures that can inflate a model. A, splitting by sample instead of by patient puts the same patient on both sides; the model can recognise the patient rather than the disease. B, fitting normalisation or feature selection on all samples before splitting lets the test samples influence the transformation; fitting inside the training fold keeps the test samples untouched.*

![A simulated batch effect that can look like a class effect](./imgs/ml-audit-batch-effect.png)

*Figure 4 — A batch effect can look like a class effect. A, ignoring batch, the feature separates the two classes. B, within each class, batch 2 is shifted relative to batch 1. If batch is confounded with the label, a model can learn the batch and appear to separate the classes. The panel is simulated; the released table has no batch metadata.*

| Check | Warning sign | Action |
|---|---|---|
| Repeated patients | Same patient ID in both splits; near-duplicate feature vectors | Split by patient or by group |
| Batch effect | Hospital, date or library prep correlates with the label; a classifier predicts batch | Stratify or validate across batches; adjust |
| Preprocessing leakage | Normalisation or feature selection fitted on all samples | Fit inside the training fold |
| Missingness | Missing rate differs by class | Inspect the mechanism; impute inside the fold |

*Table 3 — A compact audit checklist before splitting.*

## 3. Choose a validation design that fits a small sample

A single train/test split is easy to explain and easy to over-read. On a cohort of a few hundred samples, the test set is small, and a different random seed can move the AUC by several points. The result is a property of the split as much as of the model.

![Three resampling designs: repeated random holdout, 5-fold cross-validation and leave-one-out cross-validation](./imgs/ml-validation-designs.png)

*Figure 5 — Three resampling designs. A, repeated random holdout: each run uses a different random train/test split, so the estimate changes from run to run. B, 5-fold cross-validation: each sample is held out once, and every sample contributes to the estimate. C, leave-one-out cross-validation (LOOCV): one sample is held out per fit, with as many fits as samples.*

- **Repeated random holdout.** Rerun the split with different random seeds and report the distribution. This is the simplest way to show how much the estimate depends on the split. It is not a replacement for an independent test set, but it is a useful reliability check.
- **k-fold cross-validation.** Split the cohort into k folds; train on k−1 and validate on the remaining fold, rotating until every sample has been validated once. Five or ten folds are common. Every sample contributes to the estimate, which is why it is more stable than a single holdout on a small cohort.
- **Repeated k-fold cross-validation.** Repeat the k-fold procedure with different fold assignments and report the mean and the spread across repeats. The repeats are not independent, so the SD is a measure of stability, not a confidence interval for a new cohort.
- **Leave-one-out cross-validation (LOOCV).** A special case with k = n: one sample is held out per fit. It uses almost all data for training, but it requires n fits, and the n estimates are highly correlated. On a few hundred samples it is computationally possible for a simple model, less so for a large hyperparameter search.
- **Nested cross-validation.** When feature selection or hyperparameter tuning is part of the pipeline, the selection must happen inside the training fold. Nested CV uses an inner loop for selection and an outer loop for estimation, so the reported number includes the cost of selection.

The test set, or the external cohort, stays locked until the final step. Once it is used to tune a parameter or choose a threshold, it is no longer an independent test set.

![Distribution of AUC across 100 random 80/20 splits, compared with repeated 5-fold cross-validation](./imgs/ml-validation-variability.png)

*Figure 6 — One split is not a reliable estimate. The released 439-feature panel, a standardised logistic-regression baseline (C = 0.1), 100 random stratified 80/20 splits of the 515 discovery samples. The test AUC ranges from 0.826 to 0.956 (mean 0.906, SD 0.030; 95% interval 0.833–0.950). Repeated stratified 5-fold cross-validation (five repeats) gives 0.908 ± 0.005; the ± is the SD across the five repeat-level out-of-fold AUCs. The repeated estimate is not the truth, but it is a more stable summary; the spread of the single splits shows how much a new split could move.*

The figure makes the reliability problem concrete. A single split can land near either end of the distribution; reporting only that split overstates or understates the model. Rerunning the split with different random seeds is the cheapest check: if the estimate moves by more than the difference you care about, one split is not enough. Repeated cross-validation is the next step: it averages over folds, uses every sample for validation once, and reports a spread rather than a single number.

Repeated cross-validation also makes the comparison paired: the same sample is scored by each model. That is the design used in Part 2.

### A note on the released split

The released discovery split is a separate methodological question. The [repository review](https://github.com/vieomics/solutions/blob/main/cfdna-breast-cancer-multimodal/docs/review.md) documents it for readers who want to explore that point; this post does not re-analyze it.

## 4. A worked example: logistic regression with an F-test inside k-fold

The workflow is easier to see with a concrete model. Take the 515 discovery samples and 3,927 features from Part 2, and use logistic regression as the baseline. The model is linear in the log-odds:

P(BC | x) = 1 / (1 + exp(−(β0 + β1x1 + … + βpxp)))

It is not the most powerful model, but it is transparent, fast and a useful reference. If a tree ensemble cannot beat it by a meaningful margin, the extra complexity is hard to justify.

### The F-test

The F-test scores one feature at a time. It compares the variance between the class means with the variance within the classes:

F = between-class variance / within-class variance

A large F means the feature separates the two classes. The test is univariate: it does not see combinations, and it can retain many correlated features from the same region. That is why it is a selector, not a model.

### The k-fold loop

The important part is where the F-test is computed. It must be fitted on the training part of each fold, not on the full dataset.

```python
import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# X: (n_samples, n_features); y: binary label
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=2025)
oof = np.full(len(y), np.nan)

for train_idx, valid_idx in cv.split(X, y):
    pipe = make_pipeline(
        StandardScaler(),
        SelectKBest(score_func=f_classif, k=200),
        LogisticRegression(max_iter=5000, C=0.1),
    )
    pipe.fit(X[train_idx], y[train_idx])
    oof[valid_idx] = pipe.predict_proba(X[valid_idx])[:, 1]
```

With five folds, the loop does five fits. Fold 1 is the validation set while folds 2–5 are used for training; fold 2 is the validation set while folds 1, 3, 4 and 5 are used for training; and so on. `StratifiedKFold` keeps the class proportions in each fold, and the fixed seed makes the split reproducible.

Inside each fit, the pipeline does three things in order:

1. Standardise the features using the training fold.
2. Compute the F-score for every feature on the training fold, keep the top 200.
3. Fit logistic regression on the selected training features.

The validation fold is only transformed and predicted; it never contributes to the scaler, the F-test or the coefficients. After the loop, every sample has an out-of-fold probability, and the AUC is computed once on the full vector with `roc_auc_score(y, oof)`. A threshold chosen at 95% specificity gives the operating point. The same loop is used for the feature-budget curve: change `k` from 10 to 200, 500 or all features, and compare the out-of-fold AUC.

The baseline is deliberately simple. If a tree ensemble cannot beat it by a meaningful margin, the extra complexity is hard to justify; in Part 2, the gap at the same feature budget is a few AUC points, not a different order of performance.

## 5. Choose evaluation metrics that fit the model

A model can fail in two directions. **Underfitting** means the model is too simple, or the features do not carry enough signal: training and validation performance are both poor. **Overfitting** means the model fits the training samples but does not generalise: training performance is high, validation performance is lower, and the gap grows with model complexity or feature count. On a few hundred NGS samples with thousands of correlated features, overfitting is the more common failure. Many columns are not many independent measurements; copy-number bins and neighbouring nucleotide positions are often correlated.

| Pattern | Likely diagnosis | What to do |
|---|---|---|
| Training AUC high, validation AUC much lower | Overfitting | Simplify the model, regularise, reduce the feature count, check for leakage |
| Training and validation AUC both low | Underfitting | Add informative features, increase model capacity, check the labels |
| Training and validation both high, external low | Distribution shift or batch effect | External validation, batch adjustment, re-examine the cohort |
| Accuracy high but sensitivity low | Class imbalance or the wrong metric | Report sensitivity, specificity, PR-AUC and the confusion matrix |

*Table 4 — Reading the training/validation gap.*

The second failure is choosing a metric that does not match the decision. Consider a cohort with 900 controls and 100 cases. A model that predicts “control” for every sample has 90% accuracy — and 0% sensitivity. Accuracy looks respectable because the majority class dominates. The same problem appears whenever the classes are imbalanced or the two errors have different costs.

There is no single best metric. The question is what the test is used for and which error is more costly.

| Use case | Primary metric | Also report | Why |
|---|---|---|---|
| Screening or rule-out (NIPT, cfDNA) | Sensitivity at a fixed specificity | False-negative rate, NPV, PPV at the expected prevalence, false-positive rate | Missing a case is the main harm; positives are confirmed by a diagnostic test |
| Confirmatory or diagnostic | Specificity | PPV, false-positive rate | A false positive can lead to unnecessary treatment |
| Triage | Sensitivity and specificity | PPV and NPV at the expected prevalence | Both errors matter |
| Risk prediction or monitoring | Calibration | Brier score, decision-curve net benefit, AUC | The probability, not only the ranking, is used |
| Model development or benchmark | ROC-AUC | PR-AUC, calibration, the operating point | Ranking and imbalance; no clinical claim |

*Table 5 — The metric follows the use case. Sensitivity is the fraction of true cases detected; specificity is the fraction of true non-cases correctly cleared; PPV is the fraction of positive calls that are true; NPV is the fraction of negative calls that are true.*

### Screening is different: the NIPT example

NIPT is a screening test, not a diagnosis. A high-risk NIPT result is normally confirmed by an invasive diagnostic test; a low-risk result does not exclude every condition. The clinically relevant questions are therefore “what fraction of affected pregnancies are missed?” and “how many unaffected pregnancies are flagged?”.

A simple calculation shows why accuracy and PPV are not interchangeable. Take 10,000 pregnancies, prevalence 1%, sensitivity 99% and specificity 99.9%:

| | Affected | Unaffected | Total |
|---|---:|---:|---:|
| Screen positive | 99 | 10 | 109 |
| Screen negative | 1 | 9,890 | 9,891 |
| Total | 100 | 9,900 | 10,000 |

*Table 6 — A hypothetical NIPT-like screening scenario. Sensitivity 99%, specificity 99.9%, prevalence 1%.*

Accuracy is 99.89%, but PPV is 99/109 = 90.8%: about one in eleven positive screens is a false positive. At a lower prevalence, PPV falls further, even with the same sensitivity and specificity. That is why a screening programme reports PPV at the expected prevalence and confirms positives with a diagnostic test, rather than quoting accuracy alone.

The same logic applies to a cfDNA cancer classifier. A high AUC does not tell you how many positive calls are true, how many cancers are missed at the chosen threshold, or whether the test is useful in a population with a different prevalence.

## 6. Make the result reproducible

Package every result as a complete pipeline or script, with fixed random seeds and locked library and input versions, so that anyone can rerun it and check it independently.

The minimum is a script that goes from the released table to the figure, with package versions recorded. Commit or publish the generated tables and figures so the result is inspectable without a full rerun. A result that cannot be rerun is a claim, not evidence.

In Part 2, we apply this workflow to 515 cfDNA samples (3,927 features from five NGS assay families) to answer three questions: how many features are enough, which assay family carries the main signal, and whether changing the model library makes a real difference.

## References

- Van TTV, Tran TH, Nguyen THH, et al. Multimodal analysis of cell-free DNA enhances differentiation of early-stage breast cancer from benign lesions and healthy individuals. *BMC Biology* 23, 259 (2025). [doi:10.1186/s12915-025-02371-z](https://doi.org/10.1186/s12915-025-02371-z)
- Varma S, Simon R. Bias in error estimation when using cross-validation for model selection. *BMC Bioinformatics* 7, 91 (2006). [doi:10.1186/1471-2105-7-91](https://doi.org/10.1186/1471-2105-7-91)
- Collins GS, Moons KGM, Dhiman P, et al. TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ* 385, e078378 (2024). [doi:10.1136/bmj-2023-078378](https://doi.org/10.1136/bmj-2023-078378)
- Chen T, Guestrin C. XGBoost: a scalable tree boosting system. *KDD* 2016. [doi:10.1145/2939672.2939785](https://doi.org/10.1145/2939672.2939785)
- Pedregosa F, Varoquaux G, Gramfort A, et al. Scikit-learn: machine learning in Python. *JMLR* 12, 2825–2830 (2011). [jmlr.org/papers/v12/pedregosa11a.html](https://jmlr.org/papers/v12/pedregosa11a.html)
- Ke G, Meng Q, Finley T, et al. LightGBM: a highly efficient gradient boosting decision tree. *NeurIPS* 2017. [papers.nips.cc/paper/6907](https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree)
