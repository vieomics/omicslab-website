---
slug: scrna-limitations
title: "The limits of single-cell RNA-seq: dropout, doublets and pseudoreplication"
description: "Three problems account for a large share of overstated single-cell results. This post explains what each one does to the counts, how it can be detected, and what remains after correction."
tags: [single-cell, statistics, article]
authors: [vieomics]
image: ./imgs/scrna-limitations-cover.jpg
---

:::info
Single-cell RNA-seq is often described by what it resolves, and less often by what it distorts. Most entries in a count matrix are zeros, some droplets contain two cells, and the thousands of cells in a sample are not thousands of independent observations. Each of these facts has a correction, and each correction leaves a residue. This post describes the checks run in every dataset, what the detection methods can and cannot find, and how the result is reported.
:::

## Zeros are not all dropout

A zero in the matrix can mean the gene was not expressed, or that its transcripts were not captured. Capture efficiency in droplet assays is low, so a gene expressed at a few copies per cell is frequently missed. This is usually called dropout, and it is a sampling effect rather than a measurement of absence.

The important consequence is that detection depends on sequencing depth and on the cell's total counts. A population sequenced more deeply will appear to express more genes, and a comparison of "number of genes detected" between conditions can reflect library quality rather than biology. Svensson et al. (2017) showed how the power to detect expression and differential expression varies with depth, and why a per-cell detection rate is a better summary than a raw zero count.

Imputation fills zeros with model-based estimates, which can help visualisation and can also invent structure. Imputation is not applied before differential expression, because a correlation introduced by the imputation model is then tested as if it were data.

## Doublets

A doublet is a droplet that received two cells. Its library mixes two transcriptomes, so the barcode can appear as an intermediate state, a rare novel type, or a cell expressing two lineage programmes at once. The rate rises with loading: the manufacturer's tables give roughly 7–8% at 10,000 targeted cells, and the proportion grows with the number of cells encapsulated.

Heterotypic doublets, formed from two different cell types, are the detectable ones. Homotypic doublets, from two cells of the same type, look like a normal cell with a higher count and are effectively invisible to expression-based detection. Scrublet simulates doublets from the observed profiles and scores each cell by its similarity to the simulated population (Wolock et al., 2019); DoubletFinder uses a related nearest-neighbour approach and requires an estimate of the doublet rate, which is itself uncertain.

Sample hashing gives an orthogonal check: a barcode carrying two hash tags is a doublet regardless of its expression. Where hashing is not available, the cells above the tool's threshold are removed and it is then checked whether any cluster disappears — a cluster that consists mostly of removed cells is usually a doublet artefact rather than a population.

## Pseudoreplication

Cells from one donor share that donor's genotype, treatment and handling. Treating 5,000 cells from three donors as 5,000 independent observations inflates the degrees of freedom, narrows confidence intervals and produces p-values that do not survive replication. This is pseudoreplication, and it is common in single-cell differential expression.

The practical fix is to aggregate counts per donor and cell type into pseudobulk profiles, then test across donors with a bulk method or a mixed model that includes donor as a random effect. Squair et al. (2021) compared these strategies and found that pseudobulk approaches controlled false discoveries where cell-level tests did not; the number of donors, not the number of cells, sets the power.

![Schematic of pseudobulk construction: sparse count matrices for the cells of each replicate are aggregated into one column per replicate](./imgs/pseudobulk-schematic.png)

*Figure 1 — How a pseudobulk profile is built: on the left, two conditions with several replicates each and a sparse count matrix per replicate; on the right, counts aggregated per replicate, so the number of columns — not the number of cells — becomes the sample size. The sparse matrices on the left also show why most entries in the matrix are zeros. Panel a of Figure 2 from [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2), Squair et al., Nature Communications, CC BY 4.0; cropped to panel a, otherwise unchanged.*

A related error is comparing cell-type proportions without accounting for composition. If a treatment reduces one population, every other proportion rises, and a compositional shift can be reported as an expansion of whichever type was most stable.

| Problem | How it appears | Detection | What remains after correction |
|---|---|---|---|
| Dropout | Many zeros, depth-dependent detection | Detection rate per cell, downsampling | Weak evidence for lowly expressed genes |
| Doublets | Intermediate or mixed clusters | Scrublet, DoubletFinder, hashing | Homotypic doublets |
| Pseudoreplication | Very small p-values, tiny effects | Donor-level pseudobulk | Few donors, low power |
| Ambient RNA | Markers from neighbouring cells | SoupX-style profile estimation | Residual contamination |

*Table 1 — Four artefacts, the checks used, and the residue each correction leaves.*

## What correction does not recover

Ambient RNA can be estimated from the ambient profile and subtracted (Young & Behjati, 2020), but the correction is a model and over-correction removes real signal from low-expression genes. Dissociation stress cannot be removed after the fact: the induced transcripts are in the data, and a cluster defined by them may be an artefact of the protocol rather than a cell state.

Nor does single-cell data recover what it never measured: protein levels, spatial position, or the history of a cell. A trajectory inferred from a snapshot is a hypothesis about order, not an observation of time.

## Reporting

The number of donors per group is reported before the number of cells, because the first determines the inferential power. Filtering thresholds, the doublet rate and the fraction of cells removed are stated in the methods, together with the number of cells retained per donor. Differential expression is reported with effect sizes and donor-level uncertainty, and any claim that rests on a small number of donors is labelled as preliminary.

## Practice

The example in the solutions repository flags doublets in a synthetic matrix of 20 cells, downsamples the counts to show dropout, and builds donor pseudobulk to show how few replicates the dataset really has:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run artefacts
```

Expected output:

```text
doublet check (markers of >=2 cell types expressed):

D01   T cell (CD3D, CD8A, NKG7); B cell (MS4A1) metadata says: doublet (T+B)

1 of 18 cells flagged as candidate doublets

dropout (binomial downsampling of the counts):

 depth  mean genes/cell  zero fraction  LYZ detected in T cells
  100%              4.8          40.3%                4/7
   50%              4.3          46.5%                3/7
   25%              4.0          50.0%                1/7

pseudobulk per donor (counts summed over cells):

 donor cells  total_counts  top_gene
    D1     6           779     PTPRC
    D2     6           829       LYZ
    D3     6           938     PTPRC

cell-level n = 18, donor-level n = 3; tests across donors use 3 replicates, not 18 cells.
```

- The doublet heuristic — markers of two cell types in one barcode — catches D01 because `CD3D` and `MS4A1` are both above threshold; a homotypic doublet of two T cells would pass it silently, which is the residue the post describes.
- Downsampling to 25% depth leaves mean genes per cell at 4.0 instead of 4.8 and drops `LYZ` detection in T cells from 4/7 to 1/7: detection is a function of depth, so a gene can be "lost" without any change in expression.
- After QC, pseudobulk still leaves three donors. A test across conditions on this dataset has n=3, not n=18, and the line at the bottom of the output is the one that should appear in the methods section.
- Raise `THRESHOLD` or change `DEPTHS` at the top of the script and rerun: the flags move, the donor count does not.

The full example, including the data tables and the exact task definitions, is at [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## On the platform

`nf-core/scrnaseq` keeps per-sample count matrices and quality-control metrics separate, which preserves the donor structure that pseudoreplication depends on ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Those sample labels are kept through normalisation and testing, and results are reported at the donor level rather than the cell level.

:::info
**Have your own data?** Omicslab runs single-cell analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Svensson V, Natarajan KN, Ly LH, et al. Power analysis of single-cell RNA-sequencing experiments. *Nat Methods.* 2017;14:381–387. [doi:10.1038/nmeth.4220](https://doi.org/10.1038/nmeth.4220)
- Wolock SL, Lopez R, Klein AM. Scrublet: computational identification of cell doublets in single-cell transcriptomic data. *Cell Syst.* 2019;8(4):281–291. [doi:10.1016/j.cels.2018.11.005](https://doi.org/10.1016/j.cels.2018.11.005)
- Squair JW, Gautier M, Kathe C, et al. Confronting false discoveries in single-cell differential expression. *Nat Commun.* 2021;12:5692. [doi:10.1038/s41467-021-25960-2](https://doi.org/10.1038/s41467-021-25960-2)
- Young MD, Behjati S. SoupX removes ambient RNA contamination from droplet-based single-cell RNA sequencing data. *GigaScience.* 2020;9(12):giaa151. [doi:10.1093/gigascience/giaa151](https://doi.org/10.1093/gigascience/giaa151)
- Heumos L, Schaar AC, Lance C, et al. Best practices for single-cell analysis across modalities. *Nat Rev Genet.* 2023;24:550–572. [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)

- Cover image: [Purple cells](https://commons.wikimedia.org/wiki/File:Purple_cells.jpg) — National Cancer Institute, Wikimedia Commons, Public domain
