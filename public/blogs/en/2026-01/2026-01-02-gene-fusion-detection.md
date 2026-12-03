---
slug: gene-fusion-detection
title: "Gene fusions from RNA-seq and DNA sequencing"
description: "What RNA-seq and DNA sequencing each contribute to gene fusion detection, how read-mapping callers such as STAR-Fusion and Arriba work, and why filtering and validation decide most of the result quality."
authors: [vieomics]
tags: [cancer-genomics, gene-fusions, article]
image: ./imgs/gene-fusion-detection-cover.jpg
---

:::info
Gene fusions — chimeric genes produced by chromosome rearrangements — are among the better-characterised drivers in cancer, from BCR::ABL1 in chronic myeloid leukaemia to kinase fusions recurring across solid tumours. They can be detected from RNA-seq, from DNA sequencing, or from both together. This post describes how the two data types see a fusion differently, how read-mapping callers work, and why the filtering step dominates the quality of the result.
:::

## Fusions in the cancer genome

A fusion gene forms when a rearrangement joins parts of two genes, frequently as a by-product of a translocation, inversion or deletion. Kinase fusions are the most studied class because the fused kinase domain can become constitutively active, and survey work across solid tumour types reported recurrent kinase fusions in a substantial fraction of samples, many of them in genes with available or exploratory inhibitors. Pan-cancer analysis of TCGA data further catalogued driver fusions and their frequency across cancer types. What a survey like that illustrates is that fusion detection is not an exotic add-on but a routine part of tumour characterisation.

## Detecting fusions in RNA-seq

| Evidence | What it detects | Typical callers | Main caution |
|---|---|---|---|
| RNA-seq chimeric reads | Expressed fusion transcripts, at the junction | STAR-Fusion, Arriba, FusionCatcher | Read-through and mis-mapping artefacts |
| DNA whole-genome sequencing | Structural breakpoints, expressed or not | Manta, GRIDSS, Delly | Fusions are not identified as such; needs annotation and expression |
| Targeted panels | Fusions within the panel design | Caller per assay | Misses anything outside the panel |

*Table 1 — Three data sources for fusion detection and what each one sees.*

RNA-seq detects the transcript: reads that map across the fusion junction, split between the two partners, plus pairs that span the junction at a distance. This has two consequences. A fusion that is silent at the RNA level will not be found from RNA-seq, and conversely, finding a transcript does not by itself show the underlying genomic rearrangement.

## Callers and what the benchmarks show

Read-mapping callers align reads with an splice-aware or chimeric-aware aligner, collect junction-supported candidates and then filter them. Two widely used tools are STAR-Fusion, which processes STAR aligner output, and Arriba, which also builds on STAR and was designed for short runtime. In a benchmark of 23 fusion-detection methods over simulated and real cancer RNA-seq data, the STAR-Fusion authors reported that STAR-Fusion, Arriba and STAR-SEQR were the most accurate and fastest for cancer transcriptomes. Independent evaluation is not a substitute for a validation on one's own data, but it indicates which implementations have been stress-tested.

## Why filtering dominates the result

Most raw fusion candidates are artefacts. Read-through transcription between neighbouring genes produces chimeric-looking reads in normal tissue; paralogs and repetitive sequences produce mis-mapped reads; very highly expressed genes produce spurious junction support. Fusion callers therefore ship extensive annotation filters — known read-through pairs, normal-tissue fusions, paralogs — and the published studies spent much of their effort on heuristics that separate real events from these classes. The composition of the filter list is a large part of why two callers disagree, and why a fusion reported without its supporting reads and breakpoints is hard to evaluate. Where the finding matters, junction-spanning evidence or an orthogonal confirmation is worth obtaining.

## DNA evidence complements RNA

The two data types answer different questions. DNA sequencing localises the breakpoint exactly and finds rearrangements whether or not they are expressed; RNA-seq shows which fusions are transcribed and, with their isoforms, what the resulting transcript looks like. Fusions detected in RNA-seq that correspond to a copy-number or rearrangement event seen in the tumour's DNA data are the easiest to interpret. We typically report RNA-seq calls together with any matching DNA evidence rather than choosing one source alone.

:::info
**Have your own data?** Omicslab runs cancer-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Haas et al. (2019), *Genome Biology* — [doi:10.1186/s13059-019-1842-9](https://doi.org/10.1186/s13059-019-1842-9)
- Uhrig et al. (2021), *Genome Research* — [doi:10.1101/gr.257246.119](https://doi.org/10.1101/gr.257246.119)
- Stransky et al. (2014), *Nature Communications* — [doi:10.1038/ncomms5846](https://doi.org/10.1038/ncomms5846)
- Gao et al. (2018), *Cell Reports* — [doi:10.1016/j.celrep.2018.03.050](https://doi.org/10.1016/j.celrep.2018.03.050)
