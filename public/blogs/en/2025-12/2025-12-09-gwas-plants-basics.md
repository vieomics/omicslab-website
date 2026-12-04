---
slug: gwas-plants-basics
title: "GWAS in plants: design choices, population structure and how to read a peak"
description: "A concise guide to genome-wide association studies in plants: what panel size and linkage disequilibrium allow, how structure and kinship are controlled, and why a peak is a region rather than a gene."
authors: [vieomics]
tags: [variant-calling, genomics, article]
image: ./imgs/gwas-plants-basics-cover.jpg
---

:::info
Genome-wide association studies in plants look for statistical associations between markers and traits across a panel of accessions or breeding lines. The method is well established, and the most common failures come from design rather than software: too few lines, a trait measured in a single environment, or structure the model does not account for. This note sets out the decisions that determine whether a peak is worth following.
:::

## Design limits what can be found

Power depends on panel size, marker density, allele frequency and heritability. A panel of a few hundred lines can detect loci of large effect; loci explaining a small fraction of variance usually need thousands of individuals.

Association mapping also depends on linkage disequilibrium (LD). A peak is a region of correlated markers, and its width is set by LD, recombination history and the mating system — not by the causal variant. In a selfing species, LD blocks can span megabases, and fine-mapping within a peak is correspondingly harder.

## Structure and kinship

| Control | What it addresses | What it does not fix |
|---|---|---|
| PCA covariates | Broad population structure | Family-level relatedness |
| Kinship matrix (mixed model) | Relatedness among lines | Very fine-scale structure |
| Replication across environments | Environmental noise | Genotype × environment interaction |

*Table 1 — Controls for structure and relatedness, and what each leaves unaddressed.*

Mixed models with a kinship matrix are now the default. They reduce false positives from relatedness, and they also absorb part of the signal when the associated locus itself contributes to kinship — a known source of false negatives in structured panels.

Panels assembled at national level show both sides of this. A panel of 180 Vietnamese rice landraces genotyped with 21,623 SNP markers was used for GWAS of root traits under well-watered conditions (Phung et al., 2016) and later for drought-response and recovery traits (Hoang et al., 2019); in both studies the mixed model with PCA structure and kinship control was run separately on the indica and japonica subpanels, and no association was shared between them.

## Reading a Manhattan plot

A threshold from Bonferroni correction or from permutation is used to control the family-wise error rate. A threshold chosen after looking at the plot controls nothing. One strong peak surrounded by correlated markers is a single signal, not many, and the number of independent tests is often closer to the number of LD blocks than to the number of markers.

A peak seen in one environment and absent in another may reflect genotype × environment interaction, or may be noise. Reporting both results is more informative than reporting the significant one.

![Manhattan plots of a GWAS for drought-response and recovery traits in 180 Vietnamese rice landraces](./imgs/gwas-vietnamese-landraces-manhattan.jpg)

*Figure 1 — Manhattan plots from a GWAS of drought-response and recovery traits in 180 Vietnamese rice landraces genotyped with 21,623 SNP markers, run with a mixed linear model controlling structure (PCA) and kinship, threshold P < 5 × 10⁻⁴. Each panel is one trait: leaf relative water content across four weeks of stress (RWC_T1–T4), its weekly slope (RWC_S1–S4), drought sensitivity score (Score1–4), recovery after rewatering, and relative crop growth rate. The significant markers of a trait cluster into a small number of correlated regions — on chromosome 11 for the water-status traits, for example — rather than forming many independent hits. From [Hoang, Dinh, Nguyen et al. (2019), *Rice* 12:4](https://doi.org/10.1186/s12284-018-0258-6), CC BY 4.0; figure file via [PMC6357217](https://pmc.ncbi.nlm.nih.gov/articles/PMC6357217/), used unchanged.*

## From association to candidate gene

A peak narrows a search interval; it does not identify a gene. Candidate genes come from LD blocks, annotation, expression data and, ultimately, an independent experiment — a mutant, a transgenic line, or a validation panel. In crops, the distance between a published association and a usable marker is often several seasons of phenotyping.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Hoang et al. (2019), *Rice* — [doi:10.1186/s12284-018-0258-6](https://doi.org/10.1186/s12284-018-0258-6)
- Korte & Farlow (2013), *Plant Methods* — [doi:10.1186/1746-4811-9-29](https://doi.org/10.1186/1746-4811-9-29)
- Phung et al. (2016), *BMC Plant Biology* — [doi:10.1186/s12870-016-0747-y](https://doi.org/10.1186/s12870-016-0747-y)
- Tibbs Cortes, Zhang & Yu (2021), *The Plant Genome* — [doi:10.1002/tpg2.20077](https://doi.org/10.1002/tpg2.20077)
- Visscher et al. (2017), *The American Journal of Human Genetics* — [doi:10.1016/j.ajhg.2017.06.005](https://doi.org/10.1016/j.ajhg.2017.06.005)
- Zhou & Stephens (2012), *Nature Genetics* — [doi:10.1038/ng.2310](https://doi.org/10.1038/ng.2310)
