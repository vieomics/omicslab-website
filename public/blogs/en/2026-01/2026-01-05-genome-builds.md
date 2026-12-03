---
slug: genome-builds
title: "Genome builds: GRCh37 versus GRCh38 and why coordinates break"
description: "What a genome build is, what changed between GRCh37 and GRCh38, and why a BED file or a variant position can point somewhere else after a build change."
authors: [vieomics]
tags: [genome-builds, reference-genome, article]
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

| | GRCh37 | GRCh38 |
|---|---|---|
| Released | 2009 | 2013 |
| Alternate loci | Few | Many more, incl. novel sequence |
| Centromeres | Mostly gaps | Updated representations |
| Common use | Older datasets, many legacy VCFs | Current default for new pipelines |

*Table 1 — Practical differences between the two human builds most projects still have to reconcile.*

## Keeping builds consistent

The practical measures are unglamorous. Record the build (and the annotation release) with every result file, in the file name or metadata rather than only in a notebook. Convert once, at the boundary of a project, and verify a sample of positions afterwards instead of trusting the conversion silently. And treat a mixed-build dataset as a data-quality problem: merging VCFs written against different builds produces callsets that look complete and are not. In our experience, most coordinate confusion in reviews traces back to a build that was recorded nowhere.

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
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
