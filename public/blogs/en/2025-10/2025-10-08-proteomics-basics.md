---
slug: proteomics-basics
title: "Mass-spectrometry proteomics: what the data are"
description: "Most proteomics data come from mass spectrometers that measure peptides rather than proteins. A short guide to the levels of a dataset, why identifications are statistical, and what a protein intensity actually represents."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/proteomics-basics-cover.jpg
---

:::info
Proteomics by mass spectrometry measures peptide ions, not proteins directly. A sample is digested with an enzyme, the resulting peptides are separated by liquid chromatography and ionised, and the instrument records mass-to-charge ratios and intensities of the ions. Everything downstream — protein identification, quantification, pathway claims — is inference from those measurements, and the inference has known failure modes. This post describes the data levels of a typical shotgun experiment and where the uncertainty enters.
:::

## From protein to spectrum

In a standard bottom-up workflow, proteins are extracted, reduced, alkylated and cleaved into peptides, most often with trypsin. A liquid chromatography column then separates the peptide mixture, roughly by hydrophobicity, and the eluting peptides enter the mass spectrometer (Aebersold & Mann, 2003). Two levels of measurement follow. The survey scan (MS1) records intact peptide ions; the instrument then selects some of them, fragments them in a collision cell, and records product-ion spectra (MS2). In data-dependent acquisition (DDA) the selection is driven by signal intensity, whereas in data-independent acquisition (DIA) wide isolation windows cycle through the m/z range, so fragment spectra are recorded more reproducibly at the cost of more tangled spectra (Ludwig et al., 2018).

![SWATH-MS acquisition: one MS1 survey scan, then 32 MS2 scans over stepped 25 m/z precursor isolation windows, with measured MS1 and MS2 spectra](./imgs/lcms-swath-acquisition-fig1.jpg)

*Figure 1 — What one DIA cycle records. A survey scan (MS1) measures intact peptide ions; the quadrupole then steps through 32 windows of 25 m/z each, and everything inside a window is fragmented and recorded together as an MS2 spectrum, from which a fragment-ion trace per peptide is extracted over chromatography time (XIC). The lower panels show a measured MS1 spectrum and the MS2 spectra of three co-isolated precursors. The figure illustrates the SWATH-MS variant covered by the tutorial; the MS1 → selection → fragmentation structure is common to a DDA run, with the selection driven by signal intensity rather than a fixed window schedule. From Fig. 1 of Ludwig et al. (2018), [Molecular Systems Biology 14:e8126](https://doi.org/10.15252/msb.20178126), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); figure file via [PMC6088389](https://pmc.ncbi.nlm.nih.gov/articles/PMC6088389/figure/Fig1/); unchanged.*

## What the output files contain

Raw files are vendor-specific, and interchange between tools usually goes through the mzML format, which stores spectra and metadata in a common schema (Deutsch, 2008). After a search against a protein sequence database, the working objects are: peptide-spectrum matches (PSMs) with scores and false-discovery-rate estimates, peptide intensities, and finally protein groups with inferred quantities. A typical result table from a label-free DDA run contains thousands of protein groups, each with an intensity column per sample and several missing values.

## Why identifications are statistical

The instrument never reads a sequence. A spectrum is scored against theoretical spectra generated from a database, and good matches are accepted with a target error rate. The dominant control is the target-decoy strategy: a reversed or scrambled database is searched in parallel, and the rate of hits there estimates the false-discovery rate among target hits (Elias & Gygi, 2007). Two consequences follow. First, a q-value is a property of the whole set of identifications, not a certificate for one peptide. Second, moving from PSMs to proteins is its own inference problem, because peptides shared between related proteins cannot distinguish them, so reporting often collapses to "protein groups".

| Data level | What it represents | Typical caveat |
|---|---|---|
| MS1 and MS2 spectra | Measured m/z and intensity of ionised peptides | Vendor formats differ; conversion to mzML is a translation, not a lossless copy |
| Peptide-spectrum match | A spectrum assigned to a peptide sequence, with score and q-value | The assignment is statistical; a small q-value describes the set, not the single match |
| Protein group intensity | Aggregated from peptides, often by summation or median | Shared peptides make some proteins indistinguishable from one another |

*Table 1 — Three data levels of a shotgun proteomics run, and what each can hide.*

Quantification has its own limits. Intensities are usually relative and are shaped by ionisation efficiency, which varies between peptides by orders of magnitude; comparisons are most defensible between conditions measured in the same way, for the same peptide or protein. Label-based methods (TMT, SILAC) and DIA reduce some sources of variation but introduce others, so none of them removes the need for biological replicates.

## On the platform

`nf-core/quantms` covers the upstream half of a proteomics workflow: metadata in SDRF format, conversion to mzML, database search, PSM-level FDR control, and quantification for label-free DDA, DIA and TMT designs ([nf-co.re/quantms](https://nf-co.re/quantms)). The pipeline reports the evidence table — PSMs, peptides, protein groups — and leaves biological interpretation for a separate step.

:::info
**Planning a multi-omics study?** Omicslab runs and integrates omics layers on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Aebersold, R. & Mann, M. (2003). Mass spectrometry-based proteomics. *Nature*, 422, 198–207. https://doi.org/10.1038/nature02011
2. Deutsch, E. W. (2008). mzML: a single, unifying data format for mass spectrometer output. *Proteomics*, 8, 2776–2777. https://doi.org/10.1002/pmic.200890049
3. Elias, J. E. & Gygi, S. P. (2007). Target-decoy search strategy for increased confidence in large-scale protein identifications by mass spectrometry. *Nature Methods*, 4, 207–214. https://doi.org/10.1038/nmeth988
4. Ludwig, C. et al. (2018). Data-independent acquisition-based SWATH-MS for quantitative proteomics: a tutorial. *Molecular Systems Biology*, 14, e8126. https://doi.org/10.15252/msb.20178126

- Cover image: [Model 21-103 Mass Spectrometer in use at Exxon analytical research laboratory 1974](https://commons.wikimedia.org/wiki/File:Model_21-103_Mass_Spectrometer_in_use_at_Exxon_analytical_research_laboratory_1974.jpeg) — Science History Institute, Wikimedia Commons, Public domain
