---
slug: batch-effects-rna-seq
title: "Batch effects in RNA-seq: check them before you model them"
description: "A batch is any group of samples processed together. When it coincides with the groups under comparison, its effect cannot be separated from the biology. How to look for batch structure, design around it, and correct it."
authors: [vieomics]
tags: [genomics, statistics, article]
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

![Four PCA panels of the same RNA-seq samples before and after batch adjustment, coloured by batch and shaped by treatment group, with boxplots of explained variation alongside](./imgs/batch-pca-combatseq.jpg)

*Figure 1 — Before and after correction. The same pathway-activation RNA-seq samples, from three processing batches, projected on the first two principal components: points are coloured by batch and shaped by treatment group. In the unadjusted data (top) the three batches occupy separate regions of the plot, and PC1 alone carries 85.4% of the variance; the two middle panels show the same data after RUV-Seq and the original ComBat. After ComBat-seq (bottom) the batch separation is reduced — PC1 falls from 85.4% to 49.3% — but the batches are not fully mixed. The design is not balanced — each treated condition appears in only one batch — so the authors use the control samples as the check that the correction behaved, rather than claiming the treated groups are fully separated. The right column shows the share of variance explained by condition and batch before and after adjustment, where the batch component is greatly reduced. Figure 4 from [Zhang, Parmigiani & Johnson (2020), *NAR Genomics and Bioinformatics* 2:lqaa078](https://doi.org/10.1093/nargab/lqaa078), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); image via [PMC7518324](https://pmc.ncbi.nlm.nih.gov/articles/PMC7518324/), resized to 1400 px wide, otherwise unchanged.*

## Practice

The simulation builds a 6-gene × 8-sample table: a +1.5 shift in batch B on every gene, a treatment effect on 3 of the 6 genes, and treatment balanced across batches. PC1 is computed by power iteration on the sample covariance, and the gaps are differences in mean PC1 score.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run batch-effects-rna   # or: python bin/batch_effects_rna.py
```

Expected output:

```text
before: batch gap=8.18  group gap=3.65
after: batch gap=0.00  group gap=3.33
```

- Before correction, PC1 tracks the batch: the between-batch gap (8.18) is more than twice the between-group gap (3.65). This is the "PC1 separates batches, groups mixed" pattern from Table 1, and it is the thing to investigate first.
- The treatment effect is balanced across batches, so it survives correction: after centering each gene per batch, the batch gap is 0.00 and the group gap is essentially unchanged (3.33).
- Had all treated samples sat in batch B, centering would have removed the group signal too — `batch_correction.py` shows that case explicitly.
- The shift here is a constant offset per gene, which is what a model term `~ batch + condition` absorbs; the counts themselves stay untouched.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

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
