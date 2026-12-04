---
slug: atac-seq-basics
title: "ATAC-seq: open chromatin and its biases"
description: "How ATAC-seq uses a transposase to read chromatin accessibility, which quality metrics describe a run, and where the assay's own biases need care."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/atac-seq-basics-cover.jpg
---

:::info
ATAC-seq reads chromatin accessibility with a single enzymatic step: the Tn5 transposase cuts exposed DNA and inserts sequencing adapters into the cut at the same time. Where the genome is open — promoters of expressed genes, active enhancers, generally decompacted chromatin — transposition happens often and the library is deep; where nucleosomes and factors occlude the DNA, few insertions occur. The protocol's simplicity is what made the assay widespread, and the same simplicity concentrates its biases: the enzyme has sequence preferences, reads from mitochondria can dominate a run, and the accessibility signal is an indirect one.
:::

## The assay in one step

Nuclei are isolated and incubated with a loaded transposome. Tn5 inserts adapters simultaneously with cutting, so one reaction performs fragmentation, tagging and adapter addition, and PCR builds the library. The fragment sizes carry structure: insertions between nucleosomes give sub-nucleosomal fragments, insertions between two nucleosomes give mono- and multi-nucleosome-sized peaks, and the insert-size histogram is usually one of the first things to inspect in a run. Figure 1 contrasts closed and open chromatin and shows where the transposome cuts (Sun et al., 2019).

![Closed and open chromatin with Tn5 transposase cutting exposed DNA and inserting adapters](./imgs/atac-seq-tn5-schematic.png)

*Figure 1 — Where the transposome cuts. Closed chromatin (a) wraps DNA around closely spaced nucleosomes; open chromatin leaves stretches of DNA exposed. Tn5 cuts the exposed DNA and ligates adapters at the cut (b), so insertions accumulate where the DNA is accessible and are sparse where nucleosomes are packed, and the products carry the adapters used for sequencing. The drawing states the principle of the assay, not a measured profile, and it does not show the sequence preference of Tn5 or the mitochondrial reads discussed below. From Fig. 1 of [Sun, Miao & Sun (2019), *Hereditas* 156:29](https://doi.org/10.1186/s41065-019-0105-9), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); unchanged.*

Because only a small number of cells are needed compared with most chromatin assays, the method has been applied to sorted cell populations and to single cells, where it resolves accessibility differences between cell states.

## What the signal tracks

The dominant signal is accessibility. Peaks line up with active promoters and enhancers, and their intensity correlates, imperfectly, with the activity of the corresponding element. Finer-grained interpretations are harder: transcription-factor footprinting reads a depletion of insertions where a bound factor sits, but the inference couples the footprint to the enzyme's cut pattern, to nucleosome positions and to the local sequence, so footprints are best treated as supporting evidence rather than as measured occupancy.

The nucleosome ladder in the fragment histogram can support statements about nucleosome positioning, though the conversion from fragment pileup to positioned nucleosomes is model-dependent, and different tools reach different nucleosome maps from the same data.

## The biases worth knowing

Tn5 is not sequence-neutral. Its insertion preference for specific sequence contexts was characterised early, and the bias is large enough to create consistent cut-site patterns across a genome, including at sites with no accessibility difference. Bias correction is available in footprinting tools, and its necessity depends on the question: peak calling is comparatively insensitive to it, footprinting is not.

A second bias is compositional. Mitochondrial DNA is naked and abundant, so it transposes efficiently, and the fraction of reads mapping to chrM commonly reaches a third or more of a run depending on the protocol — most pipelines discard those reads after using the fraction as a QC number. Over-amplification inflates duplicates, as in other library types, and because accessibility peaks are strong and narrow, duplicate rates that would be tolerable in whole-genome sequencing can dominate here.

| Metric | What it describes | Typical failure when low |
|---|---|---|
| TSS enrichment | Signal quality at transcription start sites | Weak tagmentation or degraded nuclei |
| Fraction of mitochondrial reads | Protocol efficiency of nuclear selection | Reduced library complexity after removal |
| FRiP | Share of reads in peaks | Noisy run or over-called peak set |
| Insert-size periodicity | Nucleosome structure preserved | Over-sonication or over-tagmentation |
| Duplicate rate | Library complexity | PCR over-amplification |

*Table 1 — Common ATAC-seq quality metrics, with the caveat that thresholds vary between protocols, tissues and pipeline versions.*

## Reading the output

Two reading habits reduce mistakes. First, compare accessibility between matched conditions rather than interpreting absolute signal: transposition efficiency varies with sample preparation, so a two-fold difference across samples is not necessarily a biological two-fold. Second, keep the resolution limits in mind — a peak marks a broadly open region, and statements about individual binding sites within it need footprinting, motif analysis or orthogonal ChIP evidence. Published standards, including the ENCODE pipeline documentation, report both metric distributions and their own thresholds, which is a better calibration point than adopting a threshold without context.

## On the platform

`nf-core/atacseq` runs trimming, alignment, duplicate handling, peak calling and quality assessment from one samplesheet, with the peak-caller mode configurable per run. The pipeline, its parameters and its containers are documented at [nf-co.re/atacseq](https://nf-co.re/atacseq). On Omicslab it runs as an Analysis job.

:::info
**Have your own data?** Omicslab runs epigenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Buenrostro et al. (2013), *Nature Methods* — [doi:10.1038/nmeth.2688](https://doi.org/10.1038/nmeth.2688)
- Buenrostro et al. (2015), *Current Protocols in Molecular Biology* — [doi:10.1002/0471142727.mb2129s109](https://doi.org/10.1002/0471142727.mb2129s109)
- Schep et al. (2015), *Genome Research* — [doi:10.1101/gr.192294.115](https://doi.org/10.1101/gr.192294.115)
- Sun, Miao & Sun (2019), *Hereditas* — [doi:10.1186/s41065-019-0105-9](https://doi.org/10.1186/s41065-019-0105-9)
- Wang & Zhang (2021), *bioRxiv* — [doi:10.1101/2021.07.09.451758](https://doi.org/10.1101/2021.07.09.451758)
