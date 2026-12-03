---
slug: viral-genomics-workflow
title: "A viral genomics workflow from reads to consensus"
description: "What happens between a virus sample and a consensus genome: read processing, mapping, variant calling and the decisions in between. We describe the stages and the checkpoints where results can be misled."
tags: [viral-genomics, virus-sequencing, article]
authors: [vieomics]
image: ./imgs/viral-genomics-workflow-cover.jpg
---

:::info
Turning sequencing reads from a virus sample into a consensus genome involves a series of small decisions — trimming, reference choice, mapping settings, variant thresholds — and each one leaves a mark on the result. This post walks through a typical read-to-consensus workflow and describes the checkpoints where we look at intermediate outputs before accepting a genome.
:::

## From sample to reads

Virus genomes can be sequenced in two broad ways: an amplicon panel that enriches a known viral genome, or a metagenomic approach that sequences everything in the sample and filters afterwards. Amplicon sequencing is the common route when the pathogen and its diversity are reasonably well characterised; the multiplex PCR protocol published for MinION and Illumina sequencing of Zika and other virus genomes is one widely reused design [1]. The two routes differ in what can go wrong. In an amplicon run, primer-binding sites bias which regions are recovered; in a metagenomic run, the viral fraction may be a small percentage of reads, so host subtraction and depth become the limiting questions. At read level we check adapter content, per-cycle quality and total depth against the target coverage of the protocol in use.

## Mapping and reference choice

Reads are aligned to a reference genome with BWA-MEM or minimap2 for long reads. The reference matters more than it first appears: an outdated or divergent reference spreads the alignment around indels and can push variant callers toward false calls. For amplicon data, primer sequences are trimmed from the alignments with tools such as ivar or bamclipper, because untrimmed primers can generate apparent variants at primer sites [2]. At this stage we look at depth uniformity across the genome rather than only mean depth; a genome with 1,000× average depth and a 500-base hole in the middle is not a finished result.

## Variant calling and consensus

Variant calling typically works from a pileup, reporting the alleles at each position together with their frequencies and supporting depth. A consensus genome is then the majority call at each position, with positions below a depth or quality threshold masked as ambiguous. The masking threshold deserves attention: it sets how much of the genome is actually asserted in the final sequence. Within-sample variants above a reported frequency threshold can be exported separately, since a single consensus string collapses intrahost diversity by construction [2]. Once the consensus is accepted, lineage or clade assignment tools place it in a reference phylogeny and give a label such as a pango lineage [3].

| Stage | Common tools | Output we check |
|---|---|---|
| Read QC and trimming | fastp, cutadapt | adapter content, per-cycle quality, depth |
| Primer trimming (amplicon) | ivar, bamclipper | apparent variants near primer sites |
| Mapping | BWA-MEM, minimap2 | depth uniformity, coverage gaps |
| Variant calling | ivar variants, bcftools | allele frequency, depth at variant |
| Consensus | bcftools consensus, ivar consensus | masked bases, ambiguous regions |

*Table 1 — Typical stages of a viral read-to-consensus workflow and the intermediate outputs we review.*

## On the platform

nf-core/viralrecon implements this shape of workflow — QC, trimming, mapping, variant calling and consensus — for Illumina and Nanopore data, originally developed around SARS-CoV-2 and configurable for other viral genomes [4]. On Omicslab it runs as an analysis job on private datasets, with the reference, primer bed and parameter versions recorded alongside the results so a genome can be regenerated later.

## What a consensus genome does not show

A consensus genome is a summary, not the sample. Minority variants are dropped, mixtures can produce a plausible-looking but chimeric sequence, and coverage statistics hide the distribution of errors across positions. Where diversity matters, frequency-level reporting is the more faithful output. Finally, a genome places a sample in a phylogeny; inferring transmission from that placement is a hypothesis that has to be tested against epidemiological information, not a conclusion carried in the sequence itself.

:::info
**Have your own data?** Omicslab runs pathogen genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Quick J, Grubaugh ND, Pullan ST, et al. Multiplex PCR method for MinION and Illumina sequencing of Zika and other virus genomes directly from clinical samples. *Nat Protoc.* 2017;12(6):1261–1276. [doi:10.1038/nprot.2017.066](https://doi.org/10.1038/nprot.2017.066)
- Grubaugh ND, Gangavarapu K, Quick J, et al. An amplicon-based sequencing framework for accurately measuring intrahost virus diversity using PrimalSeq and iVar. *Genome Biol.* 2019;20(1):8. [doi:10.1186/s13059-018-1618-7](https://doi.org/10.1186/s13059-018-1618-7)
- O'Toole Á, Scher E, Underwood A, et al. Assignment of epidemiological lineages in an emerging pandemic using the pangolin tool. *Virus Evol.* 2021;7(2):veab064. [doi:10.1093/ve/veab064](https://doi.org/10.1093/ve/veab064)
- `nf-core/viralrecon`: [https://nf-co.re/viralrecon](https://nf-co.re/viralrecon)
