---
slug: blast-alternatives
title: "Beyond BLAST: when DIAMOND, MMseqs2 or HMMER fit better"
description: "BLAST remains the reference for sequence search. For large databases, short queries or remote homology, three alternatives change the trade-off — and each one changes what a hit means."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/blast-alternatives-cover.jpg
---

:::info
BLAST has been the default sequence search for more than three decades, and for a single query against a modest database it is still a reasonable choice. The alternatives discussed here are not replacements in general; they are different answers to different constraints. DIAMOND and MMseqs2 buy speed for large-scale searches, HMMER buys sensitivity to remote homology, and each of them changes the interpretation of a hit in ways that belong in the methods section.
:::

## What BLAST does and where it stops

BLAST+ seeds matches between the query and the database, extends them with a substitution matrix, and reports alignments with an E-value. The statistic is well understood, the output is familiar, and the implementation has been maintained for decades.

The limits are practical. Searching millions of proteins against a database of hundreds of millions is slow at protein-protein sensitivity, and the E-value depends on database size, so a threshold copied from a smaller search does not carry over. BLAST also compares sequences; it has no model of a family's position-specific conservation.

## DIAMOND: indexing both sides

DIAMOND indexes the query as well as the reference, which lets it avoid scanning the full database for every query, and it uses a reduced amino acid alphabet to make seeding cheaper. The original report described speedups of up to 20,000-fold over BLASTX on short reads at comparable sensitivity, and later versions narrowed the sensitivity gap further. That improvement was quantified in a later version, which reported protein alignments at tree-of-life scale in hours while matching BLASTP sensitivity (Buchfink et al., 2021).

It keeps BLAST-compatible output and modes (`blastp` and `blastx`), so it substitutes into existing pipelines with modest changes. The trade-off is that default settings are tuned for speed; `--sensitive` and `--very-sensitive` recover sensitivity at a cost, and the choice should be stated.

## MMseqs2: prefilter, then align

MMseqs2 separates the problem into a fast prefilter and a slower alignment stage, and stores results in a database format that allows reuse. It handles protein and nucleotide searches, iterative profile searches, and clustering. Linclust, its linear-time clustering mode, made it practical to cluster sets of hundreds of millions of sequences.

The same engine is used to build multiple sequence alignments for structure prediction, which is one reason it has become common outside metagenomics. Its sensitivity depends on the prefilter settings, so `--sensitivity` and the number of iterations belong in the record.

## HMMER: profiles instead of sequences

A profile hidden Markov model represents a family as a position-specific distribution over amino acids and gap probabilities, built from an alignment. `hmmsearch` scores sequences against such a model, `phmmer` builds a profile from a single query, and `jackhmmer` iterates. HMMER3 accelerates the search with a series of filters, which is what made profile searches fast enough for routine use.

Profiles detect remote homology that pairwise searches miss, because conservation is weighted by position. The cost is that a model is only as good as the alignment behind it, and a poorly curated family produces confident-looking hits that mean little. The advantage is largest where sequence identity is low: above roughly 40% identity, sequence alignment is usually reliable; in the 20–35% range usually called the twilight zone, profile models recover homologues that pairwise searches lose; and below that, the detection rate of sequence methods approaches zero, while profile and structure comparison still return some homologues, at lower accuracy (Sahakyan et al., 2026).

![Conceptual plot of search sensitivity against sequence identity, with the twilight zone and the ranges of sequence, profile and structure methods](./imgs/protein-search-sensitivity-twilight.jpg)

*Figure — A conceptual plot, not a measurement, of how much of the true homologues a search recovers as sequence identity falls. Above roughly 40% identity ("daylight") sequence alignment — BLAST, DIAMOND or MMseqs2 — is in its reliable range; in the "twilight zone" of about 20–35% sequence methods lose sensitivity and profile models such as HMMER, together with structure comparison, recover more; below that, HMM–HMM and structure methods extend furthest, with lower accuracy. The curves are illustrative rather than the result of a single benchmark; the x-axis is sequence similarity and the y-axis the true positive rate. Source: Sahakyan H, Mutz P, Tobiasson V, Koonin EV (2026), "Exploring the protein universe with distant similarity detection methods", *Protein Science* 35(1), e70397, [Figure 2](https://doi.org/10.1002/pro.70397); [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); used unchanged.*

## Choosing between them

| Tool | Core method | Best suited to | Watch out for |
|---|---|---|---|
| BLAST+ | Seed and extend | Single queries, familiar statistics | Slow at scale; E-value depends on database size |
| DIAMOND | Double indexing, reduced alphabet | Large protein searches, metagenomics | Defaults favour speed over sensitivity |
| MMseqs2 | Prefilter plus alignment | Clustering, iterative searches, huge sets | Sensitivity set by prefilter parameters |
| HMMER3 | Profile HMM | Remote homology, domain families | Depends on the quality of the input alignment |

*Table 1 — Four search strategies and the conditions under which each is the better fit.*

The practical rule is to choose the method from the question: a quick check of a few proteins against a reference proteome is a BLAST or DIAMOND job, assigning millions of reads is an MMseqs2 or DIAMOND job, and asking whether a protein belongs to a known family is an HMMER job. Whichever is used, the report records the tool and version, the database release, the substitution matrix or model, the E-value and coverage thresholds, and whether the search was iterative. These details change the hit list more than the choice of tool often does.

## On the platform

HMMER profile searches, together with annotation and resistance screening, run through [nf-core/funcscan](https://nf-co.re/funcscan). On Omicslab the workflow runs as an analysis job, and the database versions are kept with the output so that a search can be repeated against the same release later.

:::info
**Have your own data?** Omicslab runs annotation and model-based analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Altschul SF, Gish W, Miller W, et al. (1990). Basic local alignment search tool. *Journal of Molecular Biology*, 215(3), 403–410. [doi:10.1016/S0022-2836(05)80360-2](https://doi.org/10.1016/S0022-2836(05)80360-2)
- Camacho C, Coulouris G, Avagyan V, et al. (2009). BLAST+: architecture and applications. *BMC Bioinformatics*, 10, 421. [doi:10.1186/1471-2105-10-421](https://doi.org/10.1186/1471-2105-10-421)
- Buchfink B, Xie C, Huson DH (2015). Fast and sensitive protein alignment using DIAMOND. *Nature Methods*, 12, 59–60. [doi:10.1038/nmeth.3176](https://doi.org/10.1038/nmeth.3176)
- Steinegger M, Söding J (2017). MMseqs2 enables sensitive protein sequence searching for the analysis of massive data sets. *Nature Biotechnology*, 35, 1026–1028. [doi:10.1038/nbt.3988](https://doi.org/10.1038/nbt.3988)
- Eddy SR (2011). Accelerated profile HMM searches. *PLoS Computational Biology*, 7(10), e1002195. [doi:10.1371/journal.pcbi.1002195](https://doi.org/10.1371/journal.pcbi.1002195)
- Buchfink B, Reuter K, Drost HG (2021). Sensitive protein alignments at tree-of-life scale using DIAMOND. *Nature Methods*, 18, 366–368. [doi:10.1038/s41592-021-01101-x](https://doi.org/10.1038/s41592-021-01101-x)
- Sahakyan H, Mutz P, Tobiasson V, Koonin EV (2026). Exploring the protein universe with distant similarity detection methods. *Protein Science*, 35(1), e70397. [doi:10.1002/pro.70397](https://doi.org/10.1002/pro.70397)

- Cover image: [Cable racks at a grid computing center, Fermilab](https://commons.wikimedia.org/wiki/File:Cable_racks_at_grid_computing_center,_Fermilab_with_blue_lights.jpg) — U.S. Department of Energy, Wikimedia Commons, Public domain
