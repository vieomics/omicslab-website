---
slug: batch-correction-methods
title: "Batch correction: what ComBat and friends remove"
description: "ComBat and related methods remove additive and multiplicative shifts that follow processing groups. They cannot remove a group effect that is confounded with a batch, and over-correction can erase biology."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/batch-correction-methods-cover.jpg
---

:::info
Batch correction methods estimate and remove shifts that follow processing groups rather than biology. ComBat, the most cited of them, models additive and multiplicative batch effects and shrinks each batch estimate toward the overall mean. What these methods remove is a statistical pattern; whether that pattern is technical or biological depends on the design, and no algorithm can recover a group effect that is perfectly confounded with a batch.
:::

## What correction can and cannot remove

Correction methods target additive shifts in the mean, multiplicative shifts in the scale, and in some implementations batch-specific variance. They assume that the batches overlap in the biological groups being compared, so that the batch effect can be estimated separately from the group effect. They cannot remove a group effect that coincides with a batch, and they do not remove biological variation within a batch. An interaction between batch and condition is also not recoverable without replication of the groups across batches. Correction changes the data, so the method and its parameters belong in the methods section.

## ComBat, in one paragraph

ComBat standardises each feature within each batch, estimates batch-specific location and scale parameters, and applies an empirical Bayes step that shrinks those estimates toward the overall mean (Johnson et al., 2007). Biological covariates supplied in the design are preserved during the adjustment. The parametric version assumes a normal model for the batch parameters; the non-parametric version relaxes that assumption. A reference-batch option is useful when one batch is a natural baseline. The method needs enough samples per batch to estimate the parameters, and it assumes that batches are comparable enough for the shrinkage to be meaningful.

## Counts, single cells and other data

ComBat was designed for microarray expression, and applying it directly to counts is questionable. ComBat-seq models counts with a negative binomial distribution and returns adjusted counts that can be used in downstream differential expression (Zhang et al., 2020). `limma::removeBatchEffect` is widely used for visualisation and clustering, but the limma documentation advises against using its output for testing. RUV estimates unwanted factors from control features, and SVA estimates latent factors from the data itself. Single-cell methods such as Harmony and fastMNN align cells in a reduced space and address a related but not identical problem; integration can mix distinct populations if the biology is not protected.

## Guarding against overcorrection

Compare principal components before and after correction, coloured by batch and by group. If the group signal disappears along with the batch signal, the correction may have removed biology. Negative control features, known markers and held-out samples provide external checks. When batch is not confounded with group, including it as a term in the model is usually preferable to pre-correcting the matrix, because the test then uses the original count distribution. A sensitivity analysis with and without correction shows whether the main conclusion depends on the adjustment.

## A defensible workflow

Record batch metadata at the bench and carry it into the sample sheet. Inspect the data before correcting, include batch in the model when the design allows, and reserve matrix correction for exploration, clustering or integration. Evaluate the corrected matrix against negative controls and known biology, report the method, version, covariates and parameters, and deposit the raw counts alongside the corrected matrix. A corrected matrix is a derived product, not a replacement for the primary data.

| Method | Typical data | Removes | Main caution |
|---|---|---|---|
| ComBat | Microarray or log expression | Additive and multiplicative batch shifts | Confounded batches |
| ComBat-seq | RNA-seq counts | Batch shifts on counts | Model assumptions |
| limma removeBatchEffect | Log expression | Batch means | Not for downstream tests |
| RUV | Data with control features | Unwanted factors | Choice of controls |
| Harmony / fastMNN | Single-cell embeddings | Batch structure | Integration can mix biology |

*Table 1 — Batch correction methods, the data they are usually applied to, and the main limitation of each.*

## Practice

Batch B carries a +1.0 shift and the true treatment effect is 1.0. Three designs — balanced, imbalanced, fully confounded — show what batch centering removes, and what it removes by mistake.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run batch-correction   # or: python bin/batch_correction.py
```

Expected output:

```text
true effect = 1.00, batch-B shift = +1.00 (* treated concentrated in batch B)
design                               naive   centered
balanced   (8c+8t in each batch)        1.16      1.16
imbalanced (batch B: 4c+12t)*           1.52      0.75
confounded (batch B: treated only)      2.14      0.00
```

- Balanced design: naive and centered estimates agree and sit near the truth — when groups overlap across batches, the shift affects both groups equally.
- Imbalanced design: the naive estimate is biased upward (1.52), and centering moves it back toward 1.0, but only partway (0.75).
- Confounded design: the naive estimate doubles (2.14); after centering, the effect is gone (0.00) — the correction removed the group signal along with the batch shift.
- The gradient from 1.16 to 0.00 is the over-correction risk from the post: the more the treated samples concentrate in one batch, the more centering eats into the biology.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## On the platform

`nf-core/differentialabundance` ([nf-co.re/differentialabundance](https://nf-co.re/differentialabundance)) can include a batch column in the design formula, so the batch effect is modelled rather than pre-removed. For single-cell data, `nf-core/scrnaseq` produces count matrices; integration and correction are downstream steps with their own assumptions.

:::info
**Planning a study?** Omicslab helps with design, power and analysis on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Johnson, W. E., Li, C. & Rabinovic, A. (2007). Adjusting batch effects in microarray expression data using empirical Bayes methods. *Biostatistics*, 8, 118–127. https://doi.org/10.1093/biostatistics/kxj037
2. Zhang, Y., Parmigiani, G. & Johnson, W. E. (2020). ComBat-seq: batch effect adjustment for RNA-seq count data. *NAR Genomics and Bioinformatics*, 2, lqaa078. https://doi.org/10.1093/nargab/lqaa078
3. Leek, J. T. et al. (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
4. Gagnon-Bartsch, J. A. & Speed, T. P. (2012). Using control genes to correct for unwanted variation in microarray data. *Biostatistics*, 13, 539–552. https://doi.org/10.1093/biostatistics/kxr031
5. Korsunsky, I. et al. (2019). Fast, sensitive and accurate integration of single-cell data with Harmony. *Nature Methods*, 16, 1289–1296. https://doi.org/10.1038/s41592-019-0619-0

- Cover image: [384 Well Plate](https://commons.wikimedia.org/wiki/File:384_Well_Plate_(NIH_BioArt_5).png) — Ryan Kissinger, NIAID BioArt, Wikimedia Commons, Public domain
