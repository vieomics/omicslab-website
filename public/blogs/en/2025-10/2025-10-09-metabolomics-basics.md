---
slug: metabolomics-basics
title: "Metabolomics: identification confidence and limits"
description: "Metabolomics infers the identity and amount of small molecules from spectral features. A short guide to the graded confidence levels behind each identification, and the reasons many features remain unnamed."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/metabolomics-basics-cover.jpg
---

:::info
Metabolomics aims to measure small molecules — metabolites — in a sample, typically by mass spectrometry coupled to chromatography or by nuclear magnetic resonance. The raw output is a set of features: detected m/z values with retention times and signal intensities. Whether a feature corresponds to a named metabolite is a separate question, and the answer is graded rather than binary. This post describes what a feature is, how identification confidence is usually reported, and why a large share of features in untargeted runs stays unannotated.
:::

## What an assay measures

Two technologies dominate. Mass-spectrometry assays record, for each ionisable compound, a signal at one or more m/z values, often after chromatographic separation; NMR assays record resonances of nuclei in a magnetic field and detect compounds with less sample preparation but lower sensitivity. In both cases the measured quantity is a signal intensity, which is usually relative: it scales with concentration but also with ionisation efficiency or resonance conditions, so a direct comparison of intensities between different compounds overstates the difference in abundance. Targeted assays quantify a predefined panel with calibration standards; untargeted assays record everything detectable and report mostly relative values.

![Metabolomics workflow: study design, sample collection and preparation, chromatography–mass spectrometry acquisition, statistical analysis, biomarker identification, pathway analysis and biological interpretation](./imgs/metabolomics-workflow-fig1.jpg)

*Figure 1 — The steps a feature passes through. Study design, sample collection and preparation feed chromatography–mass spectrometry, which records features — m/z, retention time and signal intensity; statistics then test which features separate the groups, and the candidates that survive are matched against spectra, standards and pathway maps before any biological interpretation. The figure was drawn for a diabetic-retinopathy study, but the sequence is the generic untargeted workflow, and the graded identification confidence discussed below enters at the biomarker-identification step. Figure 1 of Du et al. (2022), [Frontiers in Endocrinology 13:1037164](https://doi.org/10.3389/fendo.2022.1037164), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Metabolomic_workflow.jpg); resized to 1,600 px wide from the 3,937 px original, otherwise unchanged.*

## Confidence levels for identification

Because many features look alike in mass, identification is treated as a matter of graded evidence. The Metabolomics Standards Initiative proposed reporting levels that distinguish, at the top, compounds confirmed with an authentic standard measured under the same conditions, from compounds merely putatively annotated (Sumner et al., 2007). Schymanski and coauthors later reformulated the scale for high-resolution data: level 1 for a match to a standard in retention time and spectrum, level 2 for a probable structure based on library spectra, level 3 for a compound class, level 4 for an unknown with only an accurate mass, and level 5 for a signal that cannot be assigned even a formula (Schymanski et al., 2014).

| Evidence for a feature | Reasonable interpretation | What it does not tell you |
|---|---|---|
| Accurate mass only | Candidate elemental formulae | Which isomer or structure among them |
| Accurate mass and retention time | Better separation of isomers | Identity, without a measured standard |
| MS/MS spectrum matching a public library | Probable structure, putative annotation | Confirmed identity |
| Match to an authentic standard (retention time and MS/MS) | Confirmed identification | Absolute quantity, without calibration |

*Table 1 — What each level of evidence supports, and what it still leaves open.*

## Where the limits come from

One compound rarely produces one feature. Ionisation generates adducts, isotopes and in-source fragments, so a single metabolite can appear as several features, and features from different compounds can overlap in m/z. Accurate mass narrows the formula space but does not resolve isomers, which have identical masses and often similar fragmentation; chromatographic retention adds discriminating power, but only against a reference measured on the same system (Kind & Fiehn, 2007). Library coverage is the other limit: public spectral libraries such as GNPS keep growing and support similarity search and molecular networking, which propagates annotations within families of related spectra (Wang et al., 2016), yet most of the chemical space of small molecules has no reference spectrum recorded in the databases searched here.

The practical consequence is that an untargeted run may return hundreds of features with reliable, reproducible signals and no name. Treating "unknown but consistent" as a result is defensible — an unannotated feature that separates two groups is evidence of some difference — while treating a level-2 annotation as a level-1 identification is the mistake to avoid, and the two are easy to conflate when a result table collapses the confidence levels into a single compound name column.

:::info
**Planning a multi-omics study?** Omicslab runs and integrates omics layers on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Sumner, L. W. et al. (2007). Proposed minimum reporting standards for chemical analysis. *Nature Biotechnology*, 25, 846–848. https://doi.org/10.1038/nbt1060
2. Kind, T. & Fiehn, O. (2007). Metabolomic database annotations via query of elemental compositions: mass accuracy is insufficient even at less than 1 ppm. *BMC Bioinformatics*, 8, 105. https://doi.org/10.1186/1471-2105-8-105
3. Schymanski, E. L. et al. (2014). Identifying small molecules via high resolution mass spectrometry: communicating confidence. *Environmental Science & Technology*, 48, 2097–2098. https://doi.org/10.1021/es5002105
4. Wang, M. et al. (2016). Sharing and community curation of mass spectrometry data with Global Natural Products Social Molecular Networking. *Nature Biotechnology*, 34, 828–837. https://doi.org/10.1038/nbt.3597
5. Du, X. et al. (2022). Metabolomics of various samples advancing biomarker discovery and pathogenesis elucidation for diabetic retinopathy. *Frontiers in Endocrinology*, 13, 1037164. https://doi.org/10.3389/fendo.2022.1037164

- Cover image: [Bendix Gas Chromatograph and Mass Spectrometer — DPLA](https://commons.wikimedia.org/wiki/File:Bendix_Gas_Chromatograph_and_Mass_Spectrometer_-_DPLA_-_8e6bc200668f7d8c0a18e89af1cb3b4c_(page_1).jpg) — Bendix Corporation, Wikimedia Commons, No known copyright restrictions
