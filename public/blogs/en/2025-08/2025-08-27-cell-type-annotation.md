---
slug: cell-type-annotation
title: "Annotating cell types: markers, references and uncertainty"
description: "Cell-type labels come from marker genes, reference atlases or both. This post describes how each source is used, where they disagree, and how to report labels that are only partly supported."
tags: [single-cell, article]
authors: [vieomics]
image: ./imgs/cell-type-annotation-cover.jpg
---

:::info
A cell-type label is a short claim about a cell's identity, inferred from a transcriptome that was measured incompletely. Annotation usually combines marker genes with a reference atlas, and the two sources can disagree without either being wrong. Because labels are reused in every downstream figure and in the text of a paper, it matters how much evidence stands behind them. This post describes the common annotation routes, the situations where they fail, and how labels that are uncertain are reported.
:::

## What a label asserts

Clustering returns communities in a graph; it does not return identities. The label attached to a cluster asserts that these cells share a programme with a named population, usually one defined in another tissue, another species or another laboratory. That assertion has a granularity: T cell, CD4 T cell and CD4 memory T cell are three different claims, and the data often support only the first.

![UMAP of single-cell data: eight coloured communities of cells, grouped by proximity in the embedding, with no names shown](./imgs/umap-clusters-nih-bioart.png)

*Figure 1 — A UMAP in which each colour groups cells that land close together in the embedding. The colours separate the communities, but the picture itself carries no names — a label such as `T cell` is added afterwards, on top of a view like this one. Diagram: [Single Cell RNA Seq (NIH BioArt 767)](https://commons.wikimedia.org/wiki/File:Single_Cell_RNA_Seq_(NIH_BioArt_767).png), Ryan Kissinger / NIAID, Wikimedia Commons, public domain; resized to 1200 px wide, otherwise unchanged.*

The transcriptome also varies continuously within many lineages. A cluster boundary placed through a continuum of states will produce two labels where the underlying biology has one, and the markers that separate them may be cell-cycle or stress genes rather than lineage genes.

## Marker-based annotation

Marker-based annotation rests on genes whose expression is reasonably specific to a population. A dot plot of a few canonical markers across clusters is the usual first view, and it is more informative than a list of top differentially expressed genes because it shows both the fraction of cells expressing and the mean level.

![Dot plot of marker genes across three clusters: dot size shows the fraction of cells expressing the gene, colour shows the mean expression level](./imgs/marker-dot-plot.png)

*Figure 2 — A marker dot plot: rows are clusters, columns are marker genes, dot size is the fraction of cells in the cluster that express the gene and colour is the mean expression level, so both halves of the claim are visible at once. The example is a developmental dataset (neuromesodermal progenitors in chicken and mouse), not an immune atlas. Panels D and N of Figure 3 from [Dynamics of primitive streak regression controls the fate of neuromesodermal progenitors in the chicken embryo](https://elifesciences.org/articles/64819), Guillot, Djeffal, Michaut, Rabe and Pourquié, eLife, CC BY 4.0; cropped to the two dot-plot panels and their legend, resized to 1600 px wide.*

Single markers are weak evidence. *PTPRC* marks leukocytes but not their subsets, *EPCAM* marks epithelial cells but is lost in some tumours, and *COL1A1* marks fibroblasts but also appears in activated stromal cells of other origins. A combination of positive markers, the absence of markers for competing populations, and consistency across donors is required before accepting a label. A cluster positive for two lineage programmes is more likely a doublet or a mixed neighbourhood than a novel hybrid.

## Reference-based transfer

Reference methods map each cell onto an annotated atlas and return the best-matching label with a score. SingleR correlates a cell's expression with reference cell types and reports the top labels (Aran et al., 2019); Azimuth and CellTypist use models trained on large atlases, and Seurat's label transfer anchors a query dataset to a reference (Stuart et al., 2019; Domínguez Conde et al., 2022).

Transfer is fast and reproducible, and it fails in a characteristic way: a population absent from the reference is still assigned to the nearest label present. An atlas of blood will call tissue macrophages something blood-like. The confidence score helps, but low confidence also appears for genuine cells that are simply transitional.

A benchmark of automatic annotation methods reported wide variation between tools on the same data, with no method best across datasets (Abdelaal et al., 2019). That result argues for using transfer as one line of evidence rather than as the annotation.

## Where annotation goes wrong

Three technical problems produce confident wrong labels. Ambient RNA adds transcripts from lysed neighbours, so a cluster can appear positive for a marker it never expressed. Doublets combine two programmes and can resemble an intermediate or a rare type. Dissociation stress induces *FOS*, *JUN* and heat-shock genes in every cell that survives the procedure, and those genes then dominate the markers of whichever cluster was most affected.

Resolution is the fourth. Splitting a cluster at higher resolution usually yields subtypes whose differences are real but small, and naming them after a published subtype overstates what a single dataset can show.

| Evidence | Supports | Does not establish |
|---|---|---|
| Canonical markers | Lineage assignment | Subtype identity |
| Reference transfer | Consistency with an atlas | Identity of novel populations |
| Differentially expressed genes | Distinction between clusters | Biological meaning of the split |
| Spatial or protein data | Location and protein-level identity | Function |

*Table 1 — What each line of annotation evidence can and cannot establish.*

## Reporting uncertain labels

A hierarchical label with an explicit level is preferred: `T cell` when the subtype is unclear, `T cell (CD8, activated)` when the markers support it. Unassigned clusters stay unassigned and are described by their markers rather than given a name that a reader will over-interpret. Where a reference is used, the atlas and version, the fraction of cells above the confidence threshold, and the labels that the reference could not supply are reported.

For a figure, a marker table with expression values per cluster is more useful than a coloured UMAP alone, because the reader can check the claim. Where a subtype label matters for the conclusion, it is confirmed with an independent modality — protein, spatial location or a targeted assay — rather than with a second clustering run on the same cells.

## Practice

The example in the solutions repository clusters a synthetic matrix of 20 cells and 8 genes, then scores each cluster against a marker table and keeps the best-scoring type — a minimal version of the dot-plot logic described above:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run annotate
```

Expected output:

```text
4 clusters scored against 6 markers

cluster   n  best_match   score runner_up  truth_majority  agree
      0   8  T cell         7.2 monocyte   T cell          yes
      1   1  epithelial     9.1 monocyte   epithelial      yes
      2   4  B cell         8.6 monocyte   B cell          yes
      3   5  monocyte       8.7 B cell     monocyte        yes

marker means per cluster (log1p CP10K):
cluster    CD3D    CD8A    NKG7   MS4A1     LYZ   EPCAM
      0     8.3     7.0     6.4     1.5     2.8     0.0
      1     0.0     0.0     0.0     0.0     0.0     9.1
      2     1.1     0.0     1.1     8.6     3.7     0.0
      3     0.8     0.8     0.0     1.6     8.7     0.0
```

- Each label is an average over the cluster: the marker table shows `CD3D`/`CD8A`/`NKG7` high in cluster 0, `MS4A1` in cluster 2, `LYZ` in cluster 3, `EPCAM` in cluster 1 — a marker dot plot compressed into numbers.
- Cluster 0 contains a T+B doublet, and the average still says "T cell" with a confident score. Single markers averaged over a mixed cluster are exactly the weak evidence the post describes; the score's confidence does not see the contamination.
- Cluster 1 is one cell. The score is the highest in the table, but the support is a single barcode — a label at n=1 is a hypothesis, whatever the score says.
- Delete a marker from `data/markers.csv` and rerun: how much a label depends on one gene becomes visible in seconds, which is what a reference change does to a transferred annotation.

The full example, including the data tables and the exact task definitions, is at [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## On the platform

Annotation starts from the count matrix and quality-control outputs produced by `nf-core/scrnaseq`, which handles barcode processing, alignment and per-sample metrics for 10x and similar chemistries ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). The labelling itself is run separately, with the reference atlas and the marker panel recorded so that the labels can be re-derived.

:::info
**Have your own data?** Omicslab runs single-cell analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Stuart T, Butler A, Hoffman P, et al. Comprehensive integration of single-cell data. *Cell.* 2019;177(7):1888–1902. [doi:10.1016/j.cell.2019.05.031](https://doi.org/10.1016/j.cell.2019.05.031)
- Aran D, Looney AP, Liu L, et al. Reference-based analysis of lung single-cell sequencing reveals a transitional profibrotic macrophage. *Nat Immunol.* 2019;20:163–172. [doi:10.1038/s41590-018-0276-y](https://doi.org/10.1038/s41590-018-0276-y)
- Domínguez Conde C, Xu C, Jarvis LB, et al. Cross-tissue immune cell analysis reveals tissue-specific features in humans. *Science.* 2022;376:eabl5197. [doi:10.1126/science.abl5197](https://doi.org/10.1126/science.abl5197)
- Abdelaal T, Michielsen L, Cats D, et al. A comparison of automatic cell identification methods for single-cell RNA sequencing data. *Genome Biol.* 2019;20:194. [doi:10.1186/s13059-019-1795-z](https://doi.org/10.1186/s13059-019-1795-z)
- Heumos L, Schaar AC, Lance C, et al. Best practices for single-cell analysis across modalities. *Nat Rev Genet.* 2023;24:550–572. [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)

- Cover image: [Immunohistochemistry of kappa and lambda in normal tonsil germinal center](https://commons.wikimedia.org/wiki/File:Immunohistochemistry_of_kappa_and_lambda_in_normal_tonsil_germinal_center.png) — Mikael Häggström, Wikimedia Commons, CC0
