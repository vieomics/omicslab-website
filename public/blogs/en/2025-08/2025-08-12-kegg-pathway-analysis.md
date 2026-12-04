---
slug: kegg-pathway-analysis
title: "Using KEGG pathways to interpret bacterial functions"
description: "KEGG links genes to orthologs, modules and pathway maps. This post covers how ortholog assignment works, what pathway completeness can support, and where interpretation usually goes too far."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/kegg-pathway-analysis-cover.jpg
---

:::info
KEGG is often used to give a bacterial genome a functional reading. It maps genes to orthologs, groups orthologs into modules and pathways, and draws them on reference maps. The mapping helps compare gene content, but a coloured pathway is not a measurement of metabolic activity. This post describes the steps and their limits.
:::

## What KEGG provides

The database links genomic information to higher-level functions: KO identifiers for orthologs, modules for small functional units, and pathway maps assembled across many organisms. For a single bacterial genome the useful unit is the KO assignment. Maps are reference diagrams, not reconstructions of one strain, and can contain reactions that the strain does not carry.

## Assigning orthologs

KofamKOALA assigns KOs with profile HMMs and adaptive thresholds, which reduces the arbitrary cut-offs of pairwise searches. eggNOG-mapper is a common alternative. Both depend on the gene models: fragmented genes, pseudogenes and short proteins are easily missed, and a genuinely divergent protein may fall below the threshold. We report the proportion of predicted proteins that received a KO, so the reader can judge how complete the annotation is.

## What pathway completeness can support

A module score is the fraction of its KOs that were found. This is more informative than a fully coloured map, because it shows where the gaps are. In our experience a module at 60–80% often reflects one or two undetected genes rather than a lost function, particularly where contig breaks interrupt genes. A complete module still says nothing about expression, substrate availability or flux.

| Unit | What it represents | Typical use |
|---|---|---|
| KO | An ortholog group | Gene-level annotation |
| Module | A small set of KOs for one function | Completeness scoring |
| Pathway map | A reference diagram across taxa | Visual summary, not evidence of flux |

*Table 1 — The three levels at which KEGG results are usually reported.*

## Comparing samples

For metagenomes, pathway abundance inherits the biases of taxonomic profiling and sequencing depth. Normalisation and compositionality need to be handled explicitly, and a difference at pathway level can be driven by a single organism. We treat pathway comparisons as hypotheses to be checked against the gene tables.

## Practice

KO assignments for sixteen predicted genes are mapped onto three pathways, and completeness is scored as found over required.

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run kegg
```

Expected output:

```text
pathway                    found  required  completeness
-------------------------  -----  --------  ------------
map00010 glycolysis        5      6         83%
map00020 citrate cycle     4      6         67%
map00530 LPS biosynthesis  2      4         50%

genes: 16 | KO assigned: 13 (81%) | assigned KO in these pathways: 11
assigned KO outside these pathways: K01772, K02015
missing: map00010 glycolysis (K01681)
missing: map00020 citrate cycle (K01682, K03885)
missing: map00530 LPS biosynthesis (K02528, K04744)
```

- Completeness is a ratio with a named gap: 83% is missing K01681, 67% is missing K01682 and K03885, 50% is missing K02528 and K04744.
- Thirteen of sixteen proteins received a KO (81%), so every score describes a partial annotation, and two assigned KOs fall outside these three pathways.
- The 67% module is two missing genes, the pattern the post attributes to contig breaks rather than to a lost function.
- Nothing here is expression or flux: the script counts genes, and even a complete module would be a statement about capacity.

Full example: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## On the platform

Functional annotation for assembled genomes and MAGs can be run with [nf-core/mag](https://nf-co.re/mag), which includes KO-based profiling among its downstream steps. On Omicslab it runs as an analysis job, with the gene tables kept alongside the results.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Kanehisa M, Goto S. KEGG: Kyoto Encyclopedia of Genes and Genomes. *Nucleic Acids Res.* 2000;28(1):27–30. [doi:10.1093/nar/28.1.27](https://doi.org/10.1093/nar/28.1.27)
- Kanehisa M, Furumichi M, Sato Y, Kawashima M, Ishiguro-Watanabe M. KEGG for taxonomy-based analysis of pathways and genomes. *Nucleic Acids Res.* 2023;51(D1):D587–D592. [doi:10.1093/nar/gkac963](https://doi.org/10.1093/nar/gkac963)
- Aramaki T, Blanc-Mathieu R, Endo H, Ohkubo K, Kanehisa M, Goto S, Ogata H. KofamKOALA: KEGG Ortholog assignment based on profile HMM and adaptive score threshold. *Bioinformatics.* 2020;36(7):2251–2252. [doi:10.1093/bioinformatics/btz859](https://doi.org/10.1093/bioinformatics/btz859)
- Cantalapiedra CP, Hernández-Plaza A, Letunic I, Bork P, Huerta-Cepas J. eggNOG-mapper v2: functional annotation, orthology assignments, and domain prediction at the metagenomic scale. *Mol Biol Evol.* 2021;38(12):5825–5829. [doi:10.1093/molbev/msab293](https://doi.org/10.1093/molbev/msab293)
