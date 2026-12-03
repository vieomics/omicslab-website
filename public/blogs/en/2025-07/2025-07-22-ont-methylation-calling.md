---
slug: ont-methylation-calling
title: "Methylation calling from Nanopore reads"
description: "How base modification callers turn Nanopore electrical signals into per-read methylation calls, and where those calls remain uncertain."
authors: [vieomics]
tags: [epigenetics, nanopore, article]
image: ./imgs/ont-methylation-calling-cover.jpg
---

:::info
A Nanopore sequencer reads a single DNA molecule by measuring the electrical current as it threads through a protein pore. Base modifications leave their trace in that current, which means methylation can be called from the raw signal without a conversion step such as bisulfite or enzymatic deamination. The calls arrive per read, with a probability attached, so a Nanopore methylome is a set of molecule-level observations rather than a per-site average. That changes what is possible — haplotype-resolved methylation, methylation on reads from individual molecules in repetitive regions — and it also changes how the output should be checked before interpretation.
:::

## The signal carries more than bases

The basecaller's job is to translate a noisy current trace into bases. Most 5-methylcytosines produce a current that differs only slightly from unmodified C in the same sequence context, so the basecaller is not the right place to look for the modification: its output is deliberately a canonical sequence. Modification calling is a separate step that re-aligns the signal to the canonical basecalls and asks, position by position, whether the evidence is better explained by a methylated or an unmethylated base.

The statistical problem is hard because the current depends on several bases at once — the pore reads roughly a five-to-nine-base window — so a modification is inferred from a local pattern rather than from a single position. Early methods treated the whole read; current models score individual modified sites using a context window around them.

## The calling stack

In the current Oxford Nanopore stack, the basecaller emits bases together with a move table that records which bases were called at which signal samples, and a modification model scores candidate sites on top of that alignment. Third-party tools such as Megalodon and DeepSignal implemented the same pattern before it was folded into the official pipeline. The output is a per-read, per-site probability, and the pileup across reads at each genomic site is what most analyses ultimately consume.

The models are trained on templates with known methylation states. Synthetic training sets are typically produced by PCR, which copies methylated and unmethylated cytosines equally, giving reads that are fully methylated or fully unmethylated at every position — a convenient control, though a narrower spectrum of contexts than real genomic DNA provides.

## What per-read calls make possible

Because no conversion is performed, the DNA is read as sequenced: long molecules, no conversion-induced fragmentation, no C-to-T collapse of the alphabet. Long reads cross repeat-rich regions and full imprinted differentially methylated regions that short converted reads often cannot span, and each read keeps its own methylation state, so allele-specific methylation and methylation heterogeneity can be examined directly at the molecule level.

The calls also behave differently from conversion-based data in one important respect: they are not a measurement of the underlying chemistry but a model prediction. When the model, the chemistry or the calibration changes, the numbers can move without any biological change — an argument for keeping the software version fixed within a project and for re-deriving conclusions when it is not.

| Property | Conversion-based (bisulfite, EM-seq) | Nanopore calling |
|---|---|---|
| Observation unit | Per site, pooled over reads | Per read, per site |
| Modification readout | Chemical conversion, then C/T counting | Signal-based model prediction |
| 5mC vs 5hmC | Not distinguished without extra steps | Depends on the trained model |
| Read length | Short to medium, conversion-shortened | Long, native molecules |
| Main bias source | Conversion efficiency, coverage skew | Model accuracy by context |
| Repeat and DMR coverage | Limited by short converted fragments | Direct, subject to basecall accuracy |

*Table 1 — The two families of methylation assays measure the same chemistry through very different operations.*

## Where the calls wobble

Recall is highest for CpG methylation, the context the models are trained on most intensively. Performance degrades for non-CpG contexts and for modifications other than 5mC, and published evaluations report that precision and recall vary with read length, coverage and flow-cell and software versions. Allele-level and motif-level checks are therefore part of reading the output: comparing the distribution of calls on known fully unmethylated and fully methylated controls, and checking that aggregated CpG methylation levels look plausible against reference methylomes where they exist.

One practical consequence is that Nanopore methylation calls are best treated as estimates to be aggregated. A single read's modification probability is a weak observation; the value of the assay comes from stacking many reads per site and from the per-read structure, not from the per-read precision.

:::info
**Have your own data?** Omicslab runs epigenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Simpson et al. (2017), *Nature Methods* — [doi:10.1038/nmeth.4184](https://doi.org/10.1038/nmeth.4184)
- Rand et al. (2017), *Nature Methods* — [doi:10.1038/nmeth.4189](https://doi.org/10.1038/nmeth.4189)
- Stoiber et al. (2016), *bioRxiv* — [doi:10.1101/094672](https://doi.org/10.1101/094672)
