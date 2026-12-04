---
slug: multiple-testing-correction
title: "Multiple testing in genomics: FDR and its assumptions"
description: "A genomics study tests thousands of features at once. Controlling the false discovery rate is not one procedure but a set of assumptions about dependence, and those assumptions shape what a q-value means."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/multiple-testing-correction-cover.jpg
---

:::info
An RNA-seq differential expression analysis commonly tests 20,000 genes or more, and a metagenomic or genome-wide association study can test millions of features. At a nominal threshold of 0.05, one in twenty null tests is expected to pass by chance, so raw p-values cannot be read one at a time. False discovery rate (FDR) procedures reorganise the problem: instead of controlling the chance of any false positive, they control the expected share of false positives among the features called significant. That share is only as trustworthy as the dependence structure the procedure assumes.
:::

## Why the number of tests changes the question

With one test, a p-value below 0.05 has a familiar interpretation. With 20,000 tests, the same threshold is expected to produce about 1,000 positive results when no gene differs. Family-wise error rate (FWER) procedures such as Bonferroni and Holm control the probability of even one false positive; they are valid under any dependence but become severe as the number of tests grows. FDR procedures accept a small proportion of false positives in exchange for more power, which suits exploratory screens whose candidates will be followed up in a second experiment.

## What Benjamini–Hochberg assumes

The Benjamini–Hochberg (BH) procedure sorts the p-values and compares the i-th smallest to (i/m)q. It controls the FDR when the tests are independent or positively dependent, a condition known as positive regression dependence on a subset. Under arbitrary dependence the guarantee does not hold, and the Benjamini–Yekutieli correction restores it at the cost of power. Storey's q-value framework estimates the proportion of true nulls and reports, for each feature, the smallest FDR at which it would be called.

## Reading a q-value

A q-value of 0.05 does not mean that a particular gene has a 5% chance of being wrong. It means that, across the set of features called at that threshold, about 5% are expected to be false discoveries. The value depends on the threshold and on the other tests in the family, so it can change when the feature set changes. Statistical significance also says nothing about effect size: a gene with a q-value of 0.001 and a fold change of 1.05 may be precisely estimated and biologically unimportant.

## Where the assumptions strain

Genomic tests are rarely independent. Co-expressed genes, linkage disequilibrium and microbial co-occurrence create dependence that BH may not fully describe. Filtering low-count features changes the null distribution, and discrete counts with small samples make p-values less uniform than the theory assumes. Permutation-based FDR, dependence-aware corrections and covariate-weighted procedures such as IHW offer alternatives, but each adds assumptions of its own. The practical response is to report the method, the number of tests and a sensitivity analysis rather than to treat one threshold as definitive.

## A practical sequence

Filter features for a reason that does not use the group comparison, such as minimum counts in a minimum number of samples. Inspect the p-value histogram: a well-specified model with real effects gives a roughly uniform distribution with a spike near zero, while a histogram concentrated at small values can indicate model misspecification. Choose a correction that matches the dependence structure, report effect sizes with confidence intervals, and check whether the main conclusions survive at q = 0.05 and q = 0.10.

| Procedure | Controls | Key assumption | Reasonable default |
|---|---|---|---|
| Bonferroni | FWER | Any dependence; conservative | Few tests, strong error control |
| Holm | FWER | Any dependence | Small family of tests |
| Benjamini–Hochberg | FDR | Independence or positive dependence | Large genomics screens |
| Benjamini–Yekutieli | FDR | Arbitrary dependence; conservative | Strong dependence, few discoveries |
| Storey q-value | FDR | Estimated null proportion | Many true effects expected |

*Table 1 — Common multiple-testing procedures, the error rate each controls, and the conditions under which each is usually chosen.*

## Practice

The two simulations are small enough to read and deterministic, so the numbers in the post can be traced line by line. `fdr.py` runs 1,000 tests and applies Benjamini–Hochberg; `power.py` repeats a two-group test at several sample sizes.

![Workflow: simulated tests, correction, false-discovery and power](./imgs/stats-workflow.svg)

*Figure — Two scripts, two questions: how many hits survive correction, and how many samples are needed to see one.*

Run them:

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/fdr.py > results/fdr.txt
python bin/power.py > results/power.txt
```

Expected `fdr.txt`:

```text
tests=1000 true_effects=100
raw_significant=149 raw_false=49 raw_fdp=0.329
bh_significant=103 bh_false=6 bh_fdp=0.058
true_positive_rate_bh=0.970
```

Expected `power.txt` starts at `3  0.134` and reaches `30  0.470`. The second number is the useful one: at Cohen's d = 0.5, 30 per group still gives under 50% power — the figure that changes study design more often than the FDR correction does.

The p-value in `power.py` uses a normal approximation and the README says so; swap in a t distribution before using it for a real calculation.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## On the platform

The `nf-core/differentialabundance` pipeline ([nf-co.re/differentialabundance](https://nf-co.re/differentialabundance)) reports adjusted p-values from DESeq2 or limma and carries the design formula through the sample sheet. The correction method and threshold remain analysis decisions that should be stated in the methods.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Planning a study?** Omicslab helps with design, power and analysis on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Benjamini, Y. & Hochberg, Y. (1995). Controlling the false discovery rate: a practical and powerful approach to multiple testing. *Journal of the Royal Statistical Society: Series B*, 57, 289–300. https://doi.org/10.1111/j.2517-6161.1995.tb02031.x
2. Benjamini, Y. & Yekutieli, D. (2001). The control of the false discovery rate in multiple testing under dependency. *Annals of Statistics*, 29, 1165–1188. https://doi.org/10.1214/aos/1013699998
3. Storey, J. D. (2002). A direct approach to false discovery rates. *Journal of the Royal Statistical Society: Series B*, 64, 479–498. https://doi.org/10.1111/1467-9868.00346
4. Ignatiadis, N., Klaus, B., Zaugg, J. B. & Huber, W. (2016). Data-driven hypothesis weighting increases detection power in genome-scale multiple testing. *Nature Methods*, 13, 577–580. https://doi.org/10.1038/nmeth.3885

- Cover image: [Generic Data Volcano Plot Graph](https://commons.wikimedia.org/wiki/File:Generic_Data_Volcano_Plot_Graph_(NIH_BioArt_637_-_663194).png) — Austin J. Athman, NIAID BioArt, Wikimedia Commons, Public domain
