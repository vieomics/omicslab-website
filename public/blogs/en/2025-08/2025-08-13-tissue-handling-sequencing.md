---
slug: tissue-handling-sequencing
title: "Tissue handling that changes sequencing results"
description: "Cold ischemia, fixation and preservation choices leave molecular traces that sequencing can detect. This post summarises what the biobanking literature reports and which handling decisions matter most for transcriptomics."
tags: [sample-quality, pre-analytical, article]
authors: [vieomics]
image: ./imgs/tissue-handling-sequencing-cover.jpg
---

:::info
Two pieces of the same tumour can produce different sequencing results if they spent different amounts of time at room temperature. The pre-analytical literature on tissue handling is not vast, but it is consistent enough to plan around: ischemia time, fixation and preservation method each leave measurable molecular traces, and those traces are largest in expression data.
:::

## Warm and cold ischemia

The changes start quickly. In the colon-cancer study by Spruessel et al., differences in gene and protein expression were detectable 5–8 minutes after resection; after 15 minutes 10–15% of the detectable molecules and, after 30 minutes, about 20% differed significantly from the snap-frozen baseline. The scale of the effect is tissue- and time-dependent. A review by Grizzle et al. concluded that for most tissues only a small proportion of transcripts — under 1% — changes over up to 3 hours of cold ischemia, with most transcripts increasing rather than decreasing within the first 2 hours. In breast tumours, the experiment by Aktas et al. found 41 transcripts changed significantly by prolonged cold ischemia, with stress-response and apoptotic genes among the induced set, enough to build an ischemic stress index from them.

## Preservation method

The same breast-tumour study compared snap-freezing with storage in RNAlater. Across methods, 481 transcripts — about 3% of those measured — differed significantly, and samples preserved in RNAlater showed slightly higher concordance with baseline after a 40-minute delay. The readings suggest that the preservation chemistry matters less than keeping it identical across all samples in a comparison: 3% of transcripts is noise for most endpoints and signal for a few, and there is no way to tell in advance which ones.

## Fixation and FFPE

Formalin-fixed material carries a different problem: fragmentation. The systematic examination of FFPE determinants by von Ahlfen et al. showed that RNA quality depends on fixation and processing conditions, including storage time and the temperature and duration of paraffin embedding, so that FFPE-derived RNA is degraded to a degree set by the protocol rather than by biology. This is why quality metrics for FFPE RNA are usually based on fragment-size distributions — DV200, the percentage of fragments longer than 200 nucleotides — rather than on a RIN, which presumes intact ribosomal peaks.

| Handling variable | Reported molecular effect | Study context |
|---|---|---|
| Cold ischemia, 5–30 min | 10–20% of detectable genes and proteins differ from baseline | Colon tissue (Spruessel et al.) |
| Cold ischemia, up to 3 h | 41 transcripts changed consistently; stress-response genes induced | Breast tumours (Aktas et al.) |
| Preservation method | ~3% of transcripts differ between RNAlater and snap-freezing | Breast tumours (Aktas et al.) |
| FFPE fixation and storage | RNA fragmentation dependent on protocol conditions | Rat and human FFPE (von Ahlfen et al.) |

*Table 1 — Pre-analytical variables with reported effects on molecular read-outs, with the sample types they were documented in.*

## Planning around it

None of these effects is large enough to abandon a sample type, and all of them are manageable. The practical core is to record ischemia and fixation times per sample, keep the preservation method identical within a comparison, and treat residual handling differences as candidate batch effects when expression results come back — much as one would treat sequencing date or library-prep lot. Because the documented effects are tissue- and endpoint-dependent, the handling log is what allows them to be ruled in or out afterwards.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Spruessel A, Steimann G, Jung M, Lee SA, Carr T, Fentz AK, Spangenberg J, Zornig C, Juhl HH, David KA. Tissue ischemia time affects gene and protein expression patterns within minutes following surgical tumor excision. *BioTechniques.* 2004;36(6):1030–1037. [doi:10.2144/04366RR04](https://doi.org/10.2144/04366RR04)
- von Ahlfen S, Missel A, Bendrat K, Schlumpberger M. Determinants of RNA quality from FFPE samples. *PLoS One.* 2007;2(12):e1261. [doi:10.1371/journal.pone.0001261](https://doi.org/10.1371/journal.pone.0001261)
- Aktas B, Sun H, Yao H, Shi W, Hubbard R, Zhang Y, Jiang T, Ononye SN, Wali VB, Pusztai L, Symmans WF, Hatzis C. Global gene expression changes induced by prolonged cold ischemic stress and preservation method of breast cancer tissue. *Mol Oncol.* 2014;8(3):717–727. [doi:10.1016/j.molonc.2014.02.002](https://doi.org/10.1016/j.molonc.2014.02.002)
- Grizzle WE, Otali D, Sexton KC, Atherton DS. Effects of cold ischemia on gene expression: a review and commentary. *Biopreserv Biobank.* 2016;14(6):548–558. [doi:10.1089/bio.2016.0013](https://doi.org/10.1089/bio.2016.0013)
