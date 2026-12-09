---
slug: ai-model-breast-cancer-cfdna-practice-part2
title: "Building an AI model for breast cancer classification (Part 2): a worked example on multimodal cfDNA"
description: "The workflow from Part 1 applied to a public multimodal cfDNA cohort: 515 discovery samples, 3,927 features in five assay families, repeated stratified cross-validation with in-fold selection, and paired model comparisons. At full feature sets, the full panel reaches 0.952 and is significantly better than ME21 (0.910), while the non-CNA combination matches ME21 on AUC but has a better operating point. The post also discusses the performance–cost–feature trade-off: dropping columns does not reduce cfDNA assay cost, so the cost lever is the assay design. XGBoost, LightGBM and HistGradientBoosting are tied within uncertainty. The example is a research baseline, not a clinical validation."
series: AI for breast-cancer classification
seriesOrder: 2
authors: [vieomics]
tags: [cancer-genomics, machine-learning, AI, article, custom-solutions]
image: ./imgs/cfdna-liquid-biopsy-cover.jpg
citations:
  - https://doi.org/10.1186/s12915-025-02371-z
  - https://doi.org/10.1145/2939672.2939785
  - https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree
  - https://jmlr.org/papers/v12/pedregosa11a.html
---

:::info
[Part 1](/en/blogs/ai-model-breast-cancer-workflow-part1) set out the workflow: define the label, audit the data for technical noise, choose a validation design, fit a baseline with in-fold feature selection, choose evaluation metrics that fit the use case, and make the result reproducible.
:::

In Part 2, we work with a real dataset. The raw data was processed by the original authors through bioinformatics pipelines to produce the features that an AI/ML engineer can use to build a model. The cfDNA data used here comes from Van et al. (2025), published in *BMC Biology*. We did not generate the sequencing data; our contribution is to build a model following the standard workflow from Part 1, compare the feature-family and model behaviour with the published 439-feature panel, and draw remarks for practical application as a baseline.

## 1. The data and the task

The released discovery cohort contains 515 samples: 273 breast-cancer (BC), 108 benign and 134 healthy. A separate external cohort contains 119 symptomatic patients with BI-RADS 3–5 lesions: 43 BC and 76 benign in the released table.

### Two datasets, two roles

It helps to separate two independent datasets:

| Dataset | n | Composition | Role in this post |
|---|---:|---|---|
| Discovery (train + test) | 515 (260 train + 255 test) | 273 BC, 108 benign, 134 healthy | Model development and internal repeated CV |
| External (independent) | 119 | 43 BC, 76 benign | Independent validation; not used for model selection |

*The discovery cohort is one dataset: the 260 training and 255 test samples are two parts of it, not two independent datasets. The external cohort is the only independent validation set.*

In the released discovery table, 260 samples are marked as training and 255 as test. In this post, we do not use a single fixed train/test split as the primary evaluation; we use repeated cross-validation on all 515 samples to compare feature sets and models. The train/test split is therefore a split inside the discovery cohort, not a third dataset.

The 119-sample external cohort is a completely independent dataset, outside the 515 discovery samples. It is not used for model selection. It contains only BC and benign samples and no healthy group, so it can validate a BC-versus-benign decision, but not the BC-versus-non-cancer label directly.

The target used here is **BC versus non-cancer** (benign plus healthy). That is a case–control question, not a screening question. The prevalence in a screening population is lower, and the spectrum of disease is different, so the sensitivity and specificity below should not be read as screening performance.

The released discovery table has 3,927 feature columns in five families:

| Family | Columns | What it measures |
|---|---:|---|
| CNA | 2,691 | Genome-wide 1-Mb copy-number bins |
| T_CNA | 450 | Targeted copy-number regions |
| TMD | 446 | Targeted methylation density |
| ME21 | 84 | 21-position cleavage-site PWM (4 × 21) |
| EM | 256 | 4-mer end motifs |

*Table 1 — Feature families in the released discovery table. The counts sum to 3,927.*

The feature values are already processed and normalised by the original authors. This analysis does not reconstruct them from raw reads, and it does not re-run the assay. That limits what can be said about the sequencing step; it does not limit the comparison of feature sets and models, which is the question here.

### What the data look like

Each row is one sample; each feature column is a numeric value; `Label` is the target. The training, test and validation tables share the same structure. Each table shows one row per class, plus a final `...` row to indicate that the table continues. The training and test tables have three classes; the external table has two, because it has no healthy group.

**Training rows (discovery, 260 samples)**

| Patient ID | Cohort | Class | Label | CNA_1:100000001-101000000 | T_CNA_10:91633125-91633224 | TMD_1 | ME_A1 | MOTIF_END_AAAA |
|---|---|---|---:|---:|---:|---:|---:|---:|
| Pt. 1 | train | BC | 1 | 0.656 | 0.487 | 0.961 | 0.291 | 0.012 |
| Pt. 144 | train | Benign | 0 | 0.883 | 0.529 | 0.976 | 0.298 | 0.013 |
| Pt. 196 | train | Healthy | 0 | 0.796 | 0.427 | 0.985 | 0.288 | 0.012 |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

*Three training rows, one per class: BC (Label = 1), benign (Label = 0) and healthy (Label = 0). The `...` row means the table continues.*

**Test rows (discovery, 255 samples)**

| Patient ID | Cohort | Class | Label | CNA_1:100000001-101000000 | T_CNA_10:91633125-91633224 | TMD_1 | ME_A1 | MOTIF_END_AAAA |
|---|---|---|---:|---:|---:|---:|---:|---:|
| Pt. 264 | test | BC | 1 | 0.772 | 0.452 | 0.965 | 0.295 | 0.013 |
| Pt. 394 | test | Benign | 0 | 0.788 | 0.542 | 0.948 | 0.297 | 0.012 |
| Pt. 449 | test | Healthy | 0 | 0.760 | 0.590 | 0.960 | 0.288 | 0.012 |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

*Three test rows, one per class: BC, benign and healthy. Test rows are not used for model selection.*

**Validation rows (external, 119 samples)**

| Patient | Class | Label | CNA_1:100000001-101000000 | T_CNA_10:91633125-91633224 | TMD_1 | ME_A1 | MOTIF_END_AAAA |
|---|---|---:|---:|---:|---:|---:|---:|
| Pt. 01 | BC | 1 | 0.873 | 0.471 | 0.963 | 0.283 | 0.011 |
| Pt. 44 | Benign | 0 | 0.810 | 0.575 | 0.966 | 0.287 | 0.012 |
| ... | ... | ... | ... | ... | ... | ... | ... |

*Two external-validation rows: BC and benign. This cohort has no healthy group, so it cannot validate the BC-versus-non-cancer label directly.*

The three tables have the same structure: one row per sample, a numeric feature matrix and a binary label. That is already the shape a classifier expects; the work that remains is the evaluation design, not reshaping the data.

## 2. How the workflow was applied

The evaluation follows the sequence in Part 1:

| Decision | Implementation in this example |
|---|---|
| Resampling | Repeated stratified 5-fold cross-validation, two repeats |
| Feature selection | `SelectKBest(f_classif)`, refitted inside every training fold |
| Feature budget | 10, 25, 50, 100, 200, 500, and the full family |
| Threshold | Chosen from out-of-fold predictions at 95% specificity |
| Model comparison | Same folds, same feature budget; paired bootstrap with 2,000 resamples |
| Uncertainty | SD across repeats for AUC; 95% CI for paired AUC differences |
| Interpretation | XGBoost gain, summarised by assay family |

*Table 2 — The workflow from Part 1 mapped to this cohort.*

The primary metric is AUC. The secondary metric is sensitivity at 95% specificity, with the threshold chosen from the out-of-fold predictions. AUC answers a ranking question; sensitivity at a fixed specificity answers an operating-point question. Both are reported because they do not always rank the feature sets in the same order.

The numbers below are internal repeated-CV estimates on the discovery cohort. They are intended for relative comparison of feature sets and models, not as a replacement for a held-out or prospective test. The external cohort is not used for model selection here.

## 3. How many features, and which assay family?

![AUC under repeated cross-validation as the number of selected features increases, for each assay family and for combinations](./imgs/multimodal-cfdna-feature-budget.png)

*Figure 1 — AUC under repeated stratified 5-fold cross-validation (two repeats) as the number of selected features increases. Left, each assay family alone. Right, combinations and the full panel. Feature selection is refitted inside every training fold; error bars are the SD across repeats. The full panel improves with more features, but most of the AUC gain is present by about 200 features.*

The feature-budget curve shows how AUC and sensitivity change with the number of selected features. AUC rises from 0.912 at 100 all-family features to 0.926 at 200, 0.933 at 500 and 0.948 when all 3,927 features are used. Most of the ranking gain is present by 200 features, while sensitivity at 95% specificity continues to improve: 0.626 at 200, 0.661 at 500 and 0.755 with all features. The curve uses a univariate selector inside each fold; it is useful for seeing the shape of the trade-off, but it still forces a feature budget.

### A fair comparison: the full feature set of each assay

A cleaner comparison gives each assay or combination all of its features. It answers a different question from the feature-budget curve: what is the ceiling of each assay, and what does the full panel add?

| Group | Features | AUC (95% CI) | Sensitivity at 95% specificity |
|---|---:|---|---:|
| ALL | 3,927 | 0.952 (0.933–0.969) | 0.755 |
| **ME21** | **84** | **0.910 (0.884–0.934)** | **0.546** |
| TMD+ME21+EM | 786 | 0.909 (0.882–0.933) | 0.685 |
| CNA+T_CNA | 3,141 | 0.880 (0.850–0.911) | 0.399 |
| T_CNA | 450 | 0.877 (0.843–0.905) | 0.304 |
| EM | 256 | 0.858 (0.825–0.886) | 0.516 |
| TMD | 446 | 0.750 (0.709–0.791) | 0.267 |
| CNA | 2,691 | 0.742 (0.699–0.783) | 0.234 |

*Table 3 — Full feature set per assay/combination, repeated stratified 5-fold CV (two repeats). Each group uses every feature it has.*

![AUC and sensitivity at 95% specificity for each assay/combination at its full feature set](./imgs/multimodal-cfdna-fair-comparison.png)

*Figure 2 — Full feature set per assay/combination. The dashed line marks ME21. At full size, ME21 ties TMD+ME21+EM on AUC, but the combination has a higher sensitivity at 95% specificity. The full panel is higher on both metrics.*

At full size, ME21 is essentially tied with TMD+ME21+EM on AUC: 0.910 vs 0.909. It is better than CNA+T_CNA (0.880) and the single copy-number families. The full multimodal panel, ALL, is significantly higher at 0.952. At 95% specificity, the combination also has a better operating point: ALL 0.755 and TMD+ME21+EM 0.685 vs ME21 0.546.

| Comparison | Features | ΔAUC | 95% CI | p |
|---|---:|---:|---|---:|
| ALL vs ME21 | 3,927 | +0.042 | +0.017 to +0.069 | <0.001 |
| TMD+ME21+EM vs ME21 | 786 | −0.001 | −0.027 to +0.023 | 0.90 |
| CNA+T_CNA vs ME21 | 3,141 | −0.030 | −0.067 to +0.007 | 0.116 |
| T_CNA vs ME21 | 450 | −0.034 | −0.070 to +0.007 | 0.103 |
| EM vs ME21 | 256 | −0.053 | −0.087 to −0.018 | 0.001 |

*Table 4 — Paired AUC differences against ME21 at full feature sets, bootstrap 95% CI. The Features column is the number of features in the comparison group; the ME21 reference uses its full feature set.*

The full-feature comparison is also effectively the tuned-budget comparison. The family-ablation curve shows that the best k is at or near the full set for every group: CNA 2,691/2,691; T_CNA 450/450; TMD 446/446; ME21 at its full set; CNA+T_CNA 3,141/3,141; ALL 3,927/3,927. The only near-ties are EM (200 vs 256, ΔAUC 0.002) and TMD+ME21+EM (500 vs 786, ΔAUC 0.001). A nested budget search would spend a lot of compute for negligible movement.

### Performance, cost and feature count

The full-feature comparison makes the performance side clear: ALL has the best AUC (0.952) and the best sensitivity at 95% specificity (0.755). ME21 is competitive on AUC (0.910) but lower at the operating point (0.546); TMD+ME21+EM matches ME21 on AUC (0.909) with a better operating point (0.685).

The cost side is different. In this cohort, the features are derived from the same cfDNA sequencing data. Dropping columns from the analysis does not reduce the cost of the assay, the library preparation or the sequencing run. The cost lever is the assay design, not the number of columns in the feature table. That changes the decision:

| Context | Practical choice | Reason |
|---|---|---|
| The full panel is already generated | Keep all features (or a stable subset) | Feature selection does not reduce assay cost; the full panel has the best AUC and operating point |
| Designing a new, cost-constrained assay | Use the smallest assay that meets the required operating point (for example ME21) | The assay, not the selector, is the cost driver |
| High sensitivity at 95% specificity is required | Full panel, or TMD+ME21+EM | ME21 alone is lower at the high-specificity operating point |
| A compact single assay is enough | ME21 (full set) | AUC 0.910 at full size; sensitivity 0.546 at 95% specificity |
| A non-CNA combination with a better operating point | TMD+ME21+EM (786 features) | AUC 0.909; sensitivity 0.685 at 95% specificity |

*Table 5 — Performance, cost and feature count. The table is a structural decision guide; it is not a priced comparison.*

We do not have per-assay cost data here, so this is a structural argument, not a priced comparison. The practical rule is simple: if the full panel is already being run, keep the features that help; if the assay can be redesigned, choose the smallest assay that meets the operating point.

## 4. Does the model library matter?

![Model comparison at 200 selected features from all families](./imgs/multimodal-cfdna-model-comparison.png)

*Figure 3 — Model comparison at 200 selected features from all families. XGBoost, HistGradientBoosting and LightGBM are within noise of each other; ExtraTrees, random forest and logistic regression are lower. Sensitivity at 95% specificity is noisier than AUC, especially for HistGradientBoosting.*

| Model | AUC | Sensitivity at 95% specificity | Paired ΔAUC vs XGBoost |
|---|---:|---:|---:|
| XGBoost | 0.926 ± 0.001 | 0.626 | — |
| HistGradientBoosting | 0.924 ± 0.006 | 0.641 | −0.007 (p = 0.12) |
| LightGBM | 0.923 ± 0.003 | 0.599 | −0.007 (p = 0.18) |
| ExtraTrees | 0.901 ± 0.004 | 0.500 | −0.024 (p = 0.003) |
| RandomForest | 0.894 ± 0.007 | 0.491 | −0.029 (p < 0.001) |
| LogisticRegression | 0.889 ± 0.010 | 0.394 | −0.031 (p = 0.003) |

*Table 6 — Model comparison on all families at k = 200, repeated stratified 5-fold CV (two repeats). The paired column is a bootstrap of the AUC difference against XGBoost on the same out-of-fold samples.*

Under the configurations tested here, the three gradient-boosting libraries are indistinguishable. The difference between XGBoost and LightGBM is −0.007 AUC with a p-value of 0.18; the difference between XGBoost and HistGradientBoosting is the same size with p = 0.12. The simpler models are lower by 0.024–0.031 AUC, which is a modest but more consistent gap.

Two qualifications matter. First, the models use reasonable defaults, not a full hyperparameter search; a tuned LightGBM could close the gap, and a tuned baseline could narrow it too. The comparison asks whether the library changes the result under a fixed, plausible configuration, not whether one library is universally better. Second, sensitivity at 95% specificity is noisier than AUC: HistGradientBoosting reaches 0.641 with a wide interval, and the ordering of the models on that metric is not stable enough to prefer one library.

The practical conclusion is that model choice is not the main lever in this cohort. Feature representation and feature budget are. That is consistent with the feature-budget result and with the small sample size.

## 5. What the model uses

![Share of selected features by assay family for the published panel and for the XGBoost top 20, 50 and 100 features](./imgs/multimodal-cfdna-importance-family.png)

*Figure 4 — Share of selected features by assay family. The published 439-feature panel is dominated by CNA features; the XGBoost top 20 is enriched for T_CNA, ME21 and EM. As more top features are included, the CNA share rises. Univariate selection and multivariate gain answer different questions.*

| Source | CNA | T_CNA | TMD | ME21 | EM |
|---|---:|---:|---:|---:|---:|
| Published 439 | 68% | 15% | 2% | 2% | 13% |
| XGB top 20 | 25% | 55% | 0% | 10% | 10% |
| XGB top 50 | 38% | 40% | 2% | 10% | 10% |
| XGB top 100 | 45% | 37% | 5% | 7% | 6% |

*Table 7 — Share of features by assay family. The published panel was built by the original authors; the XGB rows are gain rankings from a model fitted on the full discovery cohort after univariate selection.*

The published panel and the model's gain ranking emphasize different families. That is expected: a univariate selection procedure and a multivariate gain ranking answer different questions. The published panel is mostly CNA; the top 20 gain features are mostly T_CNA, with ME21 and EM contributing. As the top list grows to 50 and 100, the CNA share rises, because the family has many correlated members and the model can use them in combination.

This is descriptive, not causal. Gain is computed on the full discovery cohort after selection, so it is optimistic relative to a held-out estimate. Correlated features share credit, and a different model or a different selector could reorder the list. The ranking is useful for generating hypotheses about assay design; it is not evidence that a feature is a biomarker. A SHAP analysis or a stability-selection run would be the natural next step.

## 6. Limitations and scope

- **Sample size.** The discovery cohort has 515 samples; the external cohort has 43 cancers. Differences of 0.005–0.01 AUC should not be over-interpreted.
- **Internal validation.** Repeated cross-validation on the discovery cohort is not a clinical validation. The cohort is case–control, not a screening population, and the prevalence differs.
- **Processed features.** The released values are normalised tables, not raw reads. The analysis does not test the sequencing or feature-extraction pipeline.
- **Univariate selector.** A multivariate selector or stability selection could change the exact family ranking.
- **Fixed hyperparameters.** The model comparison is a reasonable-defaults comparison, not a tuned benchmark.
- **No calibration or decision-curve analysis.** The 95% specificity threshold is an evaluation device, not a clinical recommendation. A deployable model would need calibration and a net-benefit analysis.
- **Research use only.** Nothing in this post is a diagnostic claim or a recommendation for clinical use.

## 7. Reproducibility

The benchmark is implemented as a small, self-contained analysis. The [repository](https://github.com/vieomics/solutions/tree/main/cfdna-breast-cancer-multimodal) contains the released feature tables, the scripts and the generated figures:

```bash
pixi install
pixi run blog               # family/top-k ablation and model comparison
pixi run blog-fair          # full-feature assay comparison
pixi run blog-model-paired  # paired model comparisons
pixi run blog-figures       # figures
```

The full benchmark takes roughly 30 minutes on a laptop-class machine; the original benchmark alone is about 15 minutes. Outputs are written to `results/` and `docs/figures/`. The repository also contains the reproduction of the released model; this post reports the benchmark track, which is separate.

The source study is Van et al. (2025), and the released tables are cited in the repository's `data/README.md`.

## 8. What this example demonstrates

The example is a baseline, not a finished test. It shows what the workflow produces on a real cohort:

- a resampling design that keeps feature selection inside the fold;
- a feature-budget curve that separates ranking performance from the operating point;
- assay-family comparisons at each assay’s full feature set;
- a performance–cost–feature decision guide rather than a single “best” panel;
- a model comparison with paired uncertainty rather than a single mean;
- an importance analysis that is described as descriptive, not causal;
- a reproducible path from the released table to the figures.

Those are the parts that transfer to a new dataset. The specific AUC values do not.

:::info
**Have a cfDNA or multi-omic dataset?** Omicslab can run the same workflow on your cohort: data audit, leakage-aware evaluation, feature-budget and assay-family ablation, model comparison, and a reproducible report. [Contact us](/contact) to discuss scope.
:::

## References

- Van TTV, Tran TH, Nguyen THH, et al. Multimodal analysis of cell-free DNA enhances differentiation of early-stage breast cancer from benign lesions and healthy individuals. *BMC Biology* 23, 259 (2025). [doi:10.1186/s12915-025-02371-z](https://doi.org/10.1186/s12915-025-02371-z)
- Chen T, Guestrin C. XGBoost: a scalable tree boosting system. *KDD* 2016. [doi:10.1145/2939672.2939785](https://doi.org/10.1145/2939672.2939785)
- Ke G, Meng Q, Finley T, et al. LightGBM: a highly efficient gradient boosting decision tree. *NeurIPS* 2017. [papers.nips.cc/paper/6907](https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree)
- Pedregosa F, Varoquaux G, Gramfort A, et al. Scikit-learn: machine learning in Python. *JMLR* 12, 2825–2830 (2011). [jmlr.org/papers/v12/pedregosa11a.html](https://jmlr.org/papers/v12/pedregosa11a.html)
- Lundberg SM, Lee SI. A unified approach to interpreting model predictions. *NeurIPS* 2017. [arxiv.org/abs/1705.07874](https://arxiv.org/abs/1705.07874)
