---
slug: mag-quality-check
title: "Judging a MAG: completeness, contamination and strain resolution"
description: "Completeness and contamination are estimates from marker genes, and they do not capture strain mixtures. This post describes how those numbers are read, which thresholds are applied, and when a MAG needs a closer look."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/mag-quality-check-cover.jpg
---

:::info
A metagenome-assembled genome is a draft, and its two headline numbers, completeness and contamination, are estimates from conserved marker genes rather than direct measurements. The estimates are useful for triage and for comparing bins, but they say little about strain resolution. This post describes how the numbers are read, where they mislead, and what else is checked before a MAG is used.
:::

## Two numbers from marker genes

CheckM estimates completeness from the fraction of expected single-copy marker genes that are present, and contamination from the number of those genes that appear more than once. The marker set is chosen for the lineage, which is itself inferred from the same genes. CheckM2 replaces the marker-counting step with a machine-learning model trained on finished genomes and is faster on large collections, but it is still predicting the same two quantities.

Neither value is a measurement of the genome. A completeness of 95 percent means that 95 percent of the expected marker set was found, not that 95 percent of the genome is present. The distinction matters for novel lineages, where the marker set may be incomplete.

## Where the numbers mislead

Several situations produce numbers that look better or worse than the underlying bin. A novel phylum with no close reference may lack markers that the marker set does not represent, and completeness is underestimated. A composite bin made of two related strains can carry duplicate markers and be called contaminated, when the real problem is that two populations were merged. Very small bins and bins from low-abundance populations are unstable, because a few spurious mappings can move both values.

CheckM2 was trained on finished genomes and can be less reliable on deeply divergent or eukaryote-rich data. For these reasons the two numbers are treated as a first filter, with genome size, G+C content, rRNA and tRNA genes, and the number of contigs examined before deciding.

## Strain resolution and what contamination means

Contamination in the CheckM sense is duplicate marker genes. It can reflect DNA from another organism, but it can also reflect strain variation within one population. The two are not the same problem: foreign DNA changes the genome's content, while strain variation means the bin is a consensus of several closely related genomes.

Strain-level tools make the distinction. inStrain maps reads to a MAG and reports within-population nucleotide diversity and linkage, and StrainPhlAn compares marker genes across samples to follow strains over time. Where a bin shows high heterogeneity, coverage and single-nucleotide variants are checked before it is labelled contaminated. In many cases the appropriate description is a population genome with microdiversity, not a failed bin.

## Thresholds and reporting

The MIMAG standard defines high-quality drafts as at least 90 percent completeness, at most 5 percent contamination, and the presence of rRNA genes and at least 18 tRNAs. Medium quality is at least 50 percent completeness and less than 10 percent contamination. These are conventions for reporting, not guarantees of biological completeness.

![Completeness plotted against purity for a collection of MAGs, coloured by quality category, with point size showing genome size](./imgs/mag-quality-completeness-purity.jpg)

*Figure 1 — The two headline numbers in one plane: completeness against purity (one minus contamination), with quality categories overlaid on the same axes. From Cansdale A and Chong JPJ, "MAGqual: a stand-alone pipeline to assess the quality of metagenome-assembled genomes", *Microbiome* 12 (2024), Figure 2, CC BY 4.0, [PMC11533350](https://pmc.ncbi.nlm.nih.gov/articles/PMC11533350/figure/Fig2/); unchanged.*

| Check | What it indicates | Common failure |
|---|---|---|
| Completeness | Fraction of expected markers found | Underestimated in novel lineages |
| Contamination | Duplicate markers in the bin | Strain mixture read as foreign DNA |
| Genome size and G+C | Consistency with the lineage | Composite bins can still look plausible |
| rRNA and tRNA | Ribosomal operon recovery | Often absent from short-read bins |
| Strain heterogeneity | Within-population variation | Collapsed by consensus assembly |

*Table 1 — The checks reported for a MAG, and what each one can miss.*

## Practice

Completeness and contamination are two divisions on one marker set. The example scores five toy bins from marker counts, applies the MIMAG thresholds, and adds a note on what the duplicate markers look like.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run qc
```

Expected output:

```text
bin	completeness_pct	contamination_pct	quality	notes
MAG_A	96.2	0.96	high	duplicates with coherent coverage: check for strain mixture
MAG_C	92.3	8.65	medium	duplicates with coherent coverage: check for strain mixture
MAG_E	90.4	2.88	high	duplicates with discordant coverage: possible foreign DNA
MAG_B	57.7	1.92	medium	duplicates with coherent coverage: check for strain mixture; no rRNA operon; few tRNAs
MAG_D	28.8	0.00	low	no rRNA operon; few tRNAs; below medium quality
```

- MAG_A clears high quality outright, and even its single duplicate marker is worth one look: contamination in the CheckM sense is duplicate markers, not a verdict.
- MAG_C looks strong on completeness (92.3%) but fails the 5% contamination line. Its duplicated markers have coherent coverage — a strain mixture rather than foreign DNA, and the honest description is a population genome with microdiversity.
- MAG_E passes MIMAG on the numbers, yet its duplicates are discordant and 1.23 Mb is small for a genome: the tier is a starting point, and the notes travel with it into the report.
- MAG_D fails completeness (28.8%) and the rRNA and tRNA checks: at this state the bin should be refined or discarded, not reported as a genome.

Full example: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## On the platform

MAG quality assessment runs inside [nf-core/mag](https://nf-co.re/mag), which reports CheckM and CheckM2 values alongside assembly statistics and taxonomy. On Omicslab the quality report is stored with the bin and its parameters, so a MAG can be re-examined if the marker set or the reference database changes.

:::info
**Have your own data?** Omicslab runs metagenomic analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Parks DH, Imelfort M, Skennerton CT, Hugenholtz P, Tyson GW. CheckM: assessing the quality of microbial genomes recovered from isolates, single cells, and metagenomes. *Genome Res.* 2015;25(7):1043–1055. [doi:10.1101/gr.186072.114](https://doi.org/10.1101/gr.186072.114)
- Bowers RM, Kyrpides NC, Stepanauskas R, et al. Minimum information about a single amplified genome (MISAG) and a metagenome-assembled genome (MIMAG) of bacteria and archaea. *Nat Biotechnol.* 2017;35(8):725–731. [doi:10.1038/nbt.3893](https://doi.org/10.1038/nbt.3893)
- Chklovski A, Parks DH, Woodcroft BJ, Tyson GW. CheckM2: a rapid, scalable and accurate tool for assessing microbial genome quality using machine learning. *Nat Methods.* 2023;20(8):1203–1212. [doi:10.1038/s41592-023-01940-w](https://doi.org/10.1038/s41592-023-01940-w)
- Olm MR, Crits-Christoph A, Bouma-Gregson K, Firek BA, Morowitz MJ, Banfield JF. inStrain profiles population microdiversity from metagenomic data and sensitively detects shared microbial strains. *Nat Biotechnol.* 2021;39(6):727–736. [doi:10.1038/s41587-020-00797-0](https://doi.org/10.1038/s41587-020-00797-0)
- Beghini F, McIver LJ, Blanco-Míguez A, et al. Integrating taxonomic, functional, and strain-level profiling of diverse microbial communities with bioBakery 3. *eLife.* 2021;10:e65088. [doi:10.7554/eLife.65088](https://doi.org/10.7554/eLife.65088)
