---
slug: pangenome-analysis
title: "Core and accessory genes in bacterial pangenomes"
description: "A pangenome separates genes shared by all members of a group from those found in only some. This post covers the definitions, the tools that build the gene sets, and the comparisons we avoid."
tags: [bacterial-genomics, comparative-genomics, pangenome, article]
authors: [vieomics]
image: ./imgs/pangenome-analysis-cover.jpg
---

:::info
A pangenome is the set of genes found across a group of genomes, usually divided into a core shared by all members and an accessory fraction that varies. Core and accessory sizes depend on which genomes were included, how they were annotated and how genes were grouped. This post covers the definitions, the tools and the comparisons we avoid.
:::

## Core, accessory and unique

The term was introduced for *Streptococcus agalactiae*, where several isolates together carried a gene set much larger than any single genome. Core genes are present in every genome, soft-core genes in most, and accessory genes in some but not all; genes found in a single genome are often called unique. The core usually carries housekeeping functions, while the accessory fraction is enriched for mobile elements, defence systems and metabolic variants.

## How the gene sets are built

Roary works from annotated GFF files and clusters proteins by sequence identity. Panaroo builds a graph, merges over-split orthologs and corrects some frameshifts and annotation errors. PPanGGOLiN partitions genes into persistent, shell and cloud components and can include plasmids. All of them depend on consistent annotation: mixing pipelines or database versions introduces differences that look like biology.

## The result depends on the sample

Adding genomes adds genes and shrinks the core. Whether a pangenome is open or closed is an extrapolation from the genomes available, not a property of the species; report the number of genomes and their diversity. A core genome computed from five outbreak isolates is not the species core, even if the pipeline reports it as one. Rarefaction curves make this visible.

| Term | Working definition | Common mistake |
|---|---|---|
| Core | Present in all genomes | Read as the essential gene set |
| Soft core | Present in ≥95% of genomes | Threshold left unreported |
| Accessory | Present in some genomes | Treated as a single biological category |

*Table 1 — Definitions we use, and the interpretation each one does not support.*

## Where the numbers go wrong

Fragmented genes at contig ends are often split into two clusters, and contamination adds genes from another organism. Paralogous families can collapse or split. Before inclusion we check completeness and contamination with CheckM2, use one annotation pipeline throughout, and keep the presence matrix so individual calls can be inspected.

## On the platform

Pangenome graphs can be built with [nf-core/pangenome](https://nf-co.re/pangenome), which scales graph construction across a cluster. For gene presence and absence tables we use Panaroo or PPanGGOLiN, depending on whether the question is about gene content or genome structure. Both run as analysis jobs on Omicslab, next to the assemblies they consume.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Tettelin H, Masignani V, Cieslewicz MJ, et al. Genome analysis of multiple pathogenic isolates of *Streptococcus agalactiae*: implications for the microbial "pan-genome". *Proc Natl Acad Sci USA.* 2005;102(39):13950–13955. [doi:10.1073/pnas.0506758102](https://doi.org/10.1073/pnas.0506758102)
- Page AJ, Cummins CA, Hunt M, et al. Roary: rapid large-scale prokaryote pan genome analysis. *Bioinformatics.* 2015;31(22):3691–3693. [doi:10.1093/bioinformatics/btv421](https://doi.org/10.1093/bioinformatics/btv421)
- Tonkin-Hill G, MacAlasdair N, Ruis C, et al. Producing polished prokaryotic pangenomes with the Panaroo pipeline. *Genome Biol.* 2020;21(1):180. [doi:10.1186/s13059-020-02090-4](https://doi.org/10.1186/s13059-020-02090-4)
- Heumos S, Heuer ML, Hanssen F, et al. Cluster-efficient pangenome graph construction with nf-core/pangenome. *Bioinformatics.* 2024;40(11):btae609. [doi:10.1093/bioinformatics/btae609](https://doi.org/10.1093/bioinformatics/btae609)
