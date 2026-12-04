---
slug: bacterial-assembly-qc
title: "Quality control for bacterial genome assemblies"
description: "Size, contiguity, completeness, contamination and base accuracy are separate questions. This post describes the assembly checks that are run, the thresholds used as a starting point, and what each metric can hide."
tags: [genomics, genome-assembly, sequencing, article]
authors: [vieomics]
image: ./imgs/bacterial-assembly-qc-cover.jpg
---

:::info
Assembly quality control decides whether downstream results can be trusted. For bacterial isolates the usual checks are size, contiguity, completeness, contamination and base-level accuracy. No single metric covers all of them, and a good N50 can hide a contaminated or incomplete assembly. This post describes the checks that are run and the thresholds treated as a starting point.
:::

## Size and contiguity

The first comparison is the expected genome size for the species, allowing for plasmids. A total length far above or below that range suggests contamination, a missing replicon or a collapsed repeat. QUAST reports the number of contigs, total length, N50, L50, largest contig and GC content. N50 ([what N50 describes](/en/blogs/n50-and-assembly-metrics)) is a measure of contiguity, not of correctness: it rises with assembly size and repeat content, and is not comparable between species.

## Completeness and contamination

BUSCO estimates completeness from a lineage-specific set of conserved genes, for bacteria a `bacteria_odb` lineage set. CheckM2 predicts completeness and contamination from a machine-learning model trained on genomes. The MIMAG thresholds of ≥90% completeness and ≤5% contamination were written for metagenome-assembled genomes and are a reasonable minimum for isolates as well, not a certificate of quality. rRNA and tRNA genes and the average nucleotide identity to the type strain are also checked.

## Base accuracy and structure

Mapping the reads back to the assembly shows whether coverage is even and whether the assembly is supported across its length. Regions of zero coverage may be contamination; regions of doubled coverage may be collapsed repeats. K-mer-based estimates, for example with [Merqury](https://github.com/marbl/merqury), give a reference-free view of base accuracy. Long-read assemblies have different error profiles, mostly small indels in homopolymers, and should be judged with that in mind.

| Check | What it can reveal |
|---|---|
| Total length vs expected | Missing replicons, contamination |
| N50 and number of contigs | Fragmentation, not correctness |
| BUSCO and CheckM2 | Completeness and contamination |
| Read mapping and coverage | Misassemblies, unsupported regions |

*Table 1 — The assembly checks reported, and the problem each one addresses.*

## Practice

QUAST becomes useful when there is a reference to compare against. The example writes a 5 kb reference and a two-contig draft with one SNP and a 5 bp deletion planted in the first contig, so the report has a known answer.

![Workflow: reference and draft, QUAST, metrics report](./imgs/assembly-qc-workflow.svg)

*Figure — N50 alone says how contiguous the assembly is; the reference says whether it is right.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/assembly-qc-quast
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --ref data/ref.fa --assembly data/assembly.fa
quast data/assembly.fa -r data/ref.fa -o results/quast --min-contig 50
```

Expected report, first rows:

```text
# contigs          2
Total length       4995
Reference length   5000
N50                2500
Genome fraction (%) 99.9
# mismatches       1
# indels           1
```

![QUAST report: genome fraction 100%, N50 2500, total length 4995 of 5000 bp](./imgs/assembly-quast.png)

*Figure — The QUAST report for the example. Genome fraction and mismatch counts appear only because `-r` supplied a reference.*

The planted deletion removes five bases, which is why the total is 4,995 rather than 5,000. Without `-r`, the same command reports N50 and lengths but not mismatches or genome fraction — the numbers that tell you whether to trust the contigs.

Full example: [assembly-qc-quast](https://github.com/vieomics/solutions/tree/main/assembly-qc-quast).

## On the platform

Assembly and its quality control can be run together with [nf-core/bacass](https://nf-co.re/bacass), which includes QUAST and BUSCO in the standard workflow. On Omicslab it runs as an analysis job, so the metrics and the assembly are stored alongside each other and can be compared across runs.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Gurevich A, Saveliev V, Vyahhi N, Tesler G. QUAST: quality assessment tool for genome assemblies. *Bioinformatics.* 2013;29(8):1072–1075. [doi:10.1093/bioinformatics/btt086](https://doi.org/10.1093/bioinformatics/btt086)
- Manni M, Berkeley MR, Seppey M, Simão FA, Zdobnov EM. BUSCO update: novel and streamlined workflows along with broader and deeper phylogenetic coverage for scoring of eukaryotic, prokaryotic, and viral genomes. *Mol Biol Evol.* 2021;38(10):4647–4654. [doi:10.1093/molbev/msab199](https://doi.org/10.1093/molbev/msab199)
- Chklovski A, Parks DH, Woodcroft BJ, Tyson GW. CheckM2: a rapid, scalable and accurate tool for assessing microbial genome quality using machine learning. *Nat Methods.* 2023;20(8):1203–1212. [doi:10.1038/s41592-023-01940-w](https://doi.org/10.1038/s41592-023-01940-w)
- Bowers RM, Kyrpides NC, Stepanauskas R, et al. Minimum information about a single amplified genome (MISAG) and a metagenome-assembled genome (MIMAG) of bacteria and archaea. *Nat Biotechnol.* 2017;35(8):725–731. [doi:10.1038/nbt.3893](https://doi.org/10.1038/nbt.3893)
