---
slug: single-cell-rnaseq-basics
title: "Single-cell RNA-seq: what the counts measure"
description: "Droplet-based single-cell RNA-seq turns thousands of individual cells into a count matrix. A short guide to what those numbers represent, where the uncertainty comes from, and an order of analysis that holds up."
authors: [vieomics]
tags: [single-cell, genomics, article]
image: ./imgs/single-cell-rnaseq-basics-cover.jpg
---

:::info
Single-cell RNA-seq measures the transcripts captured from individual cells rather than the average of a tissue. Most datasets come from droplet instruments that encapsulate cells with barcoded beads, and the output is a sparse matrix of counts per cell and per gene. The counts are usually relative, so the useful question is which genes distinguish one group of cells from another, and how much of that difference survives capture.
:::

## What a single-cell library measures

A droplet run combines a cell suspension, gel beads carrying barcodes and oil. When a droplet holds one cell and one bead, the cell's mRNA is captured on the bead, tagged with a cell barcode and a unique molecular identifier, then reverse-transcribed (Macosko et al., 2015; Zheng et al., 2017). After sequencing, reads that share a barcode are collapsed into one cell and reads that share a UMI into one molecule.

![GemCode workflow: gel beads, cells and oil at a microfluidic junction, droplet occupancy, barcode layout and the steps to a gene-barcode matrix](./imgs/scrna-10x-gem-droplet-workflow.jpg)

*Figure 1 — Where the counts come from in a droplet assay. Cells and reagents meet barcoded gel beads and oil at a microfluidic junction to form GEMs (a, b). Panel c reports the share of GEMs carrying zero, one or more than one gel bead over five runs of more than 70,000 GEMs each, which is the physical origin of empty droplets and doublets rather than a computational artefact. Panels d–f show the bead oligo layout — 10x barcode, UMI, poly(T) — and the steps from extracted reads to a gene-barcode matrix. From Fig. 1 of Zheng et al. (2017), [Nature Communications 8:14049](https://doi.org/10.1038/ncomms14049), CC BY 4.0.*

The value that reaches the count matrix is therefore a count of captured molecules for one annotated gene in one cell. It is not the number of transcripts in that cell: capture efficiency, reverse transcription and amplification each scale the number, and 3′ assays read only one end of each molecule.

## Where the uncertainty comes from

Four sources dominate. Ambient RNA — transcripts released from lysed cells — enters droplets and appears in cells that never expressed the gene. Doublets, droplets holding two cells, produce a hybrid profile that can resemble a novel intermediate state. Empty droplets contribute barcodes with few reads, and the boundary between empty and low-RNA cells is a judgement rather than a fact. Sparsity is the fourth: most entries in the matrix are zero, so a gene detected in one cell and missed in its neighbour may reflect sampling (Hafemeister & Satija, 2019).

## An order of analysis that holds up

A defensible sequence is filter, remove doublets, normalise, select variable genes, reduce dimensions, cluster, annotate, then test; each step constrains the next (Luecken & Theis, 2019). Cluster labels describe a neighbourhood graph, not a measured identity; assigning them from markers is a hypothesis. Testing between clusters built from the same cells uses the data twice and inflates significance, so comparisons between conditions are better answered with biological replicates than with more cells.

![Example UMAP-style embedding of single-cell data with points coloured by cluster](./imgs/scrna-umap-cell-clusters.png)

*Figure 2 — What the dimension-reduction step returns. Each point is one cell, placed by similarity to its neighbours and coloured by an assigned cluster label. Points that touch are not on that basis one continuum, and points that are far apart are not on that basis distinct cell types: the layout is a property of the graph built by the preceding steps, which is why annotation is treated above as a hypothesis. Figure: [Yuki T. Okamura](https://commons.wikimedia.org/wiki/File:Example_UMAP_plot_of_single-cell_data.png), Wikimedia Commons, CC0 — example data rather than a measured dataset, resized from 7,500 × 7,500 px.*

| Decision | What it changes downstream |
|---|---|
| Barcode filtering | How many cells remain, and whether low-RNA cells are kept |
| Alignment or pseudoalignment | Whether intronic reads are counted |
| Doublet removal | Cluster purity, and the appearance of intermediate states |

*Table 1 — Three upstream choices that later analyses depend on.*

## On the platform

`nf-core/scrnaseq` covers the upstream half: barcode handling, alignment or pseudoalignment, and a count matrix with quality control for 10x and similar chemistries, with Cell Ranger, STARsolo or Kallisto|Bustools as the backend ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Clustering and annotation belong to a separate session, because those choices change more often than the pipeline.

:::info
**Have your own data?** Omicslab runs RNA-seq analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

1. Macosko, E. Z. et al. (2015). Highly parallel genome-wide expression profiling of individual cells using nanoliter droplets. *Cell*, 161, 1202–1214. https://doi.org/10.1016/j.cell.2015.05.002
2. Zheng, G. X. Y. et al. (2017). Massively parallel digital transcriptional profiling of single cells. *Nature Communications*, 8, 14049. https://doi.org/10.1038/ncomms14049
3. Hafemeister, C. & Satija, R. (2019). Normalization and variance stabilization of single-cell RNA-seq data using regularized negative binomial regression. *Genome Biology*, 20, 296. https://doi.org/10.1186/s13059-019-1874-1
4. Luecken, M. D. & Theis, F. J. (2019). Current best practices in single-cell RNA-seq analysis: a tutorial. *Molecular Systems Biology*, 15, e8746. https://doi.org/10.15252/msb.20188746

- Cover image: [Labonachip20017-300](https://commons.wikimedia.org/wiki/File:Labonachip20017-300.jpg) — Maggie Bartlett, NHGRI, Wikimedia Commons, Public domain
