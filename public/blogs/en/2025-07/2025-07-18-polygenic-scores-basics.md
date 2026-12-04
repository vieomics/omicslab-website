---
slug: polygenic-scores-basics
title: "Polygenic scores: what a score does and does not say"
description: "A polygenic score sums many small genetic effects into one number. What that number means, why it transfers poorly across ancestries, and how to report it without overclaiming."
authors: [vieomics]
tags: [clinical-genomics, article]
image: ./imgs/polygenic-scores-basics-cover.jpg
---

:::info
A polygenic score combines many common variants, each with a small estimated effect, into a single number. The score is a summary of genetic liability relative to a reference sample. It is not a diagnosis, it does not give an absolute risk on its own, and its meaning depends on the genome-wide association study it came from and on the population it is applied to.
:::

## How a score is built

The starting point is a genome-wide association study that reports an effect size for each variant, usually a beta per allele for a quantitative trait or a log odds ratio for a binary one. The target sample is genotyped or sequenced, variants are imputed to a reference panel, and the score is the sum of the allele dosages weighted by the published effects.

![Polygenic score construction: risk variants from a GWAS weighted by effect size and summed, then read as a distribution in another cohort](./imgs/polygenic-score-construction.png)

*Figure — Discovery and scoring as one flow: in one cohort, variants below a p-value threshold are taken from a GWAS, weighted by their effect sizes and summed into a score; in another cohort the same score is read as a distribution, with the upper tail labelled high risk. The panel shows construction only — imputation, the choice of LD reference and validation are not drawn, which is why performance still has to be measured in the target sample. Cropped to panel b of Figure 1 from Konuma T, Okada Y (2021), "Statistical genetics and polygenic risk score for precision medicine", *Inflammation and Regeneration* 41:18, [doi:10.1186/s41232-021-00172-9](https://doi.org/10.1186/s41232-021-00172-9); [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); cropped to panel b, otherwise unchanged.*

Between the GWAS and the sum there are choices. Clumping and thresholding keeps variants below a p-value cutoff and prunes those in linkage disequilibrium, so the result depends on the cutoff and the pruning window. Bayesian methods such as LDpred2 and PRS-CS shrink effect sizes using an external LD reference, which usually improves prediction but adds another dependency. The variant set, the method and the LD reference all belong in the report.

## What the number means

A score is usually expressed in standard deviations from the mean of a reference sample, or as a percentile within it. A common summary is the odds ratio per standard deviation, or the variance explained (R²) for a quantitative trait. Both describe the score's behaviour in a group; neither describes an individual's probability of disease.

To move from a score to an absolute risk requires a baseline incidence, an age range and a model that combines the score with other risk factors. Even then the estimate is a population average applied to an individual, with a confidence interval that is often wider than the effect being discussed.

## Where scores travel badly

Prediction is weakest when the target sample differs from the discovery sample. Allele frequencies, linkage disequilibrium patterns and effect sizes all vary between ancestral populations, and a score trained in one group typically loses accuracy in another. This is not a calibration detail: it affects the equity of any clinical use, and it has been argued that current scores could widen existing health disparities if deployed without adjustment. Work on Vietnamese samples illustrates both the gap and the partial remedies: a benchmark of 13 PRS methods for Vietnamese target data found that the best-performing method depended on the target population and that populations were complementary rather than interchangeable, so combining populations helped but did not remove the dependence on the target sample (Pham et al., 2022); a pilot GWAS of type 2 diabetes in 997 Kinh Vietnamese individuals reached its best area under the curve of 0.70 (95% CI 0.62–0.77) with a mix of ancestral summary statistics (Mai et al., 2024).

Other losses are statistical. A GWAS with a modest sample size overestimates the effects of the variants that reached significance, a problem known as the winner's curse. Tuning the score's parameters on the target cohort and then reporting performance on the same cohort inflates the result. Case-control ascertainment and phenotype definitions also differ between studies, so two scores for the same named trait may not be measuring the same thing.

| What the report should state | Why it matters |
|---|---|
| Discovery GWAS ancestry and sample size | Sets the population in which the effects were estimated |
| Variant count and scoring method | Two scores for one trait are not interchangeable |
| Reference population for percentiles | A percentile is meaningless without its comparison group |
| Trait definition and age range | "Risk" for a 40-year-old is not risk for an 80-year-old |
| Uncertainty around the estimate | A point estimate overstates precision |

*Table 1 — The minimum a polygenic score report needs before its number can be read.*

## Reading a score responsibly

Percentiles are often quoted without the reference population, which makes them impossible to interpret. A score at the 90th percentile of a cohort of one ancestry is not the 90th percentile of another. Confidence intervals are similarly important: a score with an R² of 0.05 may have an interval that includes values close to zero.

Language matters as much as the statistics. A score is associated with a trait, or shifts the odds relative to a reference group; it does not determine an outcome. For most common diseases, the polygenic component is one contribution among many.

## Clinical use

Polygenic scores are being introduced into risk prediction for some conditions, usually alongside clinical risk factors rather than instead of them. Reporting standards have been proposed for exactly this reason, and they ask for the information in Table 1 plus a discussion of limitations. For a trait with a strong monogenic component, a polygenic score is not a substitute for variant interpretation; the two answer different questions.

## On the platform

On Omicslab, genotypes for a score are produced by the upstream calling workflow — `nf-core/sarek` for WGS or exome, or an array pipeline for genotyping data — and the score itself is computed by a separate script that takes the GWAS summary statistics and the target genotypes as inputs. The pipeline, its parameters and its containers are documented at [nf-co.re/sarek](https://nf-co.re/sarek). Public score definitions are distributed through the [PGS Catalog](https://www.pgscatalog.org), which records the variant set and the discovery study alongside each score.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Dudbridge (2013), *PLoS Genetics* — [doi:10.1371/journal.pgen.1003348](https://doi.org/10.1371/journal.pgen.1003348)
- Torkamani, Wineinger & Topol (2018), *Nature Reviews Genetics* — [doi:10.1038/s41576-018-0018-x](https://doi.org/10.1038/s41576-018-0018-x)
- Choi, Mak & O'Reilly (2020), *Nature Protocols* — [doi:10.1038/s41596-020-0353-1](https://doi.org/10.1038/s41596-020-0353-1)
- Martin et al. (2019), *Nature Genetics* — [doi:10.1038/s41588-019-0379-x](https://doi.org/10.1038/s41588-019-0379-x)
- Wand et al. (2021), *Nature* — [doi:10.1038/s41586-021-03243-6](https://doi.org/10.1038/s41586-021-03243-6)
- Pham et al. (2022), *Briefings in Bioinformatics* — [doi:10.1093/bib/bbac459](https://doi.org/10.1093/bib/bbac459)
- Mai et al. (2024), *Journal of Cellular and Molecular Medicine* — [doi:10.1111/jcmm.18526](https://doi.org/10.1111/jcmm.18526)
