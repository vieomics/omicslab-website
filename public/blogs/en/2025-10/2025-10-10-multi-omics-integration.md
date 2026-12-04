---
slug: multi-omics-integration
title: "Integrating multi-omics layers: strategies and pitfalls"
description: "Integrating transcriptomics, proteomics, metabolomics and other layers adds signal but also adds ways to go wrong. A short guide to the main integration strategies and the pitfalls that recur across projects."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/multi-omics-integration-cover.jpg
---

:::info
Measuring several omics layers on the same samples raises an obvious question: how should the layers be combined? The question has no single answer, because integration can mean looking for shared patterns, mapping one layer onto another, or pooling conclusions from separate analyses. Each of these is a different claim about the data, and each fails in a characteristic way. This post outlines the main strategies and the pitfalls that recur when they are applied.
:::

## What the layers share — and do not

Transcriptomics, proteomics and metabolomics measure related but different objects, with different noise structure and different missingness. mRNA abundance is a proxy for translation, protein abundance for the measured pool, and metabolite intensity for a state that changes on seconds to minutes. Correlations between layers are therefore real but partial: in many datasets, mRNA explains only a modest part of protein variation, and metabolite levels depend on fluxes that no single layer measures (Karczewski & Snyder, 2018). Latent-variable frameworks make this explicit by separating variation shared across layers from variation specific to one layer (Argelaguet et al., 2020), which is usually the more honest starting point than assuming concordance.

![MOFA+ framework: multiple omics views measured on samples in several groups are decomposed into latent factors and per-view weights, followed by variance decomposition, weight inspection and visualisation](./imgs/mofa2-factor-framework-fig1.jpg)

*Figure 1 — What a latent-variable model reports for several layers. The input is a set of matrices — views, measured on the same samples, optionally in several groups — and the model decomposes them into a small number of latent factors plus per-view weights, so the variation shared across layers and the variation specific to one layer are estimated separately (a); the factors are then inspected by variance decomposition, feature weights and visualisation before any downstream analysis (b). The paper presents the framework for single-cell data, but this is the multi-block family in the table below, and this factor structure is what "factors shared between layers" refers to for bulk layers. From Fig. 1 of Argelaguet et al. (2020), [Genome Biology 21:111](https://doi.org/10.1186/s13059-020-02015-1), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); figure file via [PMC7212577](https://pmc.ncbi.nlm.nih.gov/articles/PMC7212577/figure/Fig1/); unchanged.*

## Three families of strategies

The families differ in when the layers meet. Early integration concatenates normalised blocks into one matrix and applies standard methods; it is simple but lets the block with many more variables dominate the result. Multi-block methods model the blocks jointly: multi-omics factor analysis extracts factors shared between layers, and methods such as DIABLO select features from several blocks that jointly discriminate groups (Rohart et al., 2017; Meng et al., 2016). Late integration analyses each layer separately and merges the results, at the level of pathways or significant lists; it survives small intersections of samples but can miss signals that no single layer shows alone.

| Strategy | How it works | Main risk |
|---|---|---|
| Early integration (concatenate) | Join normalised blocks into one matrix | The block with more variables dominates the result |
| Multi-block or latent-variable models | Model shared and layer-specific variation jointly | Factors read as biology before they are validated |
| Late integration (combine results) | Analyse each layer, merge conclusions | Signals present only in combination are missed |

*Table 1 — Three integration strategies and the failure mode typical of each.*

## Pitfalls that recur

Four appear in most accounts. First, the sample size that matters is the number of samples measured in every layer, which is usually smaller than any single-layer cohort; models fitted on the intersection can be unstable. Second, scale imbalance: variables with more features or larger ranges dominate distance- and variance-based methods unless blocks are rescaled, and the rescaling itself is a judgement. Third, batch effects differ per layer — an instrument run, a reagent lot, a sequencing lane — so a shared "factor" can reflect a technical process rather than biology; the adjustment that works for one layer may be wrong for another. Fourth, interpretation: a correlation between layers supports, but does not establish, a regulatory relation, and annotation mismatches between layers (gene identifiers, protein isoforms, unnamed metabolites) quietly drop or distort the pairs being compared.

None of these pitfalls argues against integration. In practice the order that holds up is: harmonise metadata and samples first, normalise and inspect each layer separately, estimate batch structure per layer, then choose the integration strategy that matches the question, and report which parts of the result depend on that choice.

:::info
**Planning a multi-omics study?** Omicslab runs and integrates omics layers on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Karczewski, K. J. & Snyder, M. P. (2018). Integrative omics for health and disease. *Nature Reviews Genetics*, 19, 299–310. https://doi.org/10.1038/nrg.2018.4
2. Meng, C. et al. (2016). Dimension reduction techniques for the integrative analysis of multi-omics data. *Briefings in Bioinformatics*, 17, 628–641. https://doi.org/10.1093/bib/bbv108
3. Rohart, F. et al. (2017). mixOmics: an R package for 'omics feature selection and multiple data integration. *PLoS Computational Biology*, 13, e1005752. https://doi.org/10.1371/journal.pcbi.1005752
4. Argelaguet, R. et al. (2020). MOFA+: a statistical framework for comprehensive integration of multi-modal single-cell data. *Genome Biology*, 21, 111. https://doi.org/10.1186/s13059-020-02015-1

- Cover image: [Gene Chip (NIH BioArt 669)](https://commons.wikimedia.org/wiki/File:Gene_Chip_(NIH_BioArt_669).png) — NIAID/Ryan Kissinger, Wikimedia Commons, Public domain
