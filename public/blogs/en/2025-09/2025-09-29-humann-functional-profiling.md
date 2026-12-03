---
slug: humann-functional-profiling
title: "Functional profiling with HUMAnN: pathways from reads"
description: "HUMAnN maps metagenomic reads to species pangenomes and gene families, then summarises them as pathways. This post describes what the output contains, how to read the stratified tables, and where the inference stops."
tags: [metagenomics, functional-profiling, article]
authors: [vieomics]
image: ./imgs/humann-functional-profiling-cover.jpg
---

:::info
HUMAnN answers a different question from a taxonomic profiler. It estimates which gene families and metabolic pathways a community could carry, using the same quality-controlled reads. The output is a set of abundances, stratified by species, and it describes genetic potential rather than activity. Reading it well means knowing which part of the profile came from a reference and which part came from a more tentative search.
:::

## Two mappings, one profile

The workflow starts with a taxonomic profile, commonly from MetaPhlAn. Species that are detected define a set of pangenomes, and reads are mapped against them. Reads that do not map are translated and searched against a protein database, usually UniRef90. The two routes are combined into gene-family abundances, which are then mapped to orthology groups such as KEGG Orthologs.

This design has a practical consequence: the profile is a mixture of evidence. Mapped reads are supported by a close relative in the pangenome collection. Unclassified reads are supported by a protein match that may be distant. HUMAnN reports the two contributions, and the proportion of unmapped reads is one indication of how much of the community is not represented in the databases.

## From gene families to pathways

Pathway abundance is inferred from the gene families assigned to each pathway. HUMAnN uses a minimum-pathway approach, so a pathway is reported when enough of its steps are detected, and the abundance reflects the least-covered step rather than the sum of all genes. Pathway coverage is reported separately, as the fraction of steps with at least one detected gene family.

This is an inference about capacity. A pathway with high coverage and high abundance is well supported by the data as a set of genes. It does not show that the pathway is active, that the genes are expressed, or that the reaction flux is high. A complete pathway may also be split across organisms, with each step carried by a different population.

## Reading the stratified output

HUMAnN reports each feature at the community level and, where possible, stratified by species. The stratified rows are often more informative than the total. A pathway present at a stable total abundance may be shifting between contributors, and a species-specific row can show that a functional difference is carried by one organism.

The units need care. Gene-family abundances are reported as reads per kilobase and as relative abundance; pathway abundances are usually expressed in copies per million. Normalising to a fixed sum makes samples comparable but also makes every value depend on the rest of the community. For compositional data, the usual cautions apply: a rise in one pathway may reflect a fall in another rather than a real increase.

## What the output does not mean

| Output | What it represents | Common misreading |
|---|---|---|
| Gene family abundance | Detectable genes for a function | Gene expression or enzyme activity |
| Pathway abundance | Inferred capacity, from the least-covered step | Metabolic flux |
| Pathway coverage | Fraction of steps detected | Certainty that the pathway is complete |
| Stratified rows | Contribution by species | Strain-level assignment |
| UNMAPPED | Reads with no database match | Absence of the function |

*Table 1 — HUMAnN output layers and the interpretation each one does not support.*

## Limits and useful combinations

Database bias runs through the whole profile. Functions that are well represented in UniRef90 are easier to detect than functions specific to poorly studied lineages, and eukaryotic and viral genes are unevenly covered. Strain-level variation within a species pangenome is collapsed, so an important allele may be missed. The method also says nothing about transcription, translation or metabolite concentrations.

Where the question is about activity rather than potential, HUMAnN is best paired with metatranscriptomics, metaproteomics or targeted metabolite measurements. Even then, the comparison is between layers of evidence, not a direct conversion from genes to flux.

## On the platform

HUMAnN is not part of the standard nf-core metagenomics pipelines, so on Omicslab it runs as a separate analysis job from the same quality-controlled reads. The taxonomic step follows [nf-core/taxprofiler](https://nf-co.re/taxprofiler), and the HUMAnN database version is recorded with the run. Keeping the two jobs together means a functional result can be read against the taxonomy that produced its pangenome input.

:::info
**Have your own data?** Omicslab runs metagenomic analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Abubucker S, Segata N, Goll J, et al. Metabolic reconstruction for metagenomic data and its application to the human microbiome. *PLoS Comput Biol.* 2012;8(6):e1002358. [doi:10.1371/journal.pcbi.1002358](https://doi.org/10.1371/journal.pcbi.1002358)
- Franzosa EA, McIver LJ, Rahnavard G, et al. Species-level functional profiling of metagenomes and metatranscriptomes. *Nat Methods.* 2018;15(11):962–968. [doi:10.1038/s41592-018-0176-y](https://doi.org/10.1038/s41592-018-0176-y)
- Beghini F, McIver LJ, Blanco-Míguez A, et al. Integrating taxonomic, functional, and strain-level profiling of diverse microbial communities with bioBakery 3. *eLife.* 2021;10:e65088. [doi:10.7554/eLife.65088](https://doi.org/10.7554/eLife.65088)
- Blanco-Míguez A, Beghini F, Cumbo F, et al. Extending and improving metagenomic taxonomic profiling with uncharacterized species using MetaPhlAn 4. *Nat Biotechnol.* 2023;41(11):1633–1644. [doi:10.1038/s41587-023-01688-w](https://doi.org/10.1038/s41587-023-01688-w)
- Suzek BE, Wang Y, Huang H, McGarvey PB, Wu CH. UniRef clusters: a comprehensive and scalable alternative for improving sequence similarity searches. *Bioinformatics.* 2015;31(6):926–932. [doi:10.1093/bioinformatics/btu739](https://doi.org/10.1093/bioinformatics/btu739)
