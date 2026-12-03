---
slug: batch-effects-rna-seq
title: "Batch effects in RNA-seq: check them before you model them"
description: "A batch is any group of samples processed together. When it coincides with the groups under comparison, its effect cannot be separated from the biology. How to look for batch structure, design around it, and correct it."
authors: [vieomics]
tags: [rna-seq, batch-effects, statistics, article]
image: ./imgs/batch-effects-rna-seq-cover.jpg
---

:::info
A batch is a group of samples processed together: the same library preparation day, sequencing run, operator or RNA extraction kit lot. If a batch coincides with the groups being compared, its effect is not separable from the effect of interest, and correction does not recover it. Looking for batch structure before fitting a model is cheaper than explaining, later, why a result does not replicate.
:::

## What a batch can do

Batch effects are shifts in measured expression that follow the processing group, not the biology. In a review of high-throughput studies, they were described as widespread, capable of producing both false positives and false negatives, and often larger than the biological effect being studied (Leek et al., 2010).

## How to look for it

The standard check is a principal component analysis on transformed counts, with points coloured twice — once by batch and once by group. If the first component separates batches rather than conditions, that is worth investigating first. Hierarchical clustering gives a second view, and correlating components with recorded covariates shows which technical variable carries the structure. When no covariates were recorded, surrogate variable approaches can estimate components that explain heterogeneity (Leek & Storey, 2007), but they are only useful if the design is not fully confounded.

## Design comes first

The cheapest correction is a design in which batches are spread across groups: each group processed on more than one day, or plates arranged so that no plate holds one condition only. Metadata should be recorded at the bench — extraction date, library kit, run and lane, operator, RIN — because a variable that was never recorded cannot be tested or modelled. A design in which group and batch are identical is not a modelling problem; it is an experiment to repeat.

## Correcting, and when not to

Including batch as a term in the model, for example `~ batch + condition`, estimates the condition effect while allowing for a batch shift, and leaves the counts untouched. Pre-correction with ComBat or ComBat-seq adjusts the matrix itself; ComBat-seq models counts rather than log-expression, which suits RNA-seq better than the original array method (Johnson et al., 2007; Zhang et al., 2020). Pre-correction is useful for exploration and clustering, but adjusting counts before a test can distort dispersion estimates. Either way, report the batch structure and the correction in the methods.

| Observation | Likely reading |
|---|---|
| PC1 separates batches, groups mixed | Technical structure, correctable in the model |
| PC1 separates groups, one batch per group | Confounded design, not correctable |
| No structure in PCA, but samples disagree in QC | Check RNA quality and library metrics first |

*Table 1 — Three patterns and what they suggest before any correction is applied.*

## On the platform

The sample sheet that drives `nf-core/rnaseq` ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)) is also the natural place to carry batch columns, so grouping and batch assignment travel with the data into the differential expression step rather than being reconstructed afterwards.

:::info
**Have your own data?** Omicslab runs RNA-seq analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

1. Leek, J. T. et al. (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
2. Johnson, W. E., Li, C. & Rabinovic, A. (2007). Adjusting batch effects in microarray expression data using empirical Bayes methods. *Biostatistics*, 8, 118–127. https://doi.org/10.1093/biostatistics/kxj037
3. Leek, J. T. & Storey, J. D. (2007). Capturing heterogeneity in gene expression studies by surrogate variable analysis. *PLoS Genetics*, 3, e161. https://doi.org/10.1371/journal.pgen.0030161
4. Zhang, Y., Parmigiani, G. & Johnson, W. E. (2020). ComBat-seq: batch effect adjustment for RNA-seq count data. *NAR Genomics and Bioinformatics*, 2, lqaa078. https://doi.org/10.1093/nargab/lqaa078

- Cover image: [Agar plates](https://commons.wikimedia.org/wiki/File:Agar_plates.jpg) — Bill Branson, National Cancer Institute, Wikimedia Commons, Public domain
