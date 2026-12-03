---
slug: sample-contamination-screening
title: "Screening samples for contamination before sequencing"
description: "Reagent DNA, cross-transfer between wells and the environment all leave traces in sequencing data, and their impact grows as sample biomass falls. This post describes batch design and extract checks that make contamination interpretable."
tags: [sample-quality, contamination, article]
authors: [vieomics]
image: ./imgs/sample-contamination-screening-cover.jpg
---

:::info
Contamination rarely announces itself. It arrives as DNA carried in reagents, as cross-transfer between neighbouring wells, or from the environment, and its visible impact grows as sample biomass falls. Screening for it before sequencing is mostly about designing batches that can still be interpreted afterwards, plus a small set of checks on the extract itself.
:::

## Where contamination comes from

The best-documented source is the reagents. Salter et al. serially diluted a Salmonella culture and found that by the fifth dilution — an input biomass of roughly a thousand cells — contaminating bacterial groups dominated the libraries, with the composition varying between extraction kit lots. The reagent microbiome described by de Goffau et al. is consistent enough to be recognisable, which is why the same genera keep appearing in low-biomass datasets. Because the impact scales inversely with sample biomass, a faecal sample can shrug off what overwhelms a blood or swab extract.

## Batches that can be screened afterwards

A screen is only possible if the batch was designed for one. That means negative extraction controls on every plate, plate-position blanks where cross-contamination is a concern, and a mock community as a positive control for the whole workflow. The RIDE checklist proposed by Eisenhofer et al. summarises the field consensus: report controls, separate known low-biomass samples, and state kit lots and processing batches. Randomising sample positions also keeps a plate-shaped artefact from masquerading as a biological pattern.

| Control | What it monitors | What it can miss |
|---|---|---|
| Extraction blank | DNA in reagents and consumables | Contamination introduced after extraction |
| No-template PCR control | PCR reagent contamination | Contamination at the extraction stage |
| Mock community | Bias of the whole workflow | Batch-specific reagent lots |
| Plate-position blank | Well-to-well cross-transfer | Aerosol drift between plates |

*Table 1 — Common controls, what each is able to detect, and its blind spots.*

## Checks on the extract

Before sequencing, a few checks are worth running: compare the measured DNA mass against the expected mass for that sample type, since a low yield paired with a broad taxonomic profile is the classic contamination pattern; assay a known target by qPCR when one exists; and, for shotgun projects, profile a pilot aliquot of the library rather than the full pool. None of these checks is definitive alone — their value is in the combination, which is why the batch design above matters.

## Interpreting the flags

The statistical signatures of contamination are now well described: features whose abundance is inversely correlated with sample DNA concentration, and features that appear more often in controls than in samples, are candidates for removal. The decontam package of Davis et al. implements both signatures and was shown to corroborate independent conclusions on datasets where contamination had been confounding. Where a taxon passes a screen but its biology does not fit the sample, treating it as putatively contaminating and reporting the uncertainty is usually the defensible choice.

## On the platform

When shotgun metagenomic data are analysed on Omicslab, taxonomic profiling runs within the standard pipeline (Kraken2-based steps in nf-core workflows), and our reports keep control samples separate so reagent signatures can be compared against samples. The screening itself, however, is designed upstream — at collection and extraction — which is where most of its value is decided.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Salter SJ, Cox MJ, Turek EM, Calus ST, Cookson WO, Moffatt MF, Turner P, Parkhill J, Loman NJ, Walker AW. Reagent and laboratory contamination can critically impact sequence-based microbiome analyses. *BMC Biol.* 2014;12:87. [doi:10.1186/s12915-014-0087-z](https://doi.org/10.1186/s12915-014-0087-z)
- de Goffau MC, Lager S, Salter SJ, Wagner J, Kronbichler A, Charnock-Jones DS, Peacock SJ, Smith GCS, Parkhill J. Recognizing the reagent microbiome. *Nat Microbiol.* 2018;3(7):851–853. [doi:10.1038/s41564-018-0202-y](https://doi.org/10.1038/s41564-018-0202-y)
- Eisenhofer R, Minich JJ, Marotz C, Cooper A, Knight R, Weyrich LS. Contamination in low microbial biomass microbiome studies: issues and recommendations. *Trends Microbiol.* 2019;27(2):105–117. [doi:10.1016/j.tim.2018.11.003](https://doi.org/10.1016/j.tim.2018.11.003)
- Davis NM, Proctor DM, Holmes SP, Relman DA, Callahan BJ. Simple statistical identification and removal of contaminant sequences in marker-gene and metagenomics data. *Microbiome.* 2018;6:226. [doi:10.1186/s40168-018-0605-2](https://doi.org/10.1186/s40168-018-0605-2)
