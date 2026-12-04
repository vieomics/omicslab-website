---
slug: vfdb-virulence-factors
title: "Annotating virulence factors with VFDB"
description: "VFDB is a curated reference database of bacterial virulence factors. This post describes what it contains, how homology searches assign a function, and which checks we run before reporting a hit."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/vfdb-virulence-factors-cover.jpg
---

:::info
VFDB (Virulence Factor Database) is a curated collection of bacterial virulence factors with links to the mechanisms they belong to. A search against it assigns a probable function to a protein, not a phenotype to a strain. This post describes the database, how matches are made, and the checks before a hit goes into a report.
:::

## What the database contains

VFDB separates an experimentally verified core dataset from a larger set of predicted homologs. Entries are organised by mechanism: adherence, invasion, motility, secretion systems, toxins, immune evasion and others. The 2022 release introduced a general classification scheme with structured categories, which makes it easier to summarise hits by function rather than by gene name.

## How a match is assigned

Most workflows predict proteins from contigs, then compare them with DIAMOND or BLASTP against the VFDB protein set. Some families are better detected with profile HMMs. The parameters are not neutral: a permissive identity threshold returns distant homologs, while a strict one misses divergent alleles. We record the database version, the search tool, the identity and the alignment coverage for every hit, because a result cannot be reproduced without them. `nf-core/funcscan` runs several of these screens, including VFDB-based annotation, in one workflow.

| Field | Why it is recorded |
|---|---|
| VFDB accession and category | Ties the hit to a curated entry and mechanism |
| Identity and coverage | Separates close matches from partial or remote ones |
| Contig and coordinates | Shows whether the gene is complete or at a boundary |
| Database version | Makes the result reproducible |

*Table 1 — The fields we keep for each virulence-factor hit.*

## Reading the output with care

A hit indicates that a gene is present and resembles a known factor. It does not show that the gene is expressed, that the protein is functional, or that the isolate causes disease. Several factors are also common in non-pathogenic genomes; flagellar and capsule genes are not evidence of virulence on their own. Partial matches at contig ends are frequent in short-read assemblies and should be reported as incomplete rather than counted as full genes. Finally, the database is richer for well-studied pathogens, so absence of a hit is weaker evidence than presence.

Where a phenotype is available, we state disagreements with the genotype rather than resolving them by assumption.

## Practice

Fourteen VFDB hits across six virulence categories are filtered at 80% identity and 70% coverage, then counted per mechanism.

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run vfdb
```

Expected output:

```text
vf_category     hits  passing
--------------  ----  -------
adherence       3     2
immune evasion  3     2
invasion        2     2
motility        2     1
secretion       2     1
toxin           2     2
total           14    10

rejected_gene  reason
-------------  ------------------
bap            identity 76.2 < 80
sctC           coverage 64 < 70
hag            identity 74.3 < 80
pnuC           coverage 41 < 70

thresholds: identity >=80, coverage >=70 | core set 9, backup set 1
```

- Ten of fourteen hits survive, and each rejection names the threshold it failed, so a hit that is missing from the report can be traced rather than guessed.
- The category profile moves with the threshold: at 74% identity, `bap` and `hag` would return and adherence and motility would each gain a hit.
- One passing hit comes from the backup set of predicted homologs instead of the experimentally verified core set, and the two should not be reported with the same confidence.
- An empty category would mean no hit above threshold, not that the isolate lacks the mechanism.

Full example: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## On the platform

The VFDB screen can be run through [nf-core/funcscan](https://nf-co.re/funcscan), which also covers AMR genes and biosynthetic gene clusters. On Omicslab it runs as an analysis job, with the database version and parameters kept with the results.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Chen L, Yang J, Yu J, Yao Z, Sun L, Shen Y, Jin Q. VFDB: a reference database for bacterial virulence factors. *Nucleic Acids Res.* 2005;33(Database issue):D325–D328. [doi:10.1093/nar/gki008](https://doi.org/10.1093/nar/gki008)
- Liu B, Zheng D, Zhou S, Chen L, Yang J. VFDB 2022: a general classification scheme for bacterial virulence factors. *Nucleic Acids Res.* 2022;50(D1):D912–D917. [doi:10.1093/nar/gkab1107](https://doi.org/10.1093/nar/gkab1107)
- Buchfink B, Xie C, Huson DH. Fast and sensitive protein alignment using DIAMOND. *Nat Methods.* 2015;12(1):59–60. [doi:10.1038/nmeth.3176](https://doi.org/10.1038/nmeth.3176)
- `nf-core/funcscan`: [https://nf-co.re/funcscan](https://nf-co.re/funcscan)
