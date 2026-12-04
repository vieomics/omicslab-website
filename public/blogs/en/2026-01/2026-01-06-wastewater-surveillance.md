---
slug: wastewater-surveillance
title: "Wastewater sequencing for pathogen surveillance"
description: "Sewage is a pooled, population-level sample: sequencing it can show which pathogen variants circulate in a community without testing individuals. The post describes how the measurement works and what the signal can and cannot support."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/wastewater-surveillance-cover.jpg
---

:::info
Wastewater surveillance treats sewage as a pooled sample of a community. Pathogen RNA and DNA shed into the sewer are concentrated and measured, first by quantitative PCR and increasingly by sequencing. The signal is population-level by construction, which is both its main strength and the boundary of its interpretation. This post describes the measurement chain and what sequencing adds to it.
:::

## Why sewage carries a signal

Shedding puts pathogen genetic material into wastewater days before and after many cases are counted elsewhere, which is why wastewater measurements have been shown to track community infection dynamics during the COVID-19 pandemic [1]. The approach is not new — viruses have been monitored in sewage for decades — but the COVID-19 period made it routine at scale and brought the methods under inter-laboratory comparison. One such comparison found substantial variability between laboratories measuring the same targets, so the measurement chain matters as much as the analysis downstream [2].

## From sample to signal

The chain is: collect a time-weighted or grab sample, concentrate the solids or the liquid phase, extract nucleic acids, and measure. Quantitative PCR gives an absolute-ish quantity of a targeted sequence; sequencing reads what is in the sample without pre-selecting every target. Variability starts early: sample timing, flow normalisation, extraction efficiency and inhibition all move the number, so results are usually read as trends within a site rather than as absolute values comparable across sites. The first confirmed detection of SARS-CoV-2 in untreated wastewater in Australia was reported as a proof of concept for community surveillance rather than as a case count, and that framing still fits most uses [3]. The same chain is drawn end to end by Jayme and colleagues for a comparison of short- and long-read sequencing of 248 wastewater samples taken in Quebec and Ontario; the concentration step that most protocols place before extraction is not part of their drawing [5].

![Workflow diagram of wastewater SARS-CoV-2 sequencing: arrows for sample collection, RNA extraction and amplification, sequencing and mutation calling, integration with quality control, and variant analysis, with a sample tube, extraction tubes, two sequencing platforms, a mutation-frequency plot and three variant icons](./imgs/wastewater-sequencing-workflow-jayme2024.jpg)

*Figure 1 — The measurement chain, step by step: (A) collection of wastewater from the target location, (B) RNA extraction and amplification of the SARS-CoV-2 genome, (C) sequencing on both an Illumina and a Nanopore platform with mutation calling by each platform's tools, (D) merging of the mutations detected in the two datasets with background-noise removal, and (E) variant analysis on the combined dataset. Below, the same path is traced from a sample tube through extraction, the two platforms and a profile of mutation frequency along the genome to the variant calls. The comparison this figure comes from analysed 248 samples from Quebec and Ontario, and neither the concentration of the sampled material nor the flow normalisation discussed above is drawn. From Jayme G, Liu JL, Galvez JH, Reiling SJ, Celikkol S, N'Guessan A, et al., "Combining Short- and Long-Read Sequencing Technologies to Identify SARS-CoV-2 Variants in Wastewater", *Viruses* 16(9) (2024), Figure 6, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.3390/v16091495](https://doi.org/10.3390/v16091495), [PMC11437403](https://pmc.ncbi.nlm.nih.gov/articles/PMC11437403/); figure file used unchanged.*

## What sequencing adds

Sequencing turns a presence/absence signal into a composition signal. For SARS-CoV-2, amplicon sequencing of wastewater made it possible to follow variant lineages in a community before individual testing picked them up, at the cost of biases from PCR enrichment and genome coverage that differs by variant. Read-based metagenomic approaches cover a wider range of organisms but recover less of each genome. Either way, relative abundances in sewage are shaped by shedding rates that differ between pathogens and between individuals, by degradation during transport, and by which variants the analysis can distinguish. A variant reported at low frequency in wastewater is a sign of possible circulation, not a measured prevalence. The two data sources can also be set against each other: over the spread of Omicron BA.1 in Switzerland, the relative abundance estimated from 280 wastewater sequencing samples rose over the same weeks as the estimate from 8,525 clinical sequences, and the authors report the growth-advantage estimates from the two sources as concordant within their confidence intervals [6].

![Four-panel figure of SARS-CoV-2 Omicron BA.1 in Switzerland: a map of six wastewater treatment plants, genome copies per new case over time, relative abundance of BA.1 estimated from clinical and wastewater sequencing, and selection-advantage estimates from wastewater against clinical estimates](./imgs/wastewater-variant-abundance-dreifuss2025.jpg)

*Figure 2 — Wastewater read against clinical data during the BA.1 wave (Switzerland, late 2021 to early 2022). (A) the six wastewater treatment plants sampled, discs scaled to the population of each sewershed; (B) log10 SARS-CoV-2 genome copies in wastewater per new confirmed case, both as 7-day rolling medians, with a fitted decline of about 47% over the study period; (C) relative abundance of BA.1 estimated from clinical sequences (red, n = 8,525) and from wastewater NGS samples (blue, n = 280), with logistic fits and 95% confidence bands; (D) selection-advantage estimates per sewershed from wastewater NGS and from two ddPCR duplex assays, plotted against the estimates from clinical sequencing in the surrounding cantons, with the 1:1 line dashed. The abundance curves in (C) rise over the same weeks and the estimates in (D) sit near the 1:1 line, which is what the authors report as concordance between the two sources — about the frequency of the variant, not about the level of infection. From Dreifuss D, Huisman JS, Rusch JC, Caduff L, Ganesanandamoorthy P, Devaux AJ, et al., "Estimated transmission dynamics of SARS-CoV-2 variants from wastewater are unbiased and robust to differential shedding", *Nature Communications* 16 (2025), Figure 3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41467-025-62790-y](https://doi.org/10.1038/s41467-025-62790-y), [PMC12343795](https://pmc.ncbi.nlm.nih.gov/articles/PMC12343795/); resized from the published figure file, otherwise unchanged.*

| Output | Supports | Does not support |
|---|---|---|
| Rising RNA concentration at one site | A trend of increasing community load | A case count for that catchment |
| A lineage detected above background | Possible circulation in the community | An estimate of infection numbers |
| No detection | No sequence above the assay limit | Proof of absence |
| Cross-site comparison | Broad spatial patterns | Direct comparison of absolute levels |

*Table 1 — How common wastewater surveillance outputs and their limits are read.*

## On the platform

nf-core/taxprofiler runs read-based taxonomic profiling of metagenomic sequencing data, which is the shape of analysis that fits untargeted wastewater sequencing [4]. On Omicslab it runs as an analysis job on private datasets, with database versions recorded alongside the profiling output so results stay traceable to what was searched.

## Reading the signal responsibly

The signal belongs to a population, not to individuals; it cannot attribute infections to households or premises. It complements clinical surveillance where that exists, and its interpretation depends on knowing what was measured, with which method and which controls. Where these are reported, wastewater sequencing has settled into a useful place: a coarse, early, population-level view that earns its keep when it is compared against, not substituted for, other data.

:::info
**Have your own data?** Omicslab runs pathogen genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Peccia J, Zulli A, Brackney DE, et al. Measurement of SARS-CoV-2 RNA in wastewater tracks community infection dynamics. *Nat Biotechnol.* 2020;38(10):1164–1167. [doi:10.1038/s41587-020-0684-z](https://doi.org/10.1038/s41587-020-0684-z)
- Chik AHS, Glier M, Servos M, et al. Comparison of approaches to quantify SARS-CoV-2 in wastewater using RT-qPCR: results and implications from a collaborative inter-laboratory study in Canada. *J Environ Sci.* 2021;107:218–229. [doi:10.1016/j.jes.2021.01.029](https://doi.org/10.1016/j.jes.2021.01.029)
- Ahmed W, Angel N, Edson J, et al. First confirmed detection of SARS-CoV-2 in untreated wastewater in Australia: a proof of concept for the wastewater surveillance of COVID-19 in the community. *Sci Total Environ.* 2020;728:138764. [doi:10.1016/j.scitotenv.2020.138764](https://doi.org/10.1016/j.scitotenv.2020.138764)
- `nf-core/taxprofiler`: [https://nf-co.re/taxprofiler](https://nf-co.re/taxprofiler)
- Jayme G, Liu JL, Galvez JH, et al. Combining short- and long-read sequencing technologies to identify SARS-CoV-2 variants in wastewater. *Viruses.* 2024;16(9):1495. [doi:10.3390/v16091495](https://doi.org/10.3390/v16091495)
- Dreifuss D, Huisman JS, Rusch JC, et al. Estimated transmission dynamics of SARS-CoV-2 variants from wastewater are unbiased and robust to differential shedding. *Nat Commun.* 2025;16(1):7456. [doi:10.1038/s41467-025-62790-y](https://doi.org/10.1038/s41467-025-62790-y)
