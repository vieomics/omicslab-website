---
slug: genome-builds
title: "Genome builds: GRCh37 versus GRCh38 and why coordinates break"
description: "What a genome build is, what changed between GRCh37 and GRCh38, and why a BED file or a variant position can point somewhere else after a build change."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/genome-builds-cover.jpg
---

:::info
A reference assembly is not just a sequence — it is a coordinate system. Every position, every BED interval and every VCF record is defined relative to a specific build, and two builds can call a position "chr1:1,000,000" while meaning different bases. When GRCh37 files are analysed against GRCh38, or the other way round, the analysis usually does not fail loudly; it quietly reports shifted or missed positions. This post summarises what the builds contain and where the mismatches come from.
:::

<!--truncate-->

## What a build is

A genome build fixes the sequence of every chromosome and the coordinate system on top of it. Human builds are produced by the Genome Reference Consortium (GRC); GRCh37 was released in 2009 and GRCh38 in 2013, and each received patch releases afterwards that add sequence without changing the main chromosome coordinates. Between builds, however, the coordinates are not preserved: sequences are added, replaced or reoriented, so the same numeric position can refer to different bases in each build.

## What changed in GRCh38

GRCh38 added substantial sequence relative to GRCh37, including alternate loci for regions of high structural diversity, updated centromere representations, and new sequence for regions that were previously gaps. The evaluation by Schneider et al. compared the two builds and documented these changes along with their effect on analysis workflows. Several studies have reported improved variant representation against GRCh38 in previously collapsed or missing regions, while also noting the cost: alternate contigs and longer chromosome names increase the bookkeeping a pipeline has to do.

## Why coordinates break

The failure mode is straightforward: a BED file or variant position written against one build is applied to another. Because chromosome names are identical (`chr1` in both builds), the mismatch is not obvious — the interval simply lands on different sequence. Cross-build conversion requires chain files (as maintained by the UCSC Genome Browser database) and tools such as CrossMap or UCSC liftOver, and even then some positions do not convert cleanly, for instance when a region moved or was reoriented between builds.

![The same chr10 locus drawn in both builds: at chr10:47,000,004 in hg19 and at chr10:46,549,613 in hg38, on opposite transcript strands, plus one-to-many and many-to-one coordinate correspondence between the two assemblies](./imgs/genome-builds-liftover-hg19-hg38.png)

*Figure 1 — The same locus under two coordinate systems, and the cases where there is no single counterpart. (A) A variant in the GPRIN2 region on chromosome 10: at chr10:47,000,004 in hg19 and at chr10:46,549,613 in hg38 (hg19 and hg38 are the UCSC names for GRCh37 and GRCh38), on opposite transcript strands, so the REF/ALT labelling runs the other way while the codon still reads V375. (B) Some loci are not one-to-one: one hg19 position corresponds to two hg38 positions (one-to-many) and one hg38 position to two hg19 positions (many-to-one), with arrows for the direction of each conversion — the case in which a cross-build conversion has more than one candidate target rather than a single one. Figure 5 from [Moon et al. (2026), *International Journal of Molecular Sciences* 27(22):10305](https://doi.org/10.3390/ijms272210305), CC BY 4.0; figure file via [PMC13803902](https://pmc.ncbi.nlm.nih.gov/articles/PMC13803902/), used unchanged.*

| | GRCh37 | GRCh38 |
|---|---|---|
| Released | 2009 | 2013 |
| Alternate loci | Few | Many more, incl. novel sequence |
| Centromeres | Mostly gaps | Updated representations |
| Common use | Older datasets, many legacy VCFs | Current default for new pipelines |

*Table 1 — Practical differences between the two human builds most projects still have to reconcile.*

## Keeping builds consistent

The practical measures are unglamorous. Record the build (and the annotation release) with every result file, in the file name or metadata rather than only in a notebook. Convert once, at the boundary of a project, and verify a sample of positions afterwards instead of trusting the conversion silently. And treat a mixed-build dataset as a data-quality problem: merging VCFs written against different builds produces callsets that look complete and are not. In practice, most coordinate confusion in reviews traces back to a build that was recorded nowhere.

## On the platform

`nf-core/sarek` selects the reference with `--genome`, with GRCh37 and GRCh38 both available as prepared references, so mapping, recalibration and variant calling run against the same build throughout the workflow. The pipeline, its parameters and its containers are described at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab the selected reference is shown in the run parameters, so the build of every output can be traced back to the run configuration.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Schneider et al. (2017), *BMC Genomics* — [doi:10.1186/s12864-017-3787-7](https://doi.org/10.1186/s12864-017-3787-7)
- Church et al. (2011), *PLoS Biology* — [doi:10.1371/journal.pbio.1001091](https://doi.org/10.1371/journal.pbio.1001091)
- Zerbino et al. (2018), *Nucleic Acids Research* — [doi:10.1093/nar/gkx1098](https://doi.org/10.1093/nar/gkx1098)
- Haeussler et al. (2019), *Nucleic Acids Research* — [doi:10.1093/nar/gky1084](https://doi.org/10.1093/nar/gky1084)
- Moon et al. (2026), *International Journal of Molecular Sciences* — [doi:10.3390/ijms272210305](https://doi.org/10.3390/ijms272210305)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
