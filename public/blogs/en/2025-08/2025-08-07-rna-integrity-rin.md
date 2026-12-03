---
slug: rna-integrity-rin
title: "RNA integrity (RIN) and what it predicts"
description: "RIN compresses an RNA electropherogram into a 1–10 score. This post covers how the number is produced, what degradation does to RNA-seq measurements, and where a single score stops being informative."
tags: [sample-quality, rna-integrity, article]
authors: [vieomics]
image: ./imgs/rna-integrity-rin-cover.jpg
---

:::info
The RNA Integrity Number (RIN) has become the standard way sequencing facilities and journals describe RNA quality: a 1–10 score derived from one electropherogram. The number is convenient, but it is a prediction from a single trace, not a certificate for the downstream experiment. This post describes how the score is produced, what degradation demonstrably does to RNA-seq data, and where the single number loses its meaning.
:::

## How a RIN is produced

The algorithm behind the RIN was trained on 1,208 RNA electropherograms recorded on the Agilent 2100 Bioanalyzer, combining information-theoretic feature selection with Bayesian learning to select a prediction model, so that the score is assigned in a user-independent way. Before it existed, quality assessment relied largely on the 28S/18S peak area ratio, which the comparison by Imbeaud et al. found inconsistent between operators and measurement conditions. The RIN inherits the strengths and limits of that platform: it describes an electrophoretic trace, and capillary age, fluorophore chemistry and instrument state can all shift traces between runs.

## What degradation does to RNA-seq

Degradation does not act uniformly across transcripts, which is why ordinary normalisation does not remove its effects. In the degradation experiment by Opitz et al., expression differences induced by degradation alone reappeared consistently across time points, while degraded tumour RNA with RIN values above 5 could still support expression analysis when compared only against similarly degraded samples. The RNA-seq study by Gallego Romero et al. quantified transcript-specific biases in low-RIN libraries and showed that modelling RIN as a covariate recovered much of the signal where RIN was not associated with the biological effect of interest. Both observations point the same way: degraded samples can be usable, but they should be compared against samples of similar RIN, and the RIN of every sample should be recorded at extraction time.

| Workflow | Quality criteria commonly requested | What to expect if they are not met |
|---|---|---|
| Bulk RNA-seq | RIN ≥ 7 | 3′ bias, fewer detected transcripts, group-specific artefacts |
| Expression analysis on degraded RNA | Similar RIN within the comparison | Modelling RIN as a covariate helps |
| 3′ tag or FFPE RNA-seq | DV200 (% of fragments > 200 nt) | RIN is less informative for fragmented RNA |
| Single-cell RNA-seq | High intactness | Transcript loss likely; approach needs validation |

*Table 1 — Quality criteria typically requested per RNA-seq workflow, as reported in the cited studies.*

## What a single number does not capture

A RIN describes the RNA in the tube, not the sample it came from: two samples can share a score yet differ in which transcripts survived, and small-RNA analyses interact with the score differently from standard polyA workflows. The score also depends on the measurement platform, so values recorded on different instruments or chemistries are not automatically comparable. Reporting the raw 28S/18S ratio and the DV200 alongside the RIN costs little and makes the QC trail interpretable later.

## On the platform

When RNA-seq data are delivered as FASTQ, the per-sample QC summaries in our reports — per-base quality, overrepresented sequences and alignment bias along transcript bodies — often expose degradation that was never reported upstream. On Omicslab these summaries accompany every transcriptomics analysis, so mismatched RNA quality between groups becomes visible before interpretation rather than after.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Schroeder A, Mueller O, Stauber S, Hollmann I, Auer M, Bacher M, Leitz N, Palmer N, Plant K. The RIN: an RNA integrity number for assigning integrity values to RNA measurements. *BMC Mol Biol.* 2006;7:3. [doi:10.1186/1471-2199-7-3](https://doi.org/10.1186/1471-2199-7-3)
- Imbeaud S, Graudens E, Boulanger V, Barlet X, Zaborski P, Eveno E, Mueller O, Schroeder A, Auffray C. Towards standardization of RNA quality assessment using user-independent classifiers of microcapillary electrophoresis traces. *Nucleic Acids Res.* 2005;33(6):e56. [doi:10.1093/nar/gni054](https://doi.org/10.1093/nar/gni054)
- Opitz L, Salinas-Riester G, Grade M, Jung K, Jo P, Emons G, Ghadimi BM, Beissbarth T, Gaedcke J. Impact of RNA degradation on gene expression profiling. *BMC Med Genomics.* 2010;3:36. [doi:10.1186/1755-8794-3-36](https://doi.org/10.1186/1755-8794-3-36)
- Gallego Romero I, Pai AA, Tung J, Gilad Y. RNA-seq: impact of RNA degradation on transcript quantification. *BMC Biol.* 2014;12:42. [doi:10.1186/1741-7007-12-42](https://doi.org/10.1186/1741-7007-12-42)
