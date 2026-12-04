---
slug: compositional-data
title: "Compositional data: why relative abundance needs care"
description: "Sequencing counts add up to a fixed total, so a relative abundance is not an independent measurement. The constraint creates spurious correlations and changes what a differential abundance test can mean."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/compositional-data-cover.jpg
---

:::info
Sequencing-based abundance data are compositional: the counts for all features in a sample add up to a fixed total, so a proportion or relative abundance is not an independent measurement. When one taxon or gene rises, the others must fall in relative terms even if their absolute abundance is unchanged. This constraint is a property of the data, not a defect of one normalization method, and it changes which correlations and differences can be interpreted.
:::

## The simplex constraint

Relative abundances lie on a simplex: each value is non-negative and the values sum to a fixed total. Only ratios between features are identified, not their absolute amounts. A correlation between two proportions can therefore be negative even when the underlying absolute abundances are unrelated, because both are divided by the same total. The more the total varies between samples, the more strongly the constraint shapes the observed correlation. This is why a correlation matrix computed directly on relative abundances can suggest ecological relationships that are artefacts of the closure.

![Two panels of stacked bars where every column runs from 0 to 100 percent: the 20 most abundant bacterial phyla in rhizosphere soil and in coffee fruit from three farms, so a larger share for one phylum is a smaller share for the others within the same sample](./imgs/relative-abundance-coffee-closure.jpg)

*Figure 1 — The closure in an actual table: the 20 most abundant phyla in nine rhizosphere-soil samples and nine coffee-fruit samples from three *Coffea canephora* farms in Đăk Đoa, Gia Lai, Vietnam (conventional InOr, transitional TranOr, organic Or), drawn as shares of each sample, so every column is closed to 100% (panels a and b). Within a column, a larger Proteobacteria share (gold) leaves a smaller share for every other phylum; between columns the shares move, and the figure carries no information about how many bacteria were in the soil or on the fruit to begin with. Panels (a) and (b) of [Figure 3 from Le et al. (2026), *Frontiers in Microbiology* 17:1899736](https://doi.org/10.3389/fmicb.2026.1899736), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); image via [PMC13638532](https://pmc.ncbi.nlm.nih.gov/articles/PMC13638532/figure/fig3/), cropped to the two relative-abundance panels and resized to 1300 px wide.*

## Normalization does not remove the constraint

Rarefaction, total-sum scaling and median-of-ratios normalization each change the scale of the data, but none removes the fact that only relative information is present. Rarefaction equalises sampling depth and discards reads; total-sum scaling leaves proportions; median-of-ratios estimates size factors from features assumed to be mostly unchanged, an assumption that can fail during a bloom or a strong treatment. Log-ratio transformations such as the centred log-ratio (CLR) and the isometric log-ratio (ILR) move the data into a space where standard multivariate methods are better behaved, but zeros need an explicit model and the result depends on that choice.

## Spurious correlations and differential abundance

The compositional nature of the data is central to the critique by Gloor et al. (2017): correlations between relative abundances are constrained, and a change in one feature propagates to all others. Differential abundance methods differ in how they address this. ALDEx2 uses Monte Carlo Dirichlet sampling and CLR; ANCOM and ANCOM-BC use log ratios and, in the latter, a bias correction; LinDA models log-transformed counts with a reference. These methods rest on different assumptions and can disagree on the same table. A taxon called by one method and not another is information about robustness, not a nuisance to be averaged away.

Amplicon studies state the choice explicitly. A survey of bacterial communities in the rhizosphere soil and the fruit of *Coffea canephora* on three farms in Đăk Đoa district, Gia Lai, Vietnam — conventional, transitional and organic management, three replicates each — ran differential abundance at the species level with ALDEx2, chosen for exactly the constraint described above, and reported effect sizes with confidence intervals rather than p-values alone because of the small replicate number (Le et al., 2026). How far such methods can disagree has also been measured: Nearing et al. applied 14 differential abundance methods to 38 two-group 16S datasets and found that the tools identified drastically different numbers and sets of significant ASVs, that the outcome depended on pre-processing, and that ALDEx2 and ANCOM-II were the most consistent, with a consensus across methods recommended (Nearing et al., 2022).

## A workable routine

Inspect library depth and the distribution of proportions before choosing a method. Use a ratio-based normalization rather than raw proportions, handle zeros with a stated approach, and use CLR or ILR coordinates for multivariate analysis such as ordination or clustering. Run at least two differential abundance methods with different assumptions and report where they agree. Keep the feature table and the code, and describe the transformation in the methods. If the conclusion depends on the zero-handling step, that dependence belongs in the results.

## What relative data can and cannot say

Relative data can support statements about composition: this taxon forms a larger share of the community in one group than another. They cannot, without additional measurements, support statements about absolute abundance. Establishing absolute changes may require spike-in controls, quantitative PCR, flow cytometry or an independent measure of total biomass. For 16S data, copy-number variation and primer bias add further limits. When total biomass differs between groups, proportions can move while every absolute abundance stays the same, or stay stable while absolute amounts change in parallel.

| Approach | What it does | Main caveat |
|---|---|---|
| Rarefaction | Equalises sampling depth | Discards reads; data remain compositional |
| Total-sum scaling | Divides counts by library size | Proportions remain constrained |
| Median-of-ratios | Estimates size factors from mostly unchanged features | The assumption can fail |
| CLR | Log ratio to the geometric mean | Zeros need a model |
| ILR / ANCOM-BC | Log-ratio coordinates or bias correction | Model assumptions differ |

*Table 1 — Common ways of handling sequencing abundance data and the limitation each one leaves in place.*

## Practice

The simulation keeps every absolute abundance under control, so what each transformation reports can be checked against the truth. Group B doubles taxon 1 in absolute terms; group C doubles every taxon — more biomass, no biology.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run compositional   # or: python bin/compositional.py
```

Expected output:

```text
taxon   prop_A  prop_B  prop_C    clr_A   clr_B   clr_C
t1        0.250   0.401   0.252     0.001  0.522  0.008
t2        0.249   0.201   0.249    -0.002 -0.168 -0.005
t3        0.251   0.199   0.251     0.004 -0.176  0.004
t4        0.249   0.199   0.248    -0.002 -0.178 -0.006

CLR gap A->B, t1-t2: 0.686 (expected ln 2 = 0.693)
CLR gap A->B, t2-t3: 0.014 (expected 0.000, unchanged pair)
prop gap A->B, t2-t3: -0.048 (proportions move although t2 and t3 did not change)
```

- Taxon 1 is the only one that changed in absolute terms in group B, and both views agree on that: its proportion rises and its CLR rises.
- Taxa 2–4 did not change at all, yet their proportions fall from 0.25 to 0.20 — the closure forces them down when taxon 1 takes a larger share.
- The CLR gap for the unchanged pair (t2–t3) is 0.014, close to 0: ratios between unchanged taxa are preserved, proportions are not.
- Group C doubled every taxon and no method sees it: proportions and CLR are both flat from A to C. Relative data cannot report absolute change.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## On the platform

The `nf-core/ampliseq` pipeline ([nf-co.re/ampliseq](https://nf-co.re/ampliseq)) produces amplicon sequence variant tables and taxonomic assignments from 16S or ITS data. The compositional analysis that follows is a separate decision: the pipeline supplies the table, not the interpretation.

:::info
**Planning a study?** Omicslab helps with design, power and analysis on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Aitchison, J. (1982). The statistical analysis of compositional data. *Journal of the Royal Statistical Society: Series B*, 44, 139–177. https://doi.org/10.1111/j.2517-6161.1982.tb01195.x
2. Gloor, G. B., Macklaim, J. M., Pawlowsky-Glahn, V. & Egozcue, J. J. (2017). Microbiome datasets are compositional: and this is not optional. *Frontiers in Microbiology*, 8, 2224. https://doi.org/10.3389/fmicb.2017.02224
3. Fernandes, A. D. et al. (2014). Unifying the analysis of high-throughput sequencing datasets: characterizing RNA-seq, 16S rRNA gene sequencing and selective growth experiments by compositional data analysis. *Microbiome*, 2, 15. https://doi.org/10.1186/2049-2618-2-15
4. Lin, H. & Peddada, S. D. (2020). Analysis of compositions of microbiomes with bias correction. *Nature Communications*, 11, 3514. https://doi.org/10.1038/s41467-020-17041-7
5. Quinn, T. P., Erb, I., Gloor, G. & Notredame, C. (2019). A field guide for the compositional analysis of any-omics data. *GigaScience*, 8, giz107. https://doi.org/10.1093/gigascience/giz107
6. Nearing, J. T. et al. (2022). Microbiome differential abundance methods produce different results across 38 datasets. *Nature Communications*, 13, 342. https://doi.org/10.1038/s41467-022-28034-z
7. Le, C. T.-M. et al. (2026). Rhizosphere and fruit microbiome variation across *Coffea canephora* farms representing conventional, transitional, and organic management. *Frontiers in Microbiology*, 17, 1899736. https://doi.org/10.3389/fmicb.2026.1899736

- Cover image: [Box of Marbles](https://commons.wikimedia.org/wiki/File:Box_of_Marbles.jpg) — Saral Shots, Wikimedia Commons, CC0
