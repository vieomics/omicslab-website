---
slug: 16s-full-length-vs-short-read
title: "Full-length or short-read 16S: the choice changes the answer, not just the cost"
description: "Short amplicons are cheap and well understood; full-length 16S on Nanopore resolves more species but carries more error. A short guide to choosing by question rather than by price."
tags: [metagenomics, sequencing, article]
authors: [vieomics]
image: ./imgs/16s-full-length-vs-short-read-cover.jpg
citations:
  - "https://doi.org/10.1038/nmeth.3869"
  - "https://doi.org/10.1038/s41467-019-13036-1"
  - "https://doi.org/10.1038/s41587-019-0209-9"
---

:::info
Both methods sequence the same marker gene. A short amplicon reads one or two variable regions; full-length 16S reads the whole gene on Nanopore. The trade is resolution against error rate and cost — and the right choice depends on whether you need genus-level composition or species-level attribution.
:::

## What each method sees

A V3–V4 amplicon covers roughly 460 bp and resolves genus reliably, species inconsistently. The full-length gene (~1,500 bp) contains all nine variable regions, which is where strain-level differences live. Studies comparing the two report better species-level resolution from full-length reads, with the caveat that database and primer choices still dominate the result [2].

Short-read amplicon data also benefits from a decade of tooling: DADA2 and similar methods produce amplicon sequence variants with an explicit error model [1], and the reference databases are built around the same regions.

## Where full-length costs more

- **Error rate.** Nanopore reads carry indels; the analysis needs a suitable error model and, often, more filtering.
- **Throughput and price.** Fewer reads per run; per-sample cost is higher than a short amplicon.
- **Database match.** Full-length references are less complete than the short-region ones, so a "best hit" can still be wrong.
- **Analysis maturity.** Fewer validated pipelines, and the choice of classifier matters more.

## Choosing by question

- **Composition across groups, many samples** → short amplicon, more replicates.
- **Species or strain attribution, fewer samples** → full-length 16S, with a documented classifier.
- **Both** → run a short amplicon for breadth and full-length on a subset to check resolution.
- **Functional questions** → neither; use shotgun metagenomics.

Whichever route, report the primers, the region, the classifier, the database version and the read counts after filtering. Those five items decide whether two studies are comparable.

## Practice

Length statistics are the first check before any classification decision. The example writes 50 full-length amplicons and asks `seqkit stats` for the summary, which is the same command you would run on a real run.

![Workflow: amplicons through seqkit stats to length and N50](./imgs/16s-workflow.svg)

*Figure — N50 answers a narrower question than the classifier: did the run produce full-length amplicons at all?*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/seqkit-16s-stats
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/amplicons.fasta
seqkit stats -a data/amplicons.fasta
```

Expected summary (columns trimmed):

```text
num_seqs  sum_len  min_len  avg_len  max_len  N50
50        68,408   1,206    1,368.2  1,589    1,347
```

The synthetic sequences are random, so GC is near 50% and there are no gaps; on real data the same command exposes fragmentation, short reads and length distributions that a classification table hides.

Full example: [seqkit-16s-stats](https://github.com/vieomics/solutions/tree/main/seqkit-16s-stats).

## On the platform

Both designs are supported by `nf-core/ampliseq`, which handles primer trimming, ASV inference and taxonomic assignment for short and full-length amplicons ([nf-co.re/ampliseq](https://nf-co.re/ampliseq)).

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Planning a microbiome study?** Omicslab runs amplicon and shotgun workflows on the platform, from raw reads to tables. [Contact us](/contact) to choose the design.
:::

## References

1. Callahan BJ, McMurdie PJ, Rosen MJ, et al. (2016). DADA2: high-resolution sample inference from Illumina amplicon data. *Nature Methods* 13:581–583. [doi:10.1038/nmeth.3869](https://doi.org/10.1038/nmeth.3869)
2. Johnson JS, Spakowicz DJ, Hong BY, et al. (2019). Evaluation of 16S rRNA gene sequencing for species and strain-level microbiome analysis. *Nature Communications* 10:5029. [doi:10.1038/s41467-019-13036-1](https://doi.org/10.1038/s41467-019-13036-1)
3. Bolyen E, Rideout JR, Dillon MR, et al. (2019). Reproducible, interactive, scalable and extensible microbiome data science using QIIME 2. *Nature Biotechnology* 37:852–857. [doi:10.1038/s41587-019-0209-9](https://doi.org/10.1038/s41587-019-0209-9)
