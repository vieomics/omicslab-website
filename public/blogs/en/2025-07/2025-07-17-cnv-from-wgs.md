---
slug: cnv-from-wgs
title: "Copy-number calling from whole-genome sequencing: depth, bins and baselines"
description: "In WGS, copy number is measured from read depth. The hard part is not the caller but bin size, GC correction and the baseline that defines a neutral copy number."
authors: [vieomics]
tags: [variant-calling, genomics, article]
image: ./imgs/cnv-from-wgs-cover.jpg
---

:::info
Whole-genome sequencing measures copy number indirectly, from read depth: a region present in three copies yields roughly 1.5 times the reads of a diploid region, and a region present in one copy roughly half. The measurement is relative and noisy, and it is shaped by GC content ([GC bias](/en/blogs/gc-content-pcr-bias)), mappability, library preparation and the baseline chosen to represent two copies. In our experience the caller is rarely the limiting factor; the baseline and the bin size usually are.
:::

## Depth is the signal

Depth is proportional to the number of copies present, but only after the reads have been placed in bins and corrected for the biases that make some regions accumulate more reads than others. Bins range from a few hundred base pairs to a megabase. Each bin contributes a count, and the count is converted to a ratio against the baseline.

Several biases act before any biology is visible. GC-rich and GC-poor regions amplify with different efficiency, producing a wave along each chromosome that can be larger than a single-copy change. Repeats and segmental duplications attract mismapped reads. Duplicate fragments and overlapping read pairs inflate depth in small bins. None of these is removed by changing the caller; they are handled in normalisation or by masking bins.

## Normalisation and baselines

GC correction is usually a loess fit of depth against GC content per bin, applied within a sample or across a reference set. Mappability tracks exclude bins that cannot be reliably quantified. After that, the question is what "neutral" means.

A matched normal defines it directly: the tumour-to-normal depth ratio is centred at one for diploid regions. A cohort of normals can play the same role when no matched sample exists, at the cost of importing the cohort's own variation. Some tools estimate a baseline from the sample itself, using the modal depth, which works when most of the genome is at the dominant ploidy and fails when it is not. Each choice changes which events are visible, so the baseline belongs in the methods section.

## Bins: resolution against noise

Small bins detect focal events but carry more counting noise; large bins are stable but blur small alterations. The detectable size for a given purity and depth scales roughly with the inverse of the square root of the reads per bin, so a 1 kb bin needs far more coverage than a 100 kb bin to resolve a single-copy loss.

Segmentation then groups neighbouring bins with similar ratios into pieces. Circular binary segmentation and hidden Markov models are common; both produce segments, not calls. Turning segments into calls requires a threshold on the ratio and a minimum number of bins, and the threshold should be stated because it determines the reported burden.

| Source of bias | Effect on depth | Usual handling |
|---|---|---|
| GC content | Chromosome-wide waves | Per-bin GC correction |
| Mappability | Low depth in repeats | Mask unreliable bins |
| Duplicates and overlaps | Local spikes | Deduplication, overlap clipping |
| Tumour purity | Ratios compressed towards one | Purity and ploidy estimation |
| Aneuploidy | Shifts the modal baseline | Joint purity and ploidy fit |

*Table 1 — Sources of depth bias in WGS copy-number analysis and their usual corrections.*

## Absolute copy number needs purity and ploidy

A depth ratio is relative. Converting it to integer copy number requires an estimate of tumour purity and of the sample's overall ploidy, and the two are fitted together because many combinations of purity and ploidy explain the same profile. Tools such as ASCAT, FACETS and ACE use allele-specific information — the B-allele fraction at heterozygous sites — to constrain the fit. Without that constraint, a diploid genome with 50% purity and a tetraploid genome with 25% purity can produce similar depth profiles.

Allele fractions also reveal copy-neutral loss of heterozygosity, which depth alone cannot see. That is one reason WGS copy-number analysis is usually paired with a variant caller rather than run as a standalone depth calculation.

## What WGS adds and what it does not

Compared with exome capture, WGS gives more uniform coverage, access to non-coding regions and, with a structural-variant caller, balanced events and breakpoints that depth cannot resolve. It does not remove the limits set by purity, repeat content or low-level mosaicism, and it does not make a 5% subclone visible at 30× coverage. FFPE-derived WGS adds the fragmentation problems described elsewhere on this site.

## On the platform

`nf-core/sarek` runs CNVkit, Control-FREEC and ASCAT on aligned WGS or exome data, with the choice of tool set by `--tools` and the matched normal supplied through the samplesheet. The pipeline, its parameters and its containers are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and the segmentation output is kept alongside the purity and ploidy estimates so the two can be reviewed together.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Alkan, Coe & Eichler (2011), *Nature Reviews Genetics* — [doi:10.1038/nrg2958](https://doi.org/10.1038/nrg2958)
- Abyzov et al. (2011), *Genome Research* — [doi:10.1101/gr.114876.110](https://doi.org/10.1101/gr.114876.110)
- Talevich et al. (2016), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1004873](https://doi.org/10.1371/journal.pcbi.1004873)
- Zare et al. (2017), *BMC Bioinformatics* — [doi:10.1186/s12859-017-1705-x](https://doi.org/10.1186/s12859-017-1705-x)
