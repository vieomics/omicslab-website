---
slug: shotgun-vs-amplicon
title: "Shotgun metagenomics or amplicon sequencing: choosing by question"
description: "Amplicon and shotgun sequencing answer different questions, need different depth, and fail in different ways. This post describes how the choice is made between them, and why the decision follows the study question rather than the instrument."
tags: [metagenomics, statistics, article]
authors: [vieomics]
image: ./imgs/shotgun-vs-amplicon-cover.jpg
---

:::info
Amplicon sequencing and shotgun metagenomics are sometimes presented as two levels of the same analysis, but they measure different things. An amplicon library describes which taxa are present, within the limits of the primers used. A shotgun library samples the community's DNA more broadly and can support gene-level and genome-level questions. The choice is mainly about the question, the number of samples and the DNA available, and a study can reasonably use both.
:::

## Start from the question

The first decision is whether the study needs taxonomy, function, or both. A survey that compares community composition across many samples is usually served well by amplicon sequencing: it is inexpensive per sample, tolerates modest DNA amounts, and the analysis is well standardised. A study that asks which genes are present, whether a resistance or virulence determinant is carried, or which genomes can be recovered needs shotgun data. Deciding on the platform before the question is settled tends to produce data that answer something adjacent to the study.

## What amplicon sequencing resolves

Amplicon methods amplify a marker region, commonly the 16S rRNA gene for bacteria and archaea, ITS for fungi, or 18S for eukaryotes. Read pairs are denoised into amplicon sequence variants with tools such as DADA2, and variants are classified against a reference database. The resolution is usually genus, sometimes species when the region and database allow it.

Two limits matter for interpretation. Primer choice excludes some taxa and amplifies others with different efficiency, so a taxon absent from the table may have been present below the primer's reach. The 16S gene also varies in copy number between taxa, often from one to more than ten copies per genome, so read proportions are not cell proportions. The method says little about function; functional predictions from amplicon data are inferences from taxonomy, not measurements.

## What shotgun sequencing adds, and what it costs

Shotgun libraries sequence fragments of all DNA in the sample. Reads can be classified taxonomically, assembled into contigs, binned into metagenome-assembled genomes, or mapped to gene families and pathways. This is the short-read route that supports both functional potential and recovered genomes from the same aliquot.

![The routes a shotgun metagenomics analysis can take: quality processing, then an assembly route through assembly, binning and MAGs, or an assembly-free route through taxonomic profiling and functional analyses](./imgs/shotgun-wgs-analysis-overview.png)

*Figure 1 — What a shotgun library supports in one picture: assembly-free taxonomic profiling and functional analyses run alongside the assembly-and-binning route that produces MAGs, with the tool families for each step. From Pérez-Cobas AE, Gomez-Valero L and Buchrieser C, "Metagenomic approaches in microbial ecology: an update on whole-genome and marker gene sequencing analyses", *Microbial Genomics* 6 (2020), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:WGS_metagenomics_analysis_steps.gif), CC BY 4.0; converted from GIF to PNG and resized to 1920 px, otherwise unchanged.*

The cost is depth. To detect a taxon at a fraction of a percent, shotgun libraries usually need several gigabases per sample, more than a typical amplicon run. Host DNA in biopsies, swabs or blood can consume most of the reads unless it is depleted. Assembly and binning add compute and expert review. Shotgun data are also not free of PCR and batch effects, and low-biomass samples remain vulnerable to contamination in either method.

## The comparison in practice

| Question | Amplicon | Shotgun |
|---|---|---|
| Which taxa are present, and in what proportion? | Direct, but primer-biased and often genus-level | Possible, but rare taxa need depth |
| What functions could the community carry? | Not measured; prediction only | Gene-level evidence |
| Which genomes can be recovered? | No | Yes, through assembly and binning |
| What does a first survey cost? | Lower per sample | Higher per sample and in compute |
| What limits detection? | Primer bias, copy number, chimeras | Host DNA, depth, database bias |

*Table 1 — What each approach supports, and where it is weaker.*

## A choice often made

For a cohort of several hundred swabs with a composition question, amplicon sequencing would normally be run on all samples and shotgun reserved for a representative subset. For a handful of soil or bioreactor samples where the interest is in gene content or in recovering populations, shotgun is the starting point. When both questions matter, the two datasets can be analysed together, provided the amplicon and shotgun results are reported as separate lines of evidence rather than merged into one abundance table.

## Practice

Both assays were counted over the same eight targets in one sample, so the table isolates what each assay can see from what the community carries.

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run assays
```

Expected output:

```text
target                kind   amplicon_%  shotgun_%
--------------------  -----  ----------  ---------
Bacteroides           taxon  46.2        53.6
Escherichia/Shigella  taxon  24.6        19.0
Bifidobacterium       taxon  16.1        6.5
Streptococcus         taxon  13.1        17.3
Candida (ITS)         taxon  -           1.1
blaTEM-1              gene   -           1.0
tet(W)                gene   -           1.3
mcr-1                 gene   -           0.2

assay     targets_detected  total_reads
--------  ----------------  -----------
amplicon  4/8               3980
shotgun   8/8               3991

detected only by shotgun: Candida (ITS), blaTEM-1, tet(W), mcr-1
```

- The amplicon column stops at 4/8 because its reads come from one marker region: the fungal and resistance-gene rows are zero because no primer targeted them, not because the organisms were absent.
- Percentages are within-assay, so Bacteroides is 46.2% of amplicon reads and 53.6% of shotgun reads from the same sample, and 16S copy number between taxa pushes the first number further from cell proportions.
- Shotgun spreads about the same number of reads over twice as many targets, which is the depth cost of asking a gene-level question alongside a taxonomic one.
- The two columns stay separate lines of evidence; adding them together would mix a marker-gene count with a whole-community count.

Full example: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## On the platform

Amplicon libraries are processed with [nf-core/ampliseq](https://nf-co.re/ampliseq), which covers denoising, taxonomy and diversity analysis. Shotgun libraries go through [nf-core/taxprofiler](https://nf-co.re/taxprofiler) for taxonomic profiling, and through the assembly and binning route described in the next post. On Omicslab each run is stored as a job with its parameters and database versions, so the two data types can be compared later without reconstructing the analysis.

:::info
**Have your own data?** Omicslab runs metagenomic analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Quince C, Walker AW, Simpson JT, Loman NJ, Segata N. Shotgun metagenomics, from sampling to analysis. *Nat Biotechnol.* 2017;35(9):833–844. [doi:10.1038/nbt.3935](https://doi.org/10.1038/nbt.3935)
- Callahan BJ, McMurdie PJ, Rosen MJ, Han AW, Johnson AJA, Holmes SP. DADA2: high-resolution sample inference from Illumina amplicon data. *Nat Methods.* 2016;13(7):581–583. [doi:10.1038/nmeth.3869](https://doi.org/10.1038/nmeth.3869)
- Bolyen E, Rideout JR, Dillon MR, et al. Reproducible, interactive, scalable and extensible microbiome data science using QIIME 2. *Nat Biotechnol.* 2019;37(8):852–857. [doi:10.1038/s41587-019-0209-9](https://doi.org/10.1038/s41587-019-0209-9)
- Liu YX, Chen Y, Li X, et al. A practical guide to amplicon and metagenomic analysis of microbiome data. *Protein Cell.* 2021;12(5):315–330. [doi:10.1007/s13238-020-00724-8](https://doi.org/10.1007/s13238-020-00724-8)
