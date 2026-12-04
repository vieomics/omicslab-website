---
slug: driver-vs-passenger
title: "Driver and passenger mutations: how the distinction is made"
description: "How sequencing studies separate driver mutations from passengers, why different statistical models return different driver lists, and what a driver label does and does not tell you."
authors: [vieomics]
tags: [cancer-genomics, article]
image: ./imgs/driver-vs-passenger-cover.jpg
---

:::info
A tumour sequenced against matched normal tissue typically carries tens of thousands of somatic mutations. Most of them are thought to be passengers — side effects of the mutational process, without a direct role in the cancer phenotype. A minority are inferred to be drivers: mutations under positive selection that contribute to tumour growth. This post describes how that inference is made from sequencing data, and why it is an estimate that depends on the model used rather than a measurement.
:::

## Two labels, one dataset

A driver mutation is one whose alteration is inferred to give the tumour cell a selective advantage; a passenger is inferred to have been carried along without consequence. The labels describe a hypothesis about function, not a property that can be read directly from a variant call file. In their analysis across cancer types, Vogelstein and colleagues estimated that a typical tumour contains two to eight driver gene mutations among tens of thousands of somatic amino acid changes, while noting that the exact counts vary by method and by cancer type.

## What recurrence does and does not tell you

The strongest signal available from a cohort is recurrence: the same gene altered in many tumours. Under a null model in which mutations land at random according to a background rate, recurrent alteration is unlikely to arise by chance. The difficulty is that the background rate is not uniform. Mutational processes, chromatin state, gene length and expression level all shape where mutations appear, and a gene that is long or late-replicating can accumulate many passenger mutations without any selection acting on it. Background-rate models that ignored these covariates returned implausible driver lists in early studies, which is what motivated the covariate-adjusted models used now.

## Three families of approaches

| Approach | Signal used | Typical output | Main caution |
|---|---|---|---|
| Expert curation (COSMIC) | Evidence compiled from the literature | Curated gene lists and mutation catalogues | Lags new data; reflects published studies |
| Background-rate models (MutSigCV) | Recurrence above a rate adjusted for gene length, expression and other covariates | Ranked list of significantly mutated genes | Covariate choice matters; needs cohort context |
| Selection models (dNdScv) | dN/dS — an excess of protein-changing changes over synonymous ones | Genes under positive selection, per cancer type | Assumes its mutation model; small cohorts lose power |

*Table 1 — Three approaches to driver identification from sequencing cohorts.*

The three families answer slightly different questions. COSMIC compiles mutations reported in the literature into curated resources such as the Cancer Gene Census, so its lists reflect what has been demonstrated and published. Background-rate models ask whether a gene is mutated more often than its own context would predict. Selection models test for an excess of missense and nonsense substitutions relative to synonymous changes — a signal that does not require the same amino acid to recur in every tumour. The output lists overlap but are not interchangeable, and stating which approach produced a list is part of stating what the list means.

![Driver mutation frequency across 15 cancer groups in a deep-neural-network classification study, with Wilson 95% confidence intervals](./imgs/driver-mutation-frequency-cancer-types.jpg)

*Figure 1 — The label is an estimate that depends on the model: in a deep-neural-network classification of missense mutations in 587 cancer-associated proteins, the share labelled as drivers ranged by cancer group from roughly 0.44 (kidney) to 0.78 (colorectal). That fraction is a property of the classifier, its training data and the set of genes examined — not a measurement of selective advantage in any one tumour — which is part of why the same cohort can produce different driver lists under different approaches. From [Pandey, Paruchuri & Gromiha (2026), *Bioinformatics Advances* 6(1)](https://doi.org/10.1093/bioadv/vbag068), CC BY 4.0; figure file via [PMC12989160](https://pmc.ncbi.nlm.nih.gov/articles/PMC12989160/), used unchanged.*

## What a driver label does not mean

A gene on a driver list is not thereby an intervention target. The label summarises the statistical behaviour of its mutations across a cohort; it does not demonstrate what the altered protein does, nor that the alteration matters in any one tumour. The reverse also holds: an absence from the list is not evidence of irrelevance, because small cohorts lack power and many important alterations are rare. In our experience, driver lists are most useful as a starting point for interpretation, combined with functional evidence and annotation from resources such as COSMIC.

## On the platform

Driver classification sits downstream of variant calling and annotation. `nf-core/sarek` produces the somatic VCFs and annotated outputs that these analyses start from; the pipeline and its parameters are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and driver-set annotation can be layered on top of its output.

:::info
**Have your own data?** Omicslab runs cancer-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

`nf-variants` is the Omicslab production pipeline that combines calling with ACMG/AMP annotation and classification, across normal, tumour, tumour-only and FFPE samples. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- Vogelstein et al. (2013), *Cell* — [doi:10.1016/j.cell.2013.09.011](https://doi.org/10.1016/j.cell.2013.09.011)
- Lawrence et al. (2013), *Nature* — [doi:10.1038/nature12213](https://doi.org/10.1038/nature12213)
- Martincorena et al. (2017), *Cell* — [doi:10.1016/j.cell.2017.09.042](https://doi.org/10.1016/j.cell.2017.09.042)
- Forbes et al. (2017), *Nucleic Acids Research* — [doi:10.1093/nar/gkw1121](https://doi.org/10.1093/nar/gkw1121)
