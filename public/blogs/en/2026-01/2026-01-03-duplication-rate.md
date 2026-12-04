---
slug: duplication-rate
title: "Duplicate reads: what the duplication rate measures and when to act"
description: "Where duplicate reads come from, what the duplication rate can and cannot tell you about a library, and when marking or removing duplicates changes results."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/duplication-rate-cover.jpg
---

:::info
A duplication rate appears in almost every sequencing QC report, yet it is read in different ways: as a defect of the library, as a measure of sequencing depth, or as an artefact to remove. None of these is accurate on its own. The rate is a proxy for library complexity, its expected value depends on the library type, and the decision that follows is usually to mark duplicates rather than delete them.
:::

<!--truncate-->

## Where duplicates come from

Two reads are called duplicates when they are judged to originate from the same original fragment. The most common route is PCR: during library amplification, one fragment is copied many times, and each copy is sequenced separately. A second route is optical duplication, where neighbouring clusters on the flow cell come from the same template and are flagged by their physical coordinates.

![PCR temperature profile with template molecules at each stage and the growing number of copies](./imgs/pcr-amplification-cycle.png)

*Figure — The PCR cycle behind the first route: the duplex separates, primers anneal and each strand is extended, so the few templates at the start end up represented by the many copies on the right. Source: Wikimedia Commons, [File:202202 PCR cycle.svg](https://commons.wikimedia.org/wiki/File:202202_PCR_cycle.svg); DataBase Center for Life Science (DBCLS), CC BY 4.0 (rendered from SVG to PNG).*

Both routes produce reads with the same or nearly the same alignment coordinates. Alignment-based tools such as Picard MarkDuplicates or sambamba therefore infer duplicates from mapped position and orientation, not from sequence identity — two genuinely different fragments can coincide by chance, especially in small genomes.

## What the rate measures

The duplication rate is, in effect, an estimate of how many molecules the library contained relative to the sequencing depth. A low rate suggests the library had enough distinct fragments that the sequencer rarely sampled the same molecule twice. A high rate suggests the library was amplified heavily, started from little material, or simply was sequenced deeper than its complexity supports.

That interpretation also sets the limits. The rate says little about base-level accuracy: a duplicate read is not more error-prone than a unique one, it is just not independent evidence. And because the rate depends on both library and depth, comparing rates between samples with different depths is only a rough comparison.

## When to act

For most whole-genome germline analyses, duplicates are marked and excluded from calling rather than deleted from the file — the GATK best-practice workflow documented by DePristo et al. marks them at this stage and keeps the alignment otherwise intact. For targeted panels and amplicon libraries, high duplicate rates are expected and removing all coordinate-duplicates can strip away the signal, since many fragments share intended start sites.

When the question is low-frequency variant detection or molecule counting, coordinate-based marking is not enough, and unique molecular identifiers (UMIs) are used to tag the original molecule before amplification; the study of Kivioja et al. formalised this counting approach. Duplicate handling is therefore a consequence of the experimental design, not a fixed parameter.

![Tagged molecule amplified into a family of reads that is collapsed to a consensus sequence](./imgs/duplex-tag-family-consensus.png)

*Figure — Tag-based family collapsing: the molecule is tagged before amplification, the reads carrying the same tag are grouped into a family, and the family is reduced to a consensus sequence, shown here in the duplex sequencing scheme. Source: Wikimedia Commons, [File:Duplex sequencing overview alphabeta fix.svg](https://commons.wikimedia.org/wiki/File:Duplex_sequencing_overview_alphabeta_fix.svg); author Arezoo Mohajeri, CC BY-SA 4.0 (rendered from SVG to PNG, resized to 1200 px wide).*

| Library type | Typical rate | Usual handling |
|---|---|---|
| Whole genome, low depth | Low | Mark and ignore in calling |
| Whole exome / targeted capture | Moderate to high | Mark; interpret with capture design in mind |
| Amplicon panels | Very high | Do not deduplicate by coordinates alone |
| UMI-tagged libraries | Reported after UMI consensus | Collapse by UMI, not coordinates |

*Table 1 — Expected duplicate behaviour and handling across common library types.*

## Practice

The generator writes 100 read pairs and then 100 exact copies of them, so the duplicate rate is known before marking: 50%. The example shows the part that usually goes wrong — marking needs mate information, which means name-sorting and `fixmate -m` before coordinate sorting.

![Workflow: pairs plus copies, fixmate and markdup, flagstat counts](./imgs/duplication-workflow.svg)

*Figure — Exact copies make the expected rate checkable; the pipeline is what the example is teaching.*

Test data:

```text
orig_0  99   ref  100  60  100M  =  300   300  GGATGAAGGCTTCCGATCCGTCGTCGCGTCGTAGTTAAAAGCTT
orig_0  147  ref  300  60  100M  =  100  -300  GGATGAAGGCTTCCGATCCGTCGTCGCGTCGTAGTTAAAAGC
```

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/duplication-markdup
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
samtools sort -n -o namesort.bam data/reads.sam
samtools fixmate -m namesort.bam fixmate.bam
samtools sort -o possort.bam fixmate.bam
samtools markdup possort.bam markdup.bam
samtools flagstat markdup.bam
```

Expected:

```text
200 + 0 duplicates
400 + 0 in total (QC-passed reads + QC-failed reads)
```

Marking is not removal. `samtools view -F 1024` drops the flagged reads, and that is a separate decision: duplicates are informative for coverage and for library quality.

Full example: [duplication-markdup](https://github.com/vieomics/solutions/tree/main/duplication-markdup).

## On the platform

`nf-core/sarek` marks duplicates with GATK MarkDuplicates during preprocessing and reports the resulting metrics in the MultiQC summary; the step can also be used as an entry point with `--step markduplicates`. The pipeline, its parameters and its containers are described at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, so the duplicate metrics are available in the run report before variant calling proceeds.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- DePristo et al. (2011), *Nature Genetics* — [doi:10.1038/ng.806](https://doi.org/10.1038/ng.806)
- Kivioja et al. (2012), *Nature Methods* — [doi:10.1038/nmeth.1778](https://doi.org/10.1038/nmeth.1778)
- Tarasov et al. (2015), *Bioinformatics* — [doi:10.1093/bioinformatics/btv098](https://doi.org/10.1093/bioinformatics/btv098)
- Li et al. (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
