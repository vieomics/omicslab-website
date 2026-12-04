---
slug: scrna-workflow-10x
title: "A 10x single-cell workflow, end to end"
description: "A droplet-based single-cell run moves from dissociation to barcoding, alignment, filtering and doublet removal. This post follows each stage, the decisions it forces, and the matrix it leaves behind."
tags: [single-cell, nextflow, article]
authors: [vieomics]
image: ./imgs/scrna-workflow-10x-cover.jpg
---

:::info
A 10x run begins with a cell suspension and ends with a sparse count matrix, and everything between is a series of choices about which cells and which molecules survive. The stages are documented in the reagent manuals, but the choices are not neutral: a dissociation protocol, an alignment setting or a filtration threshold can change which populations appear at the end. This post follows the workflow in the order it is usually run and notes what each stage commits the analysis to.
:::

## Dissociation and sample handling

The library measures what survives dissociation, not what was in the tissue. Enzymatic digestion with trypsin or collagenase cleaves surface proteins, and the stress response it triggers adds immediate-early transcripts such as *FOS* and *JUN* to many cell types at once. Large or fragile cells — adipocytes, neurons, many epithelial cells — are lost or under-represented, and the loss is not uniform across donors.

Viability gates are conventional rather than principled. A suspension at 70% viability still contributes debris and free RNA, which later appears as ambient signal in every droplet. Nuclei isolation avoids dissociation-induced transcription, but a nuclear library under-represents cytoplasmic and mitochondrial transcripts and may miss cell types whose nuclei are hard to release. Whichever route is taken, keeping donors separate through processing and merging only at the level of results preserves the donor structure that later statistics depend on.

## Barcoding and library construction

In a droplet instrument, a cell and a gel bead meet in an oil emulsion. The bead carries oligonucleotides with a 16-nucleotide cell barcode, which names the droplet, and a unique molecular identifier, which names the captured molecule. Reverse transcription adds the transcript sequence, and the 3′ assay reads one end of each molecule. After sequencing, reads sharing a barcode are collapsed into a cell and reads sharing a UMI into one molecule (Zheng et al., 2017).

![Droplet-based microfluidics: cells and barcoded beads enter a channel, oil pinches the flow into droplets, and each droplet carries one cell together with one bead](./imgs/droplet-microfluidics-barcoding.png)

*Figure 1 — The emulsion step: cells and barcoded gel beads are focused by oil into separate droplets, so each droplet holds one cell next to one bead, and the oligonucleotides on that bead write the cell barcode onto whatever the droplet captures. Diagram: [Microfluidics Diagram (NIH BioArt 739 - 791379)](https://commons.wikimedia.org/wiki/File:Microfluidics_Diagram_%28NIH_BioArt_739_-_791379%29.png), Ryan Kissinger / NIAID, Wikimedia Commons, public domain; resized to 1280 px wide, otherwise unchanged.*

The chemistry version sets the barcode whitelist, the read structure and the number of cells the run can address. Mixing chemistries within a batch introduces a technical difference that can survive into clustering. Cell hashing, in which each donor receives a distinct antibody tag, allows several samples per channel and gives an independent signal for doublets.

## Alignment and counting

Counting requires a reference annotation, and the GTF file defines which genes can be counted at all. Cell Ranger, STARsolo and Kallisto|Bustools differ in how reads are assigned, how ambiguous reads are handled and whether intronic reads are included. Including introns raises the count yield in nuclear preparations and in samples with low cytoplasmic content, at the cost of a different relationship between counts and mature mRNA.

The pipeline's filtered matrix is its own cell call, produced from barcode rank and a nominal target. It is a computational boundary, not evidence that every retained barcode held an intact cell. Keeping the raw matrix alongside the filtered one allows the boundary to be re-examined later.

## Quality control and doublet removal

Empty droplets are the first filter. EmptyDrops tests each barcode's expression profile against the ambient profile estimated from the same run, which distinguishes low-count cells from droplets that contained only free RNA (Lun et al., 2019). Per-cell thresholds on total UMIs, genes detected and mitochondrial fraction follow, and they are tissue-specific: a 10–20% mitochondrial cut is common, while tissues rich in metabolically active cells may need a looser one.

Doublets are droplets that received two cells. Their rate rises with the number of cells loaded, and the manufacturer's tables give roughly 7–8% at 10,000 targeted cells. Scrublet and DoubletFinder model or simulate doublets and score each barcode against them. No detector removes all of them, and aggressive removal deletes real transitional states along with the hybrids.

## What the matrix does and does not contain

The matrix holds relative counts per cell and gene. It does not hold the number of transcripts in the cell, the protein content, the position in the tissue or the history of the cell. Cluster labels computed later describe communities in a neighbourhood graph, and a comparison between conditions still needs biological replicates rather than more cells from one donor.

![UMAP of single-cell data: coloured clusters of points, each point one cell and each colour a group of cells that sit close together in the embedding](./imgs/single-cell-umap-clusters.png)

*Figure 2 — What the matrix becomes once it is embedded: each point is one cell, each colour a community of cells with similar expression, and those communities — not the individual counts — are what a cluster label names. Example UMAP plot by Yuki T. Okamura, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Example_UMAP_plot_of_single-cell_data.png), CC0; resized to 1400 px and reduced to a 256-colour palette, otherwise unchanged.*

| Stage | Output | Decision carried forward |
|---|---|---|
| Dissociation | Cell suspension or nuclei | Stress transcripts, cell types lost |
| Barcoding | Pooled 3′ libraries | Chemistry, multiplexing, doublet rate |
| Alignment | Per-cell counts | Annotation, intron handling |
| Quality control | Filtered matrix | Which barcodes define the dataset |
| Doublet removal | Cleaned matrix | Cluster purity, intermediate states |

*Table 1 — Five stages of a droplet run and the choice each one leaves in the matrix.*

## Practice

The example in the solutions repository runs the post's four analysis stages on a synthetic matrix of 20 cells and 8 genes, and each stage is a separate script so a changed threshold reruns in seconds:

![Practice workflow: count matrix, per-cell QC, normalise and cluster, annotate from markers](./imgs/scrna-practice-workflow.svg)

*Figure — The practice chain: a count matrix goes through per-cell QC (library size, genes detected, mitochondrial fraction), CP10K + log1p normalisation with k-means clustering, then marker-score annotation. Each box is one script in the solutions repository; there is nothing to download, so every number can be checked by hand.*

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run workflow
```

Condensed expected output:

```text
kept 18/20 cells
removed Q01: low counts, high mito (total=26, genes=4, mito=0.77)
removed Q02: low counts, high mito (total=9, genes=3, mito=0.44)

cluster  cells
      0  T01, T02, T03, T04, T05, T06, T07, D01
      1  E01
      2  B01, B02, B03, B04
      3  M01, M02, M03, M04, M05

cluster   n  best_match   score runner_up  truth_majority  agree
      0   8  T cell         7.2 monocyte   T cell          yes
      1   1  epithelial     9.1 monocyte   epithelial      yes
      2   4  B cell         8.6 monocyte   B cell          yes
      3   5  monocyte       8.7 B cell     monocyte        yes
```

- The chain reproduces the order of the post: QC decides which barcodes exist, normalisation fixes the space, clustering draws the boundaries, and annotation names what the boundaries contain.
- The doublet D01 passes QC cleanly — 205 counts, a normal mitochondrial fraction — and lands inside the T-cell cluster; because the marker score is an average over 8 cells, the label hides it. This is why doublet detection is a separate step rather than a QC metric.
- E01 becomes a singleton cluster. With real data, a cluster of one would be checked against markers before being called a rare cell type.
- Each stage's thresholds are constants at the top of its script; changing one and rerunning shows which cells move, which is the same judgement a Cell Ranger or Scrublet setting makes at scale.

The full example, including the data tables and the exact task definitions, is at [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## On the platform

`nf-core/scrnaseq` covers the upstream half of this workflow for 10x and comparable chemistries, with Cell Ranger, STARsolo or Kallisto|Bustools as the backend and a standard set of quality-control outputs ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Normalisation, clustering and annotation are run separately, because those choices change more often than the pipeline and depend on the question.

:::info
**Have your own data?** Omicslab runs single-cell analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Zheng GXY, Terry JM, Belgrader P, et al. Massively parallel digital transcriptional profiling of single cells. *Nat Commun.* 2017;8:14049. [doi:10.1038/ncomms14049](https://doi.org/10.1038/ncomms14049)
- Wolf FA, Angerer P, Theis FJ. SCANPY: large-scale single-cell gene expression data analysis. *Genome Biol.* 2018;19:15. [doi:10.1186/s13059-017-1382-0](https://doi.org/10.1186/s13059-017-1382-0)
- Luecken MD, Theis FJ. Current best practices in single-cell RNA-seq analysis: a tutorial. *Mol Syst Biol.* 2019;15:e8746. [doi:10.15252/msb.20188746](https://doi.org/10.15252/msb.20188746)
- Heumos L, Schaar AC, Lance C, et al. Best practices for single-cell analysis across modalities. *Nat Rev Genet.* 2023;24:550–572. [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)
- Lun ATL, Riesenfeld S, Andrews T, et al. EmptyDrops: distinguishing cells from empty droplets in droplet-based single-cell RNA sequencing data. *Genome Biol.* 2019;20:63. [doi:10.1186/s13059-019-1662-y](https://doi.org/10.1186/s13059-019-1662-y)

- Cover image: [Lab on a Chip](https://commons.wikimedia.org/wiki/File:Lab_on_a_Chip_%287788250170%29.jpg) — National Institute of Standards and Technology, Wikimedia Commons, Public domain
