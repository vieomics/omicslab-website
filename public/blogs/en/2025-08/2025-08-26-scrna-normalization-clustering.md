---
slug: scrna-normalization-clustering
title: "Normalisation and clustering choices in single-cell RNA-seq"
description: "Library-size scaling, variance-stabilising transforms and graph clustering each assume something about the data. This post compares the common options, what the benchmarks report, and how much a cluster label depends on them."
tags: [single-cell, article]
authors: [vieomics]
image: ./imgs/scrna-normalization-clustering-cover.jpg
---

:::info
Normalisation and clustering are the two steps where a single-cell analysis most often becomes irreproducible. Counts per cell differ by an order of magnitude for technical reasons, and clusters are communities in a graph built from those counts, so a change of transform or resolution can move cells between labels. The methods are not interchangeable, and no single setting is correct for every tissue. This post describes what each common choice assumes and where the choice is visible in the result.
:::

## Why raw counts are not comparable

Two cells with the same biology can differ several-fold in total counts because capture, reverse transcription and amplification vary between droplets. A cell with twice the library size will show roughly twice the counts for most genes, which is a technical effect. Correcting it means dividing by a size factor, and the size factor is itself an estimate that fails when a few genes dominate a cell — a haemoglobin-rich erythrocyte or an immunoglobulin-rich plasma cell can distort the correction for the whole cell.

Composition adds a second problem. If one population expands, the relative share of every other transcript falls, so a gene can appear down-regulated in every cell type without changing in any of them.

## Normalisation options

The default in most tutorials is counts per 10,000 followed by a log transform. It is fast, transparent and assumes that total capture is proportional to total RNA, which holds approximately within a cell type and less well across cell types of very different size.

Two alternatives make different assumptions. `sctransform` fits a regularised negative binomial model per gene and returns Pearson residuals, which stabilises variance across the expression range and reduces the influence of highly expressed genes (Hafemeister & Satija, 2019). Analytic Pearson residuals with a fixed overdispersion parameter reach a similar result at lower cost, and a benchmark across transformations found that these residual-based approaches performed well on clustering and marker detection while the simple log-normalisation remained competitive for some tasks (Ahlmann-Eltze & Huber, 2023).

![Four ways of transforming single-cell counts compared: a PCA of droplets from one RNA solution coloured by size factor, mean–variance plots for 2,597 genes, and histograms of one bimodal gene](./imgs/scrna-transformation-pca.png)

*Figure 1 — What a transformation does to technical variation. Each column applies one transform to the same data: raw counts, the shifted logarithm log(y/s + 1), clipped Pearson residuals and a latent-expression model (Sanity MAP). (a) In droplets carrying aliquots of the same RNA solution the only variation is technical; coloured by size factor, the raw counts order droplets along the first components by sequencing depth, and the study reports that the size factor remains a strong variance component after the shifted logarithm, while the residual-based transforms mix droplets with different size factors more evenly. (b) Mean–variance relation for 2,597 genes of a 10x haematopoietic dataset: for raw counts and the shifted logarithm the variance still tracks the mean, whereas the residual-based transforms flatten it. (c) Histogram of Sftpc in mouse lung epithelium, a gene with a bimodal pattern (type II pneumocytes versus other cells): the two populations separate on the transformed scales. Figure 1 from [Ahlmann-Eltze & Huber (2023), *Nature Methods* 20:665–672](https://doi.org/10.1038/s41592-023-01814-1), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); image via [PMC10172138](https://pmc.ncbi.nlm.nih.gov/articles/PMC10172138/), resized to 1600 px wide, otherwise unchanged.*

The practical consequence is that marker statistics depend on the transform. A gene can rank differently under log-normalisation and under residuals, so the transform should be fixed before markers are compared across datasets.

## Feature selection

Highly variable gene selection reduces 20,000 genes to a few thousand, and the selection is a modelling step rather than a filter. Genes with low mean expression are dropped because their variance estimate is unreliable, and genes with very high mean expression often fall out of the ranking despite carrying biological signal. Batch-specific genes can enter the list and drive the first components.

The variable-gene list is checked per sample rather than only on the merged object. A list dominated by one donor or by mitochondrial and ribosomal genes usually indicates a technical difference that clustering will later reproduce.

## Dimensionality reduction and clustering

Scaling, PCA and the number of components determine the space in which neighbours are found. Too few components merge distinct populations; too many carry noise and split one population into several. The choice is usually made from an elbow plot or from the stability of the resulting clusters, and either is a judgement.

On the graph, Louvain and Leiden optimise a modularity-like objective, and the resolution parameter sets how many communities are returned (Traag et al., 2019). Higher resolution produces more clusters, not more cell types. Because the graph is built from the same cells that are later tested, a marker test between two clusters is not an independent confirmation of the split.

| Choice | What it assumes | Where it shows |
|---|---|---|
| CP10K + log1p | Capture depth tracks total RNA | Marker fold-changes across cell sizes |
| Pearson residuals | A single overdispersion model per gene | Noise in lowly expressed genes |
| Number of PCs | Signal is concentrated in top components | Merged or fragmented populations |
| Resolution | Community structure is the target | Number of labels, not their validity |

*Table 1 — Four routine choices, their assumptions and the part of the result they move.*

## Integration and batch effects

When samples are generated on different days or instruments, the first components often separate donors rather than cell types. Harmony, canonical correlation analysis and similar methods align shared populations in a low-dimensional space (Korsunsky et al., 2019). Alignment is only meaningful where populations are shared: a cell type present in one condition and absent in the other can be removed by an aggressive correction.

Integration results are compared with and without correction at the marker level, and the uncorrected embedding is kept for checks. If a known population separates by donor after correction, the correction is too strong for that dataset.

## Practice

The example in the solutions repository applies the default transform — counts per 10,000 followed by log1p — to a synthetic matrix of 20 cells and 8 genes, then clusters the log profiles with a plain k-means:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run normalize
```

Expected output:

```text
QC kept 18 cells; CP10K + log1p; k-means k=4

cluster  cells
      0  T01, T02, T03, T04, T05, T06, T07, D01
      1  E01
      2  B01, B02, B03, B04
      3  M01, M02, M03, M04, M05

mean log1p(CP10K) per cluster:
gene          c0      c1      c2      c3
PTPRC        8.0     4.7     8.1     7.9
CD3D         8.3     0.0     1.1     0.8
CD8A         7.0     0.0     0.0     0.8
MS4A1        1.5     0.0     8.6     1.6
LYZ          2.8     0.0     3.7     8.7
EPCAM        0.0     9.1     0.0     0.0
MT-CO1       6.6     7.0     6.8     6.8
```

- CP10K + log1p is four lines of arithmetic; the k-means here uses Euclidean distance on all genes, where Scanpy would build a neighbourhood graph on principal components. The intermediate steps differ, the intent — comparing cells on a common scale — does not.
- The resolution choice is visible in one line: with k=3, B cells and monocytes merge into one cluster because their log profiles share `PTPRC` and differ mainly in `LYZ` versus `MS4A1`; with k=4 they separate. More clusters is not more cell types.
- E01 forms a cluster of one. An outlier in the chosen space becomes a "population" with a label, which is the failure mode of resolution set too high.
- Change one count in `data/counts.csv` and rerun: a single cell moving between clusters is visible directly. At 10,000 cells the same movement is what a different transform or a different number of PCs produces.

The full example, including the data tables and the exact task definitions, is at [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## On the platform

`nf-core/scrnaseq` produces the count matrices and quality-control reports that these steps start from, for 10x and comparable chemistries ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Normalisation, clustering and integration are run as a separate analysis in R or Python, with the parameters recorded alongside the object.

:::info
**Have your own data?** Omicslab runs single-cell analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Wolf FA, Angerer P, Theis FJ. SCANPY: large-scale single-cell gene expression data analysis. *Genome Biol.* 2018;19:15. [doi:10.1186/s13059-017-1382-0](https://doi.org/10.1186/s13059-017-1382-0)
- Hafemeister C, Satija R. Normalization and variance stabilization of single-cell RNA-seq data using regularized negative binomial regression. *Genome Biol.* 2019;20:296. [doi:10.1186/s13059-019-1874-1](https://doi.org/10.1186/s13059-019-1874-1)
- Ahlmann-Eltze C, Huber W. Comparison of transformations for single-cell RNA-seq data. *Nat Methods.* 2023;20:665–672. [doi:10.1038/s41592-023-01814-1](https://doi.org/10.1038/s41592-023-01814-1)
- Traag VA, Waltman L, van Eck NJ. From Louvain to Leiden: guaranteeing well-connected communities. *Sci Rep.* 2019;9:5233. [doi:10.1038/s41598-019-41695-z](https://doi.org/10.1038/s41598-019-41695-z)
- Korsunsky I, Millard N, Fan J, et al. Fast, sensitive and accurate integration of single-cell data with Harmony. *Nat Methods.* 2019;16:1289–1296. [doi:10.1038/s41592-019-0619-0](https://doi.org/10.1038/s41592-019-0619-0)

- Cover image: [Single Cell RNA Seq](https://commons.wikimedia.org/wiki/File:Single_Cell_RNA_Seq_%28NIH_BioArt_767%29.png) — Ryan Kissinger, NIAID, Wikimedia Commons, Public domain
