---
slug: humann-functional-profiling
title: "Functional profiling with HUMAnN: pathways from reads"
description: "HUMAnN maps metagenomic reads to species pangenomes and gene families, then summarises them as pathways. This post describes what the output contains, how to read the stratified tables, and where the inference stops."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/humann-functional-profiling-cover.jpg
---

:::info
HUMAnN answers a different question from a taxonomic profiler. It estimates which gene families and metabolic pathways a community could carry, using the same quality-controlled reads. The output is a set of abundances, stratified by species, and it describes genetic potential rather than activity. Reading it well means knowing which part of the profile came from a reference and which part came from a more tentative search.
:::

## Two mappings, one profile

The workflow starts with a taxonomic profile, commonly from MetaPhlAn. Species that are detected define a set of pangenomes, and reads are mapped against them. Reads that do not map are translated and searched against a protein database, usually UniRef90. The two routes are combined into gene-family abundances, which are then mapped to orthology groups such as KEGG Orthologs.

![The bioBakery 3 workflow: raw reads from a metagenomic sample feed species-level taxonomic profiling with MetaPhlAn 3 and functional profiling with HUMAnN 3](./imgs/humann-biobakery-workflow.png)

*Figure 1 — Where the taxonomic profile and the functional profile meet: in the bioBakery 3 workflow, HUMAnN 3 reports genes and pathways from the same raw reads that MetaPhlAn 3 uses for species-level profiling. From Beghini F, McIver LJ, Blanco-Míguez A, et al., "Integrating taxonomic, functional, and strain-level profiling of diverse microbial communities with bioBakery 3", *eLife* 10:e65088 (2021), Figure 1, CC BY 4.0, [PMC8096432](https://pmc.ncbi.nlm.nih.gov/articles/PMC8096432/figure/fig1/); cropped to panel A, otherwise unchanged.*

This design has a practical consequence: the profile is a mixture of evidence. Mapped reads are supported by a close relative in the pangenome collection. Unclassified reads are supported by a protein match that may be distant. HUMAnN reports the two contributions, and the proportion of unmapped reads is one indication of how much of the community is not represented in the databases.

## From gene families to pathways

Pathway abundance is inferred from the gene families assigned to each pathway. HUMAnN uses a minimum-pathway approach, so a pathway is reported when enough of its steps are detected, and the abundance reflects the least-covered step rather than the sum of all genes. Pathway coverage is reported separately, as the fraction of steps with at least one detected gene family.

![The HUMAnN algorithm: quality-filtered short reads go through a translated search against functional orthology databases, hits are weighted into gene families, MinPath maps genes to pathways, and pathway coverage and abundance are reported separately](./imgs/humann-algorithm-2012.jpg)

*Figure 2 — From reads to pathway coverage and abundance: the original HUMAnN algorithm, where MinPath reduces detected genes to the minimal set of pathways consistent with them, and coverage (presence or absence, zero to one) is reported separately from abundance (continuously valued). From Abubucker S, Segata N, Goll J, et al., "Metabolic reconstruction for metagenomic data and its application to the human microbiome", *PLoS Computational Biology* 8(6):e1002358 (2012), Figure 1, CC BY 3.0, [PMC3374609](https://pmc.ncbi.nlm.nih.gov/articles/PMC3374609/figure/pcbi-1002358-g001/); unchanged. The pangenome-mapping step of HUMAnN 3 is newer, but the coverage-versus-abundance distinction carries over.*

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

## Practice

Gene families from three pathways and two species are aggregated the way HUMAnN reports a pathway, so coverage and abundance can be read apart.

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run humann
```

Expected output:

```text
pathway           steps  coverage  min_step  sum
----------------  -----  --------  --------  ---
glycolysis        5/6    0.83      120       905
TCA cycle         4/8    0.50      55        368
LPS biosynthesis  3/4    0.75      25        103

pathway           species      abundance  share_%
----------------  -----------  ---------  -------
glycolysis        Bacteroides  695        76.8
glycolysis        Escherichia  210        23.2
TCA cycle         Bacteroides  238        64.7
TCA cycle         Escherichia  130        35.3
LPS biosynthesis  Bacteroides  78         75.7
LPS biosynthesis  Escherichia  25         24.3
```

- Coverage counts steps and abundance counts reads: LPS biosynthesis covers 3 of 4 steps yet carries the smallest sum, while TCA cycle covers 4 of 8 with a larger one.
- `min_step` is the least-covered step — 120 for glycolysis — which is the value a minimum-pathway rule reports; the `sum` column is not the pathway abundance.
- The stratified table shows glycolysis resting 76.8% on *Bacteroides*, so a shift in one species moves the pathway total even when no gene is gained or lost.
- Coverage of 0.83 means one step went undetected: a gap in the gene table, not evidence that the pathway is incomplete or inactive in the community.

Full example: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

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
