---
slug: differential-expression-basics
title: "Differential expression: design, replicates and reading the result"
description: "A differential expression test compares the difference between groups with the variation within them. Why the design matters more than the software, how many replicates are worth running, and how to read the output table."
authors: [vieomics]
tags: [genomics, statistics, article]
image: ./imgs/differential-expression-basics-cover.jpg
---

:::info
A differential expression test asks whether the difference in counts between two groups is larger than the variation within them. The answer depends more on the design — how samples were assigned, how many replicates were run, what else differs between groups — than on the software. DESeq2 and edgeR implement related negative binomial models, and their output is only as interpretable as the design.
:::

## What the test compares

Counts are modelled with a negative binomial distribution whose variance has two parts: Poisson counting noise and a dispersion term estimated from the replicates. The test compares the observed group difference against that dispersion, after library size is accounted for by size factors (Love et al., 2014; Robinson et al., 2010). With few replicates the dispersion estimate is unstable, which is why both tools borrow information across genes; the result therefore depends on the whole dataset, not on one gene at a time.

## Replicates and power

Three replicates per group are common, and often insufficient for modest effects. A systematic comparison found that at least six replicates per group were needed to detect a two-fold change reliably with the tools tested, and that the tool mattered less than the number of replicates (Schurch et al., 2016). More sequencing depth is a poor substitute: it sharpens the counts without adding biological variation, so it reduces technical noise and leaves the biological noise untouched.

## Choices that change the list

Four settings move genes in and out of the significant set: multiple-testing correction, independent filtering, fold-change shrinkage and the test itself. Shrinkage replaces the noisy fold change of low-count genes with an estimate pulled toward zero, changing the ranking but not the underlying test (Zhu et al., 2019). A likelihood-ratio test answers a different question from a Wald test — a model comparison rather than a single coefficient — and the two should not be mixed in one table.

![Two MA plots of the same comparison: mean expression on the x axis and log2 fold change on the y axis, dashed threshold lines at plus and minus one, and genes with adjusted p below 0.1 marked in red](./imgs/de-ma-plot-thresholds.png)

*Figure 1 — The threshold is part of the hypothesis. Both panels show the same ten-versus-eleven-sample comparison of two mouse strains (the Bottomly et al. dataset): mean expression on the x axis, estimated log2 fold change on the y axis, dashed lines at ±1, and genes with adjusted p < 0.1 in red. In (A) the test asks whether |log2 fold change| > 1, so the red genes lie outside the dashed band; in (B) it asks whether |log2 fold change| < 1, and the highlighted set moves inside it — the same data, a different question and a different list. Figure 4 from [Love, Huber & Anders (2014), *Genome Biology* 15:550](https://doi.org/10.1186/s13059-014-0550-8), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); image via [PMC4302049](https://pmc.ncbi.nlm.nih.gov/articles/PMC4302049/), extracted from the article PDF, no crop, 1181 px wide.*

## Reading a result table

Read `baseMean` first: a large fold change on a gene with a mean of five counts is not the same evidence as that change on a mean of five hundred. Then read the adjusted p-value, not the raw one, and treat the fold change as an estimate with an interval, not a fixed number. Finally, separate genes tested and found not significant from genes filtered out before testing; they are not the same claim.

| Column | What it tells you | Common misreading |
|---|---|---|
| `baseMean` | Mean normalised count | Treated as expression level |
| `log2FoldChange` | Estimated effect size | Read as an exact ratio |
| `padj` | FDR-adjusted p-value | Read as probability the gene is unchanged |

*Table 1 — Three columns that carry most of the interpretation.*

## On the platform

Counts from `nf-core/rnaseq` ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)) can go straight into a differential expression step, and the pipeline's sample sheet defines the groups. Keeping the design in one file, rather than in a script and a separate note, is what makes it reproducible.

:::info
**Have your own data?** Omicslab runs RNA-seq analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

1. Love, M. I., Huber, W. & Anders, S. (2014). Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2. *Genome Biology*, 15, 550. https://doi.org/10.1186/s13059-014-0550-8
2. Robinson, M. D., McCarthy, D. J. & Smyth, G. K. (2010). edgeR: a Bioconductor package for differential expression analysis of digital gene expression data. *Bioinformatics*, 26, 139–140. https://doi.org/10.1093/bioinformatics/btp616
3. Schurch, N. J. et al. (2016). How many biological replicates are needed in an RNA-seq experiment and which differential expression tool should you use? *RNA*, 22, 839–851. https://doi.org/10.1261/rna.053959.115
4. Zhu, A., Ibrahim, J. G. & Love, M. I. (2019). Heavy-tailed prior distributions for sequence count data: removing the noise and preserving large differences. *Bioinformatics*, 35, 2084–2092. https://doi.org/10.1093/bioinformatics/bty895

- Cover image: [A cell culture plate with induced pluripotent stem cells](https://commons.wikimedia.org/wiki/File:A_cell_culture_plate_with_induced_pluripotent_stem_cells_(46291373491).jpg) — Daniel Soñé Photography / NCATS, Wikimedia Commons, Public domain
