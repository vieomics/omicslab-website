---
slug: metagenomics-la-gi
title: "What metagenomics is, and what it can actually tell you"
description: "Metagenomics sequences the DNA of a whole community instead of one organism. A short guide to what it answers, how it differs from 16S amplicon work, and the limits worth knowing before you plan a run."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenomics-la-gi-cover.jpg
citations:
  - "https://doi.org/10.1128/mSystems.00055-18"
  - "https://doi.org/10.1038/nbt.3935"
  - "https://doi.org/10.1186/s13059-019-1891-0"
  - "https://doi.org/10.1038/s41564-017-0012-7"
---

![Metagenomics sequences a community, not a single isolate](./imgs/metagenomics-la-gi-cover.jpg)

:::info
Metagenomics is the sequencing and analysis of DNA taken directly from an environment — soil, stool, water, a swab — without isolating or culturing the organisms first. It answers "who is there" and, with more effort, "what could they do". It does not answer "what are they doing right now", and that distinction matters more than the definition.
:::

## Why culture-free sequencing exists

Most microbial taxa have never been grown in the lab. Estimates of the uncultured fraction vary with the environment and the method, but the direction is consistent: a large share of what is present in a sample will not appear on a plate [1]. A method that depends on cultivation therefore samples a biased subset of the community, and the bias is not random — it favours fast-growing organisms that tolerate standard media.

Metagenomics replaces isolation with sampling: extract DNA from the whole community, sequence it, and separate the signal computationally. The trade-off is that you lose the clean one-organism-one-genome link that a culture gives you, and you gain a mixture that has to be resolved by coverage, composition and reference databases.

## Two common designs

| | Amplicon (16S/ITS) | Shotgun metagenomics |
|---|---|---|
| What is sequenced | One marker gene, amplified | All DNA in the sample |
| Resolution | Genus-level in practice, species-level with care | Species and strain, depending on depth and database |
| Functional inference | Predicted, not observed | Genes and pathways can be read directly |
| Cost and analysis | Lower; mature pipelines | Higher; assembly and binning are the hard part |
| Typical question | "How did the community composition change?" | "Which genes, pathways or genomes are present?" |

The choice is not about which method is better. If the question is compositional — a treatment effect on community structure — amplicon data with good primers and enough replicates often answers it. If the question needs genes, resistance determinants or draft genomes, shotgun data is the only route, and it needs more depth.

![A phylum-level taxonomic profile of microbial communities](./imgs/taxonomic-profile-phyla.jpg)

*Figure — The kind of output both designs produce: relative abundance of major bacterial phyla across microbial communities from 81 sponge species, seawater and marine sediments; the colour scale is relative abundance within each sample, and phyla that dominate in some habitats are absent in others. From Thomas et al. (2016), *Nature Communications* 7:11870, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Taxonnomic_profile_of_microbial_communities.jpg) — authors Thomas, Moitinho-Silva, Lurgi et al., licence CC BY 4.0.*

## From sample to answer

1. **Sampling and extraction.** The largest source of bias sits here, before any sequencing. Lysis efficiency differs between Gram-positive and Gram-negative cells, and low-biomass samples are easily dominated by kit contamination.
2. **Library preparation and sequencing.** Short reads give cheap depth; long reads (Nanopore) help with repetitive regions and with resolving genomes in a mixture.
3. **Taxonomic profiling.** K-mer or marker-gene classifiers assign reads to taxa [3, 5]. They are fast and reproducible, and their accuracy is bounded by the reference database.
4. **Assembly and binning.** Reads are assembled into contigs and grouped into metagenome-assembled genomes (MAGs) by coverage and composition [4]. MAGs are drafts: completeness and contamination must be reported.
5. **Functional annotation.** Genes are mapped to databases (KEGG, eggNOG, CAZy). The result is a catalogue of potential, not a measurement of activity.

![Shotgun metagenomics workflow: sampling, DNA extraction, sequencing, assembly, binning](./imgs/shotgun-metagenomics-workflow.jpg)

*Figure — A shotgun metagenomics run as actually executed: bulk DNA extracted from three sampled environmental layers, metagenome sequencing, combined assembly, then binning into metagenome-assembled genomes and their quality classes. Cropped to the metagenomics panel of Fig. 1d from Jarett et al. (2020), *The ISME Journal* 14:2527–2541, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:41396_2020_705_fig1_%28cropped%29.jpg) — authors Jessica K. Jarett et al., licence CC BY 4.0.*

## What it cannot tell you

- **DNA is not activity.** A gene present in the community may be silent, and RNA or protein work is needed to say otherwise.
- **Database gaps are real.** Reads from undescribed taxa are either dropped or misassigned; a "no hit" is not evidence of absence.
- **Compositional data need care.** Sequencing depth is not absolute abundance, and differential abundance methods disagree on the same table.
- **Low-biomass samples are fragile.** Negative controls and spike-ins are not optional if the signal is small.
- **Replication beats depth.** Two shallow, independent samples usually tell you more about an effect than one very deep library.

## When it fits

Metagenomics is a reasonable starting point when the question is exploratory: what is in this environment, which genes are present, and does the community differ between conditions. It is a poor fit when you need a regulatory answer from a single sample, or when the question is about gene expression.

On the platform, shotgun runs usually go through `nf-core/taxprofiler` for classification and profiling, then into assembly and binning only if the question needs genomes. The companion post on stool metagenomics walks through the practical side, including the samplesheet and database choices.

:::info
**Have your own data?** Omicslab runs metagenomic profiling and custom analyses on private datasets. [Contact us](/contact) to discuss the design before you sequence.
:::

## References

1. Lloyd KG, Steen AD, Ladau J, Yin J, Crosby L (2018). Phylogenetically novel uncultured microbial cells dominate Earth microbiomes. *mSystems* 3:e00055-18. [doi:10.1128/mSystems.00055-18](https://doi.org/10.1128/mSystems.00055-18)
2. Quince C, Walker AW, Simpson JT, Loman NJ, Segata N (2017). Shotgun metagenomics, from sampling to analysis. *Nature Biotechnology* 35:833–844. [doi:10.1038/nbt.3935](https://doi.org/10.1038/nbt.3935)
3. Wood DE, Lu J, Langmead B (2019). Improved metagenomic analysis with Kraken 2. *Genome Biology* 20:257. [doi:10.1186/s13059-019-1891-0](https://doi.org/10.1186/s13059-019-1891-0)
4. Parks DH, Rinke C, Chuvochina M, et al. (2017). Recovery of nearly 8,000 metagenome-assembled genomes substantially expands the tree of life. *Nature Microbiology* 2:1533–1542. [doi:10.1038/s41564-017-0012-7](https://doi.org/10.1038/s41564-017-0012-7)
5. Truong DT, Franzosa EA, Tickle TL, et al. (2015). MetaPhlAn2 for enhanced metagenomic taxonomic profiling. *Nature Methods* 12:902–903. [doi:10.1038/nmeth.3589](https://doi.org/10.1038/nmeth.3589)
