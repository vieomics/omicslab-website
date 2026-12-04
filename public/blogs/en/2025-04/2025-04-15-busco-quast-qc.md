---
slug: busco-quast-qc
title: "Assembly QC with QUAST and BUSCO: what the numbers mean"
description: "QUAST describes an assembly and BUSCO tests it against a lineage-specific gene set. The two answer different questions, and neither reports whether the assembly is correct."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/busco-quast-qc-cover.jpg
---

:::info
Two tools are usually reported together when an assembly is judged: QUAST, which describes it, and BUSCO, which tests it against a set of conserved genes. They answer different questions, and neither reports whether the assembly is correct. Read as a pair, with the reference and the lineage stated, they are informative; read as a single score, they are easy to misread.
:::

## Two questions, two tools

QUAST works from the assembly alone, or from the assembly plus a reference, and returns length, contiguity and — where a reference is available — completeness and error. BUSCO takes a curated set of genes expected to be present once per genome in a lineage, finds them in the assembly and counts how many survive intact.

Neither tool needs the other. QUAST can describe a fully contiguous assembly that has lost a plasmid; BUSCO can report a near-complete gene set for an assembly broken into hundreds of pieces. Both statements can be true at once.

## Reading QUAST output

The reference-free block is the one to read first: number of contigs, total length, largest contig, N50 and L50, GC content, and Ns per 100 kbp. N50 is a weighted median — half the assembly sits in contigs at least that long ([N50 and assembly metrics](/en/blogs/n50-and-assembly-metrics)). It rises with assembly size and with repeat content, so removing short contigs can raise N50 without adding a single base of information.

When a reference is supplied, QUAST adds genome fraction, NGA50, misassemblies, mismatches and indels per 100 kbp, and a duplication ratio. Those numbers inherit the reference's limitations: strain-specific sequence appears as mismatches, and regions absent from the reference vanish from the genome fraction rather than from the assembly.

## Reading BUSCO output

BUSCO reports four counts — complete single-copy, complete duplicated, fragmented and missing — for the lineage dataset chosen. Completeness is usually computed as complete over complete plus fragmented plus missing. The duplicated count is a separate signal and should not be folded into the percentage.

A missing BUSCO means either that the gene is absent from the assembly or that it is too divergent to be recognised. For a strain distant from the lineage set, divergence produces missing and fragmented entries in an assembly with no structural defect. Duplicated BUSCOs may indicate contamination or a collapsed haplotype, but some lineages carry genuine duplicates, so the list of duplicated genes is worth inspecting before drawing a conclusion.

## Four numbers that mislead

| Metric | Reported by | Question it answers | Common misreading |
|---|---|---|---|
| N50 | QUAST | half the assembly is in contigs this long | treated as correctness |
| Genome fraction | QUAST | how much of the reference is covered | reference gaps read as assembly gaps |
| BUSCO completeness | BUSCO | conserved genes recovered intact | treated as genome completeness |
| Duplicated BUSCOs | BUSCO | more than one copy found | always read as contamination |

*Table 1 — Four metrics reported for almost every assembly, and the reading each one invites.*

A high completeness with hundreds of contigs means the gene space is there but the structure is not resolved. A genome fraction near 100% alongside many misassemblies means the assembly covers the reference while joining the wrong pieces. BUSCO on a small lineage set tests that set, not the genome.

## Reporting a QC result

The tools and versions, the BUSCO lineage and mode (genome or protein), the reference accession when one was used, and a read-mapping summary against the assembly are reported. The MIMAG thresholds of ≥90% completeness and ≤5% contamination are a reasonable floor for a draft bacterial genome; they were written for metagenome-assembled genomes and do not certify a finished chromosome.

Metrics belong next to the assembly, not in a separate message. A number without its lineage dataset and tool version cannot be compared with anyone else's.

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

[nf-core/bacass](https://nf-co.re/bacass) runs QUAST and BUSCO on every assembly it produces and collects the results in one report, so contiguity and gene-space completeness are read together rather than in isolation. On Omicslab the pipeline runs as an Analysis job and the MultiQC report keeps the versions alongside the numbers.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs assembly and annotation on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Gurevich A, Saveliev V, Vyahhi N, Tesler G. QUAST: quality assessment tool for genome assemblies. *Bioinformatics.* 2013;29(8):1072–1075. [doi:10.1093/bioinformatics/btt086](https://doi.org/10.1093/bioinformatics/btt086)
- Simão FA, Waterhouse RM, Ioannidis P, Kriventseva EV, Zdobnov EM. BUSCO: assessing genome assembly and annotation completeness with single-copy orthologs. *Bioinformatics.* 2015;31(19):3210–3212. [doi:10.1093/bioinformatics/btv351](https://doi.org/10.1093/bioinformatics/btv351)
- Manni M, Berkeley MR, Seppey M, Simão FA, Zdobnov EM. BUSCO update: novel and streamlined workflows along with broader and deeper phylogenetic coverage for scoring of eukaryotic, prokaryotic, and viral genomes. *Molecular Biology and Evolution.* 2021;38(10):4647–4654. [doi:10.1093/molbev/msab199](https://doi.org/10.1093/molbev/msab199)
- Bowers RM, Kyrpides NC, Stepanauskas R, et al. Minimum information about a single amplified genome (MISAG) and a metagenome-assembled genome (MIMAG) of bacteria and archaea. *Nature Biotechnology.* 2017;35(8):725–731. [doi:10.1038/nbt.3893](https://doi.org/10.1038/nbt.3893)
