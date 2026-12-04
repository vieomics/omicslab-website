---
slug: kmer-methods
title: "K-mers in sequence analysis: what they buy and what they cost"
description: "K-mer indexes make quantification, classification and assembly fast by replacing alignment with substring lookup. This post covers what an index stores, how k is chosen, and which questions a k-mer count cannot answer."
tags: [genomics, article, AI]
authors: [vieomics]
image: ./imgs/kmer-methods-cover.jpg
---

:::info
A k-mer is a substring of fixed length k, and every sequencing experiment produces billions of them. Counting k-mers is cheap compared with alignment, so quantification, taxonomic classification, assembly and genome sketching often begin with a k-mer index rather than a pairwise search. The speed is real, and so is the trade: a count or a hash does not record where the k-mer occurred, which strand it came from, or whether it was sequenced correctly.
:::

## What an index stores

Three layouts appear repeatedly. A suffix array or FM-index stores the sequence so that an exact pattern can be found in time proportional to the pattern rather than the text. A hash table stores counts directly, which is the approach taken by k-mer counters such as Jellyfish. A sketch stores a fixed-size summary — minimizers, MinHash signatures — that supports approximate comparison at a small fraction of the memory.

![Minimizers selected from sliding windows over a sequence](./imgs/minimizer-selection-concept.png)

*Figure — Minimizers: for each window of consecutive k-mers, the smallest one under a chosen ordering is kept (triangles), and the set of kept k-mers — a fraction of all k-mers — is the sketch the index stores. Own-work diagram by MurathanGoktas, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Minimizer_concept.png), licence CC BY-SA 4.0.*

Most DNA implementations canonicalise k-mers, so that a k-mer and its reverse complement share a key. A read then contributes one count regardless of the strand it was sequenced from. That is convenient for double-stranded DNA and unsuitable for strand-specific questions, such as the orientation of a transcript.

## Where k-mers replace alignment

In RNA quantification, kallisto and Salmon assign reads to transcripts by pseudoalignment: k-mers are matched against a transcript index and the compatible set is resolved, without a base-by-base alignment. In metagenomics, Kraken 2 assigns each read to the lowest common ancestor of its k-mers. Assemblers build de Bruijn graphs whose edges are (k−1)-mers, and long-read assemblers use k-mer counts to separate repeats. Mash estimates genome distances from MinHash sketches, which makes a comparison possible without alignment at all.

![A read split into k-mers, then placed through shared k-mers](./imgs/kmer-de-bruijn-example.png)

*Figure — A read is split into overlapping k-mers; shared k-mers are what let pseudoalignment and de Bruijn graph assembly place or merge reads without a base-by-base alignment. Own-work diagram by Jrotten9, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:K-mer-example.png), licence CC BY-SA 3.0.*

In each case an alignment score has been replaced by a membership question. That is a different question, and its errors are different too.

## Choosing k

The choice trades sensitivity against specificity. Short k-mers occur by chance more often, so repeats and unrelated sequences collide; long k-mers are more specific, but a single sequencing error destroys every k-mer that spans it. This is why error correction and assembly often use different values, and why some pipelines run several. KmerGenie selects k from the k-mer spectrum for assembly, and the spectrum itself is used to estimate genome size and heterozygosity.

Memory grows as 4^k in the worst case, so k = 31 already requires a compact data structure rather than a dense array.

## What the counts do not say

A k-mer count is not an abundance. PCR duplicates, sequencing errors, GC bias and ambiguous assignment all distort it, and a singleton k-mer is at least as likely to be an error as a real sequence. Presence of a k-mer is not presence of a gene: a domain shared between two strains produces shared k-mers, and a classifier may report the wrong one with high confidence.

Canonicalisation discards strand. Downsampling and sketching discard rare detail by design. Neither is a defect, but a result reported without those choices invites over-reading.

## Costs worth reporting

The structures differ in what they guarantee, not only in speed.

| Structure | Stores | Strength | Main cost |
|---|---|---|---|
| Suffix array / FM-index | Full sequence order | Exact lookup, no false positives | Large index, slower to build |
| Hash table of counts | k-mer → count | Exact counts, simple updates | Memory grows quickly with k |
| Bloom filter | Membership bits | Very small, fast queries | False positives, no counts |
| MinHash / minimizer sketch | Sampled k-mers | Cheap comparison at scale | Approximate, loses rare detail |

*Table 1 — Common k-mer structures and the guarantees each one gives up.*

Whichever is used, the methods section should record k, whether k-mers were canonicalised, the downsampling or sketch size, the tool and its version, and the reference or database release. Those parameters change the answer more than most readers expect, and without them a k-mer result cannot be reproduced or compared with another study.

:::info
**Have your own data?** Omicslab runs annotation and model-based analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## Practice

The sequence contains a repeated 16 bp motif, so 15-mer counts have an obvious answer: four k-mers dominate. That is the property k-mer methods rely on, and the property that makes their memory cost grow with the number of distinct k-mers.

![Workflow: sequence with a motif through a k-mer counter to a table](./imgs/kmer-workflow.svg)

*Figure — Shared sequence produces shared k-mers; the table size is the resource cost.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/kmer-counting
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/sequence.fa
python bin/count_kmers.py data/sequence.fa --k 15
```

Expected top rows:

```text
kmer             count
ACGTACGTACGTACG  77
CGTACGTACGTACGT  77
GTACGTACGTACGTA  77
TACGTACGTACGTAC  76
AGCTGATTATGTTCA  1
```

The 77s come from the repeated motif; the 1s from random sequence. On a real genome the same table has millions of rows, which is why production tools use compact hashes and disk-backed counters rather than a Python `Counter`.

Full example: [kmer-counting](https://github.com/vieomics/solutions/tree/main/kmer-counting).

## References

- Marçais G, Kingsford C (2011). A fast, lock-free approach for efficient parallel counting of occurrences of k-mers. *Bioinformatics*, 27(6), 764–770. [doi:10.1093/bioinformatics/btr011](https://doi.org/10.1093/bioinformatics/btr011)
- Bray NL, Pimentel H, Melsted P, Pachter L (2016). Near-optimal probabilistic RNA-seq quantification. *Nature Biotechnology*, 34, 525–527. [doi:10.1038/nbt.3519](https://doi.org/10.1038/nbt.3519)
- Wood DE, Lu J, Langmead B (2019). Improved metagenomic analysis with Kraken 2. *Genome Biology*, 20, 257. [doi:10.1186/s13059-019-1891-0](https://doi.org/10.1186/s13059-019-1891-0)
- Chikhi R, Medvedev P (2014). Informed and automated k-mer size selection for genome assembly. *Bioinformatics*, 30(1), 31–37. [doi:10.1093/bioinformatics/btt310](https://doi.org/10.1093/bioinformatics/btt310)
- Ondov BD, Treangen TJ, Melsted P, et al. (2016). Mash: fast genome and metagenome distance estimation using MinHash. *Genome Biology*, 17, 132. [doi:10.1186/s13059-016-0997-x](https://doi.org/10.1186/s13059-016-0997-x)

- Cover image: [DNA](https://commons.wikimedia.org/wiki/File:Dna-163466.jpg) — PublicDomainPictures, Wikimedia Commons, CC0
