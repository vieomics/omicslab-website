---
slug: spatial-transcriptomics-basics
title: "Spatial transcriptomics: what the extra dimension buys"
description: "Spatial assays keep the coordinates of each measurement. This post describes how the main platforms record position, what the added context supports, and which limits survive the extra dimension."
tags: [single-cell, article]
authors: [vieomics]
image: ./imgs/spatial-transcriptomics-basics-cover.jpg
---

:::info
A dissociated single-cell library loses the position of every cell it measures. Spatial transcriptomics keeps that position, either by capturing RNA on a barcoded array whose coordinates are known or by imaging transcripts directly in a tissue section. The result is expression with a place attached. This post describes how the two families of assay record position, what the added context supports, and the limits that remain after the tissue architecture is recovered.
:::

## What the extra dimension is

In a spatial assay, each measurement carries a coordinate in the section. That coordinate is the only new variable, but it changes what can be asked: whether a population sits at a boundary, whether two cell types are adjacent more often than expected, whether a gene's expression follows a gradient across a tissue axis. None of these questions can be answered from a dissociated library, because dissociation destroys the adjacency that the question depends on.

The coordinate is not neutral. It is defined by the section that was placed on the slide, and a different cut through the same tissue samples different cells. For a tumour, that can mean the difference between sampling the invasive margin and the necrotic core.

## Two families of assay

Array-based methods, of which the original spatial transcriptomics protocol is the prototype, place a tissue section on a slide carrying barcoded capture probes (Ståhl et al., 2016). Each barcode identifies a spot, and the spots tile the section at a fixed pitch. 10x Visium uses spots of about 55 µm with a 100 µm centre-to-centre distance, so a single spot usually contains several cells and a variable amount of extracellular space. The assay reads the whole transcriptome, which makes it compatible with archival blocks and with a matched single-cell reference.

![Schematic of array-based spatial transcriptomics: a grid of coloured spots each with a unique barcode, a tissue section laid over the barcoded spots on a glass slide, and sequencing reads mapped back to the spot of origin](./imgs/spatial-array-capture-spots.png)

*Figure 1 — The array family in one picture: every spot on the slide carries its own spatial barcode and millions of copies of a capture primer, the tissue section sits directly on top of them, and the reads from each spot are mapped back to the position they were captured from. Diagram: [Spatial transcriptomics ii](https://commons.wikimedia.org/wiki/File:Spatial_transcriptomics_ii.png), James Chell, Wikimedia Commons, CC BY-SA 4.0; unchanged.*

Imaging-based methods — MERFISH, seqFISH+, Xenium, CosMx and related platforms — hybridise labelled probes in the section and read them by microscopy. They resolve individual molecules, and often individual cells, but they measure a panel chosen in advance, from a few hundred to a few thousand genes. A whole-transcriptome array and a 300-gene imaging panel answer different questions, and neither is a superset of the other.

![Four spatial transcriptomics mechanisms: in situ hybridisation with decoding rounds, in situ sequencing by padlock probes and rolling circle amplification, in situ spatial barcoding on a slide, and micro-dissection followed by PCR](./imgs/spatial-method-families.png)

*Figure 2 — The two families side by side: in situ hybridisation and in situ sequencing read position by microscopy after probe binding, while in situ spatial barcoding and micro-dissection record position before the material reaches the sequencer. From Miyamoto, Shimagami, Kumanogoh and Nishide, "Spatial transcriptomics in autoimmune rheumatic disease", *Inflammation and Regeneration* 45 (2025), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mechanisms_of_representative_spatial_transcriptomics_methods.webp), CC BY 4.0; converted from WebP to PNG, resized to 1600 px wide and reduced to a 256-colour palette, otherwise unchanged.*

| Family | Unit of measurement | Genes | Main constraint |
|---|---|---|---|
| Array capture | Spot containing several cells | Whole transcriptome | Mixed signal per spot |
| Imaging, panel | Single molecule or cell | Hundreds to thousands | Panel chosen in advance |
| Laser capture | Region of interest | Whole transcriptome | Low throughput, region-level |

*Table 1 — Three ways of recovering position, with the trade-off each one makes.*

## What the added context supports

The clearest gain is the ability to place a cell population in a tissue compartment. A cluster that a dissociated dataset calls `fibroblast` can be separated into a perivascular and a desmoplastic population when the section shows where each one sits. Neighbourhood analysis formalises this: for each pair of cell types or spots, the observed adjacency is compared with what random placement would produce, and tools such as Squidpy provide the graph statistics and the permutation tests (Palla et al., 2022).

Spatial data also anchors hypotheses that would otherwise be untestable. If a ligand and its receptor are expressed in adjacent compartments, a signalling interaction is plausible; the data still do not show that the ligand reaches the receptor or that the receptor responds. The result is a better-posed hypothesis, not a demonstrated mechanism.

## Deconvolution is a model

Because an array spot contains several cells, the spot's expression is a mixture. Deconvolution estimates the proportions of reference cell types that would produce that mixture, using a single-cell reference and a statistical model. Cell2location fits a hierarchical model in which each cell type has an expression signature and each spot a set of abundances (Kleshchevnikov et al., 2022); other implementations use regression or optimal transport, and a non-negative matrix factorisation approach combined array-based spatial data with single-cell profiles to resolve tissue architecture (Moncada et al., 2020).

The estimate is only as good as the reference. A cell type absent from the reference cannot be recovered, and a close pair — two fibroblast states, two macrophage polarisations — is difficult to separate because their signatures overlap. Proportions are also sensitive to the reference's own composition and to the number of cells contributed per type.

## What the extra dimension does not buy

Four limits remain. The section is two-dimensional and usually a few micrometres thick, so a 3D structure is sampled at one plane. Array resolution is coarser than a cell, so cell-type calls at a spot are inferred rather than observed. Panels constrain imaging assays to genes selected before the experiment. And each section is one biological sample: two sections from the same block are technical replicates, not independent donors, so condition comparisons still need several individuals.

There is also a cost that is easy to miss. Tissue handling, fixation and staining affect RNA quality, and a section that looks well preserved under the microscope can yield low counts in the array. Per-spot counts and the fraction of spots below a usable threshold are reported alongside the spatial map.

## Practice

The example in the solutions repository prints a 36-spot synthetic section as a text map — each spot is one character, decided by total counts and by which marker dominates — so the adjacency question can be inspected without any plotting library:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run spatial
```

Expected output:

```text
spatial map ('.' low counts, 'M' LYZ-high, 'E' EPCAM-high):

    x0 x1 x2 x3 x4 x5
y5  M  M  M  E  E  E
y4  M  M  M  E  E  E
y3  M  M  M  E  E  E
y2  M  M  M  E  E  E
y1  M  M  M  E  E  E
y0  .  .  .  .  .  .

per-region summary:
region             spots mean_LYZ  mean_EPCAM mean_total
LYZ-high (M)          15       87           1        139
EPCAM-high (E)        15        1         102        148
low counts (.)         6        2           1         13
```

- The map is characters, not a plot: the `LYZ`-high myeloid compartment at x0–x2 and the `EPCAM`-high epithelial compartment at x3–x5 are readable in a terminal, and each claim can be traced back to a row of `data/spatial.csv`.
- The bottom row has total counts of 9–18 and draws as `.`: a spot below the count floor gets no compartment call, which is the per-spot quality filter from the post applied before any biology is read off the grid.
- Adjacency is trivially visible here because the compartments were built that way; on real data the same question — do these two populations sit next to each other more often than chance — needs the permutation tests described above.
- Rerunning with a lower `MIN_TOTAL` would fill the bottom row with markers read off noise, which is the spot-level version of deconvolving a spot that contains almost no tissue.

The full example, including the data tables and the exact task definitions, is at [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## On the platform

The matched single-cell reference that deconvolution depends on is usually processed with `nf-core/scrnaseq`, which handles barcode processing, alignment and per-sample quality control for 10x and similar chemistries ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Spatial preprocessing itself is platform-specific and is run as a separate analysis, with the reference and the deconvolution model recorded together.

:::info
**Have your own data?** Omicslab runs single-cell analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Ståhl PL, Salmén F, Vickovic S, et al. Visualization and analysis of gene expression in tissue sections by spatial transcriptomics. *Science.* 2016;353(6294):78–82. [doi:10.1126/science.aaf2403](https://doi.org/10.1126/science.aaf2403)
- Moncada R, Barkley D, Wagner F, et al. Integrating microarray-based spatial transcriptomics and single-cell RNA-seq reveals tissue architecture in pancreatic ductal adenocarcinomas. *Nat Biotechnol.* 2020;38:333–342. [doi:10.1038/s41587-019-0392-8](https://doi.org/10.1038/s41587-019-0392-8)
- Palla G, Spitzer H, Klein M, et al. Squidpy: a scalable framework for spatial omics analysis. *Nat Methods.* 2022;19:171–178. [doi:10.1038/s41592-021-01358-2](https://doi.org/10.1038/s41592-021-01358-2)
- Kleshchevnikov V, Shmatko A, Dann E, et al. Cell2location maps fine-grained cell types in spatial transcriptomics. *Nat Biotechnol.* 2022;40:661–671. [doi:10.1038/s41587-021-01139-4](https://doi.org/10.1038/s41587-021-01139-4)
- Heumos L, Schaar AC, Lance C, et al. Best practices for single-cell analysis across modalities. *Nat Rev Genet.* 2023;24:550–572. [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)

- Cover image: [Histology of normal prostate](https://commons.wikimedia.org/wiki/File:Histology_of_normal_prostate.jpg) — Mikael Häggström, Wikimedia Commons, CC0
