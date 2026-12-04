---
slug: variant-effect-prediction
title: "Computational variant-effect prediction: scores are not evidence"
description: "Missense predictors such as REVEL, CADD and AlphaMissense produce scores, not conclusions. This post covers what they estimate, how thresholds are calibrated, and why a score supports a classification rather than making one."
tags: [variant-calling, clinical-genomics, article, AI]
authors: [vieomics]
image: ./imgs/variant-effect-prediction-cover.jpg
---

:::info
A missense variant changes one amino acid, and a predictor can say something useful about that change in under a second. The useful thing is a ranking — this variant looks more damaging than that one — derived from conservation, protein structure or population frequencies. It is not a measurement of effect, and the distance between a score and a clinical claim is larger than the interface of most tools suggests.
:::

## What the tools estimate

The published methods do not all estimate the same quantity. SIFT compares the substituted position with homologues and reports whether the residue is likely tolerated. PolyPhen-2 combines sequence and structure features in a naive Bayes model. CADD trains a classifier to separate observed human variants from simulated ones, and reports a PHRED-scaled score. REVEL combines thirteen tools trained on rare variants. AlphaMissense uses a protein language model derived from AlphaFold and is trained on population variant frequencies, then applied to every possible missense change in the human proteome.

Predicting deleteriousness, pathogenicity and loss of function are three different targets, and a score trained on one does not automatically answer another.

## Reading a score

A raw score has meaning only through its calibration. CADD expresses a rank against the scores of all possible variants, so PHRED 20 means the variant is in the top one percent, not that it is pathogenic. AlphaMissense reports a value between zero and one with published cut-offs at roughly 0.34 and 0.56 for likely benign and likely pathogenic. REVEL is often used with a 0.5 cut-off in the literature, but the ClinGen calibration assigns evidence strengths at different score ranges.

The same number means different things in different tools, and a threshold rarely transfers unchanged to another gene or phenotype.

![Variants ranked by predictor score, with posterior probability and PP3/BP4 evidence strength mapped onto score intervals](./imgs/vep-score-calibration.jpg)

*Figure — How a score becomes a strength of evidence. Variants are ranked by score (left); within each score interval the posterior probability of pathogenicity is estimated from the ratio of pathogenic to benign variants (middle); the interval is then mapped to a PP3 or BP4 evidence strength (right). The mapping depends on the tool, the variant class and the calibration set, so a raw score is a rank rather than a probability. From [Pejaver et al. (2022)](https://doi.org/10.1016/j.ajhg.2022.10.013), *American Journal of Human Genetics*, CC BY 4.0 (Fig. 2).*

## Where the training labels come from

Supervised predictors need labelled variants, and the labels usually come from ClinVar, locus-specific databases or deep mutational scanning. ClinVar contains interpretations that were themselves made with computational support, so a model trained on it can inherit the field's existing biases. Ascertainment matters too: variants reach clinical databases because someone tested a patient, which over-represents severe, early-onset disease and a small number of well-studied genes.

Deep mutational scanning provides cleaner labels, but each assay measures one function in one cell type. A variant that abolishes binding in a yeast display experiment may be harmless in a human hepatocyte.

## The benchmark problem

Performance figures depend heavily on how the test set was split. Splitting by variant allows near-duplicates and same-gene variants to appear on both sides, which inflates accuracy; splitting by gene or by protein family is stricter and usually produces lower numbers. AlphaMissense was evaluated with gene-level and population-based separations, and its reported performance still varies across genes.

For variants in genes absent from the training distribution, or in regions without structural coverage, the score is close to an educated guess. A larger model does not remove that property.

## Reporting a score in practice

The tool, version, transcript, genome build and threshold are reported, because a score without them cannot be reproduced. PP3 and BP4 are treated as supporting evidence, in line with the ACMG/AMP framework and the ClinGen recommendations for calibration, and a score is not used to move a variant out of uncertain significance on its own.

Where a variant matters clinically, the evidence that resolves it is usually frequency in a matched population, segregation in a family, RNA or protein assay, or a well-characterised functional study. A predictor can prioritise which variants to test; it cannot replace the test.

| Tool | Basis | Output | Common use and caveat |
|---|---|---|---|
| SIFT | Homologue alignment | Tolerance score, cut-off 0.05 | Fast triage; blind to non-conserved positions |
| PolyPhen-2 | Sequence and structure features | Benign to probably damaging | Well known; trained on older data |
| CADD | Simulated versus observed variants | PHRED-scaled rank | Genome-wide ranking; not a probability |
| REVEL | Ensemble of thirteen tools | 0–1 | Rare missense; calibration is gene-dependent |
| AlphaMissense | AlphaFold-derived language model | 0–1, cut-offs near 0.34 and 0.56 | Proteome-wide; population-frequency signal |

*Table 1 — Five widely used missense predictors and the quantity each one reports.*

:::info
**Have your own data?** Omicslab runs annotation and model-based analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## On the platform

`nf-variants` is the Omicslab production pipeline that combines calling with ACMG/AMP annotation and classification, across normal, tumour, tumour-only and FFPE samples. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- Kircher M, Witten DM, Jain P, et al. (2014). A general framework for estimating the relative pathogenicity of human genetic variants. *Nature Genetics*, 46, 310–315. [doi:10.1038/ng.2892](https://doi.org/10.1038/ng.2892)
- Ioannidis NM, Rothstein JH, Pejaver V, et al. (2016). REVEL: an ensemble method for predicting the pathogenicity of rare missense variants. *American Journal of Human Genetics*, 99(4), 877–885. [doi:10.1016/j.ajhg.2016.08.016](https://doi.org/10.1016/j.ajhg.2016.08.016)
- Cheng J, Novati G, Pan J, et al. (2023). Accurate proteome-wide missense variant effect prediction with AlphaMissense. *Science*, 381, eadg7492. [doi:10.1126/science.adg7492](https://doi.org/10.1126/science.adg7492)
- Pejaver V, Byrne AB, Feng BJ, et al. (2022). Calibration of computational tools for missense variant pathogenicity classification and ClinGen recommendations for PP3/BP4 criteria. *American Journal of Human Genetics*, 109(12), 2163–2177. [doi:10.1016/j.ajhg.2022.10.013](https://doi.org/10.1016/j.ajhg.2022.10.013)
- Richards S, Aziz N, Bale S, et al. (2015). Standards and guidelines for the interpretation of sequence variants. *Genetics in Medicine*, 17, 405–424. [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)

- Cover image: [DNA sequencing gels](https://commons.wikimedia.org/wiki/File:DNA_sequencing_gels.jpg) — John Crawford, National Cancer Institute, Wikimedia Commons, Public domain
