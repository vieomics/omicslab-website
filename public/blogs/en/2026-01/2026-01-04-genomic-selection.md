---
slug: genomic-selection
title: "Genomic selection: predicting breeding values from markers"
description: "What genomic selection estimates, what a training set carries from one population or generation to another, and where prediction accuracy is commonly lost."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/genomic-selection-cover.jpg
---

:::info
Genomic selection predicts the genetic merit of an individual from genome-wide marker data instead of recorded performance. The idea was set out by Meuwissen, Hayes and Goddard in 2001 for dairy cattle breeding, and dairy herds were also where the approach was adopted at scale over the following decade; in crops the same machinery is now applied to yield, disease resistance and quality traits. The central question is not whether the method works, but how much information a given training set carries into the population and generation being selected. This note summarises what determines that in practice.
:::

## From markers to breeding values

The target is a breeding value: the additive genetic merit an individual transmits to its offspring. Most current methods estimate it from a genomic relationship matrix built from markers, or equivalently from marker effects summed across the genome. Genomic BLUP treats marker effects as random and shrinks them uniformly; Bayesian variable-selection models allow a small subset of markers to carry large effects. In the simulations of Meuwissen et al., the Bayesian models recovered major-effect loci more sharply, while GBLUP remained the default choice because it is computationally simple and, on most real datasets, of similar accuracy.

| Model | Assumption about marker effects | Typical use |
|---|---|---|
| RR-BLUP / GBLUP | All markers share one common variance | Routine evaluation on large panels |
| BayesB and related variable-selection models | A small subset of markers carries large effects | Traits with loci of large effect |
| Kernel methods | Relatedness described by a kernel function | Multivariate and genotype × environment settings |

*Table 1 — Common genomic prediction models, and the assumption about marker effects each is built on.*

## What the training set determines

Prediction accuracy depends on the relationship between the training and target populations, on heritability, and on training-population size. The size needed scales with the effective number of chromosome segments that can be distinguished, a point made formal by Daetwyler and colleagues: beyond that number, more markers add little information, while more individuals do. A model trained on one population degrades on another — within related families the loss is modest, across unrelated germplasm it can remove most of the value. Marker effects are also carried across generations with error, so re-estimating them each cycle reflects what the evidence supports rather than an optional refinement.

## Reading a reported accuracy

Published accuracies are not directly comparable. Some are measured on phenotyped individuals included in training; some on held-out relatives of the training set; some on unrelated populations. Validation on relatives partly reflects pedigree information and inflates the figure relative to what a breeder would see on unrelated material. The reference population, the trait and the validation design together determine what a reported number means, and they are the first things to check when comparing methods.

What the model accounts for is part of the validation design. In a genomic evaluation of tagging weight in a striped catfish breeding programme in Vietnam, five-fold cross-validated accuracies for the same trait, marker set and population fell from roughly 0.63 to roughly 0.3 once the common full-sib effect — largely the separate family rearing environment — was included in the model rather than omitted (Vu et al., 2023). The animals and the marker data were the same in both cases; what changed was what the reported accuracy was measuring.

![Accuracy of genomic prediction for tagging weight with and without the common full-sib effect, striped catfish breeding population, Vietnam](./imgs/genomic-prediction-accuracy-catfish.jpg)

*Figure 1 — The same reference population can yield different reported accuracies depending on what the model accounts for. Cross-validated accuracies for tagging weight in a striped catfish (*Pangasianodon hypophthalmus*) breeding population in Vietnam (11,918 phenotyped fish, 560 genotyped with 14,154 SNPs), shown for three prediction methods, before and after the common full-sib effect is included: mean accuracy for ssGBLUP drops from about 0.63 to about 0.3. From [Vu, Phuc, Nguyen & Van Sang (2023), *Frontiers in Genetics* 13:1081246](https://doi.org/10.3389/fgene.2022.1081246), CC BY 4.0; figure file via [PMC9845282](https://pmc.ncbi.nlm.nih.gov/articles/PMC9845282/), used unchanged.*

## In a crop cycle

The practical question in a crop programme is how many years of phenotyping a prediction replaces, given the cycle length and population structure involved. In the plant-breeding literature reviewed by Crossa and colleagues, the most consistent uses have been within-family prediction, early-generation screening of low-heritability traits, and selection where phenotyping is most expensive — drought response, disease scores measured across environments. Where the panel is wide and unrelated, training-set size becomes the binding constraint, and pooling data across programmes is one of the few remedies available.

:::info
**Have your own data?** Omicslab runs plant and agricultural genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Meuwissen, Hayes & Goddard (2001), *Genetics* — [doi:10.1093/genetics/157.4.1819](https://doi.org/10.1093/genetics/157.4.1819)
- VanRaden (2008), *Journal of Dairy Science* — [doi:10.3168/jds.2007-0980](https://doi.org/10.3168/jds.2007-0980)
- de los Campos et al. (2013), *Genetics* — [doi:10.1534/genetics.112.143313](https://doi.org/10.1534/genetics.112.143313)
- Crossa et al. (2017), *Trends in Plant Science* — [doi:10.1016/j.tplants.2017.05.011](https://doi.org/10.1016/j.tplants.2017.05.011)
- Daetwyler, Pong-Wong, Villanueva & Woolliams (2010), *Genetics* — [doi:10.1534/genetics.110.116855](https://doi.org/10.1534/genetics.110.116855)
- Vu, Phuc, Nguyen & Van Sang (2023), *Frontiers in Genetics* — [doi:10.3389/fgene.2022.1081246](https://doi.org/10.3389/fgene.2022.1081246)
