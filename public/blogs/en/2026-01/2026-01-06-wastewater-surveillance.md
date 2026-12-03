---
slug: wastewater-surveillance
title: "Wastewater sequencing for pathogen surveillance"
description: "Sewage is a pooled, population-level sample: sequencing it can show which pathogen variants circulate in a community without testing individuals. We describe how the measurement works and what the signal can and cannot support."
tags: [viral-genomics, wastewater-epidemiology, article]
authors: [vieomics]
image: ./imgs/wastewater-surveillance-cover.jpg
---

:::info
Wastewater surveillance treats sewage as a pooled sample of a community. Pathogen RNA and DNA shed into the sewer are concentrated and measured, first by quantitative PCR and increasingly by sequencing. The signal is population-level by construction, which is both its main strength and the boundary of its interpretation. This post describes the measurement chain and what sequencing adds to it.
:::

## Why sewage carries a signal

Shedding puts pathogen genetic material into wastewater days before and after many cases are counted elsewhere, which is why wastewater measurements have been shown to track community infection dynamics during the COVID-19 pandemic [1]. The approach is not new — viruses have been monitored in sewage for decades — but the COVID-19 period made it routine at scale and brought the methods under inter-laboratory comparison. One such comparison found substantial variability between laboratories measuring the same targets, so the measurement chain matters as much as the analysis downstream [2].

## From sample to signal

The chain is: collect a time-weighted or grab sample, concentrate the solids or the liquid phase, extract nucleic acids, and measure. Quantitative PCR gives an absolute-ish quantity of a targeted sequence; sequencing reads what is in the sample without pre-selecting every target. Variability starts early: sample timing, flow normalisation, extraction efficiency and inhibition all move the number, so results are usually read as trends within a site rather than as absolute values comparable across sites. The first confirmed detection of SARS-CoV-2 in untreated wastewater in Australia was reported as a proof of concept for community surveillance rather than as a case count, and that framing still fits most uses [3].

## What sequencing adds

Sequencing turns a presence/absence signal into a composition signal. For SARS-CoV-2, amplicon sequencing of wastewater made it possible to follow variant lineages in a community before individual testing picked them up, at the cost of biases from PCR enrichment and genome coverage that differs by variant. Read-based metagenomic approaches cover a wider range of organisms but recover less of each genome. Either way, relative abundances in sewage are shaped by shedding rates that differ between pathogens and between individuals, by degradation during transport, and by which variants the analysis can distinguish. A variant reported at low frequency in wastewater is a sign of possible circulation, not a measured prevalence.

| Output | Supports | Does not support |
|---|---|---|
| Rising RNA concentration at one site | A trend of increasing community load | A case count for that catchment |
| A lineage detected above background | Possible circulation in the community | An estimate of infection numbers |
| No detection | No sequence above the assay limit | Proof of absence |
| Cross-site comparison | Broad spatial patterns | Direct comparison of absolute levels |

*Table 1 — How we read common wastewater surveillance outputs and their limits.*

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
