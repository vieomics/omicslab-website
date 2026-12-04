---
slug: sequencing-depth
title: "Choosing sequencing depth"
description: "Sequencing depth is often quoted as a single number, but what a given depth is worth depends on the analysis, the genome and the noise level of the experiment. This post outlines the depth ranges reported for common designs and the checks that show whether more reads would change anything."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/sequencing-depth-cover.jpg
---

:::info
Depth is the average number of reads covering each base, or the number of reads per sample for expression work. It is the budget variable of a sequencing project: raising it raises the price roughly linearly, and the benefit is not linear. What depth buys depends on the question — error redundancy for assembly, sensitivity for rare variants, statistical power for differential expression — and each of these saturates at a different point. This post collects the depth ranges commonly reported for a few designs and the signals that indicate when more depth stops helping.
:::

## What depth measures

Depth is reported either as average coverage per base — 30x means each base is spanned by thirty reads on average — or as the number of mapped reads per sample, which is the natural unit for RNA-seq. The two are related but not identical: for coverage, breadth matters as much as the mean, and a genome with 30x average can still contain large gaps. For expression work, what matters is reads assigned to each transcript, and read length and fragment distribution change how efficiently depth converts into per-transcript counts (Sims et al. 2014).

![Paired-end reads mapped along a reference genome](./imgs/paired-end-reads-mapped.png)

*Figure — Paired-end reads mapped to a reference: the depth at a position is the number of read rows covering it, and that count varies along the reference instead of holding one value. Source: Wikimedia Commons, [File:Mapping Reads.png](https://commons.wikimedia.org/wiki/File:Mapping_Reads.png); author Suspencewl, CC0.*

## What depth buys, per analysis

Each analysis saturates at its own point. Whole-genome variant calling in the germline is usually adequate in the 25–35x range for human data; most additional reads mostly repeat evidence for variants already found. Detecting low-frequency variants in a mixed population needs depth proportional to the inverse of the frequency plus a margin, which is why panels rather than whole genomes are the usual vehicle for frequencies near one percent. For differential expression, studies indicate that once per-sample read counts pass a moderate threshold, additional biological replicates change power far more than additional depth (Liu et al. 2014; Schurch et al. 2016).

![N50 length plotted against sequencing coverage for eight de novo assemblers](./imgs/assembly-n50-versus-coverage.jpg)

*Figure — N50 length against coverage for eight de novo assemblers over a range of 50× to 2000×. In most panels the contiguity gain flattens once coverage leaves the low range, while ALLPATHS-LG falls instead; the two series are not identified in the source file. Source: Wikimedia Commons, [File:N50 Length.jpg](https://commons.wikimedia.org/wiki/File:N50_Length.jpg); author Mindaugas, CC BY-SA 3.0.*

| Design | Depth commonly reported | What deeper reads add |
|---|---|---|
| Germline variant calling (human WGS) | ~30x | marginal; breadth matters more than mean |
| Whole-exome variant calling | ~100x over target | a little; capture efficiency limits the gain |
| Low-frequency variant detection (mixed samples) | 1000x and more, targeted | scales with desired frequency threshold |
| Differential expression (bulk RNA-seq) | 10–30 million reads per sample | little after ~20 million; replicates buy more power |

*Table 1 — Depth ranges that appear in the literature for four common designs, and what additional depth is worth in each.*

## Where diminishing returns start

The clearest signal that depth is no longer buying information is a duplication or multimapping fraction that grows in step with the added reads: the new coverage is spent on the same loci. For RNA-seq, comparisons of more sequence against more replicates show the power curve flattening well before most budgets run out (Liu et al. 2014). Depth also cannot repair library problems: reads lost to adapter contamination, low complexity, or a failed amplification are not replaced by deeper sequencing of the same library, and a dataset sequenced twice as deep with the same library has the same biases, only less noise.

## Deciding for a given project

The usual approach is to work backwards from the smallest signal the project must detect: a variant frequency, a fold change, or a minimum coverage for assembly continuity. That determines the design more than a depth number does — for instance, a fixed sample budget spent on more replicates rather than deeper sequencing is often the better call for differential expression, and the reverse holds for rare-variant detection. When depth has already been decided by an existing dataset, the checks are the duplication rate, the breadth-versus-mean coverage curve, and per-gene or per-region count distributions, which together show whether the measured depth matches the depth the design assumed.

## Practice

Depth is easy to state and easy to misread. The example fixes both sides: one 1 kb reference and 300 reads of 100 bp, so the expected mean is 30x and every deviation comes from the reads, not from the arithmetic.

![Workflow: reference and reads, samtools, mosdepth summary](./imgs/coverage-workflow.svg)

*Figure — With a known reference length and read count, the mean depth is checkable by hand.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/coverage-mosdepth
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
samtools view -b data/reads.sam | samtools sort -o results/reads.bam
samtools index results/reads.bam
mosdepth results/coverage results/reads.bam
```

Expected:

```text
chrom  length  bases   mean  min  max
ref    1000    30000   30.00 0    34
```

Mean 30x with `min 0` is the normal case, not a bug: the first and last positions are covered by fewer reads. Report the distribution or breadth when the decision depends on uniform coverage.

Full example: [coverage-mosdepth](https://github.com/vieomics/solutions/tree/main/coverage-mosdepth).

## On the platform

[nf-core/rnaseq](https://nf-co.re/rnaseq) reports per-sample alignment and feature counts as part of the run, so the read counts feeding a depth decision are produced alongside the analysis rather than afterwards. On Omicslab the pipeline runs as an Analysis job, and the metrics land in the same place as the results they explain.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Sims D, Sudbery I, Illott NE, Heger A, Ponting CP. Sequencing depth and coverage: key considerations in genomic analyses. *Nature Reviews Genetics.* 2014;15(2):121–132. [doi:10.1038/nrg3642](https://doi.org/10.1038/nrg3642)
- Liu Y, Zhou J, White KP. RNA-seq differential expression studies: more sequence or more replication? *Bioinformatics.* 2014;30(3):301–304. [doi:10.1093/bioinformatics/btt688](https://doi.org/10.1093/bioinformatics/btt688)
- Schurch NJ, Schofield P, Gierliński M, et al. How many biological replicates are needed in an RNA-seq transcriptomic experiment? *RNA.* 2016;22(6):839–851. [doi:10.1261/rna.053959.115](https://doi.org/10.1261/rna.053959.115)
- The 1000 Genomes Project Consortium. A global reference for human genetic variation. *Nature.* 2015;526(7571):68–74. [doi:10.1038/nature15393](https://doi.org/10.1038/nature15393)
