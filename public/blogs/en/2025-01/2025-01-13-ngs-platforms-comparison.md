---
slug: ngs-platforms-comparison
title: "Comparing sequencing platforms: Illumina, Nanopore and MGI by study design"
description: "Read length, error mode, throughput and cost structure separate the three main platform families. A comparison framed around the questions each design has to answer."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/ngs-platforms-comparison-cover.jpg
---

:::info
A sequencing platform is chosen twice: once when a study is designed and again when the budget is fixed. Comparison tables usually list read length and output per run, but the properties that decide a project are narrower — whether the measurement can span the region of interest, which error mode dominates, how much sample is needed, and what the analysis costs after the run. The three families below are compared on those properties rather than ranked. Figures are typical ranges; chemistry and instrument versions move them.
:::

## The measurement comes before the instrument

No platform is best in general. Short reads sample a molecule in fragments; long reads follow a molecule from end to end. Most other differences follow from that one: how evenly coverage accumulates, whether repeats can be crossed, which errors dominate, and which assemblies or variant calls are defensible from the data.

## Illumina: short reads at depth

Illumina instruments sequence by synthesis with reversible terminators. A typical run returns 2×100–150 bp reads, substitution errors dominate, and most bases exceed Q30 ([what that score means](/en/blogs/phred-quality-scores)). Output ranges from a few million reads on a benchtop instrument to billions on a production instrument, which is what makes deep coverage of large genomes routine (Goodwin et al., 2016; Hu et al., 2021).

The limitation is geometric. A 150 bp read cannot cross a repeat longer than 150 bp, and pairing extends that only to the fragment length. Structural variants, tandem repeats, segmental duplications and phasing are therefore inferred from depth and discordant pairs rather than observed directly. For SNP and indel discovery at scale that inference is well characterised; for rearrangements in repetitive regions it is where short-read studies most often stop.

## MGI: a second short-read chemistry

MGI's DNBSEQ platforms produce short reads through DNA nanoballs and combinatorial probe-anchor synthesis. In a side-by-side whole-genome comparison with Illumina HiSeq 2500, Korostin et al. (2020) reported high concordance for SNP and indel calls, with differences in error profile and coverage uniformity rather than a clear accuracy gap.

For a study, the practical differences are supply, price, batching and whether the local analysis stack has been validated on that error profile. Reads of the same class pass through the same aligners and variant callers, but parameters and filters should be re-checked on a pilot rather than assumed to transfer.

## Oxford Nanopore: length as the measurement

Nanopore instruments detect current changes as a nucleic acid strand passes through a pore. Read length is set by the molecule rather than by a cycle count: routine runs produce reads of tens of kilobases, and protocols exist for reads above 100 kb. Current chemistries and basecallers report modal raw accuracy of roughly 99%, with residual errors concentrated in homopolymers and indels (Jain et al., 2016).

Two consequences matter at the design stage. A single read can span a repeat, a breakpoint or a complete transcript, which turns several inference problems into direct observations (Logsdon et al., 2020). The same signal can also carry base-modification information, so methylation can be estimated without bisulfite conversion. The trade is a higher cost per gigabase, more run-to-run variability, and heavier computation for basecalling and assembly.

## Matching platform to study design

| Platform family | Typical read length | Dominant error mode | Fits well | Main constraint |
|---|---|---|---|---|
| Illumina | 2×100–300 bp | Substitutions | WGS, exomes, RNA-seq, amplicon panels at depth | Cannot span long repeats or resolve phase directly |
| MGI (DNBSEQ) | 2×100–200 bp | Substitutions, platform-specific profile | High-volume short-read work, supply diversification | Chemistry and error profile differ from Illumina; re-validate parameters |
| Oxford Nanopore | Kilobases to >100 kb | Indels, homopolymer errors | Structural variation, repeats, phasing, methylation, full-length RNA | Higher cost per Gb, heavier compute, more variable output |

*Table 1 — Properties that usually decide a platform choice, with the constraint each one imposes.*

A population study genotyping millions of SNPs is a short-read problem: depth is cheap and the variants are substitutions. Repeat expansions, balanced rearrangements, allele-specific expression and isoform structure need reads that cross the interval, which is where long reads answer directly what short reads estimate. Many projects end up hybrid, using short reads for depth and long reads for structure — a design decision rather than a fallback.

## On the platform

Short-read germline analysis runs as `nf-core/sarek` ([nf-co.re/sarek](https://nf-co.re/sarek)), covering alignment, variant calling and filtering for short-read data. Long-read DNA and RNA run as `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), from basecalled reads through quality control, alignment and transcript-level output. On Omicslab both are Analysis jobs, and the reference, platform and parameters are recorded with the results.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Goodwin, S., McPherson, J. D. & McCombie, W. R. (2016). Coming of age: ten years of next-generation sequencing technologies. *Nature Reviews Genetics*, 17, 333–351. [doi:10.1038/nrg.2016.49](https://doi.org/10.1038/nrg.2016.49)
- Hu, T., Chitnis, N., Monos, D. & Dinh, A. (2021). Next-generation sequencing technologies: an overview. *Human Immunology*, 82, 801–811. [doi:10.1016/j.humimm.2021.02.012](https://doi.org/10.1016/j.humimm.2021.02.012)
- Korostin, D. et al. (2020). Comparative analysis of novel MGISEQ-2000 sequencing platform vs Illumina HiSeq 2500 for whole-genome sequencing. *PLOS ONE*, 15, e0230301. [doi:10.1371/journal.pone.0230301](https://doi.org/10.1371/journal.pone.0230301)
- Jain, M., Olsen, H. E., Paten, B. & Akeson, M. (2016). The Oxford Nanopore MinION: delivery of nanopore sequencing to the genomics community. *Genome Biology*, 17, 239. [doi:10.1186/s13059-016-1103-0](https://doi.org/10.1186/s13059-016-1103-0)
- Logsdon, G. A., Vollger, M. R. & Eichler, E. E. (2020). Long-read human genome sequencing and its applications. *Nature Reviews Genetics*, 21, 597–614. [doi:10.1038/s41576-020-0236-x](https://doi.org/10.1038/s41576-020-0236-x)

- Cover image: [Illumina MiSeq sequencer](https://commons.wikimedia.org/wiki/File:Illumina_MiSeq_sequencer.jpg) — Konrad Förstner, Wikimedia Commons, CC0
