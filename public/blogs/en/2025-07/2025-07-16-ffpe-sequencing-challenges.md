---
slug: ffpe-sequencing-challenges
title: "FFPE samples: what degradation does to a variant call"
description: "Formalin fixation fragments DNA and leaves chemical lesions that mimic mutations. What that means for coverage, allele fractions and the calls that should be trusted."
authors: [vieomics]
tags: [clinical-genomics, cancer-genomics, article]
image: ./imgs/ffpe-sequencing-challenges-cover.jpg
---

:::info
Formalin fixation preserves tissue architecture but damages DNA: it cross-links proteins to nucleic acids, fragments the backbone and deaminates cytosine bases. Sequencing a formalin-fixed, paraffin-embedded (FFPE) block therefore starts from short, chemically modified templates. Many variants are still called correctly, and FFPE whole-genome sequencing has been shown to work on routine specimens. The calls most at risk are the ones near the detection limit, where a real low-fraction variant and a lesion-derived artefact have similar support.
:::

## What formalin does to DNA

Two lesions matter most. Cytosine deamination converts cytosine to uracil, which the polymerase reads as thymine, producing C:G→T:A transitions that are indistinguishable from a real mutation unless the uracil is removed or the pattern is modelled. Oxidation produces 8-oxoguanine, which can pair with adenine and give G:C→T:A changes.

![Chemical structure of cytosine converting to uracil through hydrolytic deamination](./imgs/cytosine-deamination-uracil.png)

*Figure — Cytosine deamination. Hydrolytic deamination replaces the amino group at position 4 of cytosine with a carbonyl, converting it to uracil; the polymerase reads uracil as thymine, so the original C:G pair is copied as T:A. The same reaction acting on 5-methylcytosine produces thymine directly. Diagram by Yikrazuul, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DesaminierungCtoU.png), public domain.*

Fixation also creates cross-links and single-strand breaks. The resulting fragments are typically a few hundred base pairs or shorter, and the fragment-size distribution is itself a quality signal: a library with a median insert below roughly 100 bp leaves little room for alignment and duplicate discrimination.

## Short fragments and library behaviour

Short inserts change coverage in ways that matter for calling. Reads pile up near fragment ends, where damage is concentrated and where alignment is least certain. Regions that are hard to map or GC-rich may drop out altogether, and a dropout in a tumour sample can look like a homozygous deletion to a copy-number tool.

Duplicate marking is also less efficient, because short fragments have fewer distinguishable start positions. Molecular barcodes reduce that problem but add library complexity of their own. In practice, FFPE libraries often need more input, more PCR cycles and a more careful look at the fragment-size trace than frozen material.

## Artefacts that survive filtering

| Artefact | Likely cause | Common mitigation |
|---|---|---|
| C:G→T:A at low allele fraction | Cytosine deamination | Uracil-DNA glycosylase, FFPE-aware filters, matched normal |
| Chimeric read pairs | Template switching during library prep | Read-pair filters, longer inserts where possible |
| Gaps in coverage | Cross-links and fragmentation | More input, repair, coverage thresholds |
| Indels in homopolymers | Polymerase slippage on damaged template | Orthogonal validation, conservative indel filters |
| False low-fraction variants | Damaged bases and amplification errors | Replicate libraries, barcodes, higher thresholds |

*Table 1 — Common FFPE artefacts and the usual ways of limiting them.*

The deamination signal is the one that most often survives standard filters, because it produces exactly the substitution class that real tumour mutations produce. FFPE-specific variant callers model it, but a model can only down-weight a signal; it cannot always separate a lesion from a mutation.

## Block age and storage

Older blocks generally yield more fragmented DNA, and fixation time matters as much as storage time: prolonged fixation in unbuffered formalin increases damage. Studies of whole-genome sequencing from routine FFPE specimens report usable data with reduced coverage uniformity, and exome studies have shown that clinically relevant variants can be recovered. Neither result implies that every block will perform equally, and a failed library is often a property of the block rather than of the pipeline.

## What to record and what to validate

Record the fixation time, block age, DNA integrity measure and library yield alongside the run. These variables explain most of the variation between FFPE samples and are usually missing from the final report.

Where possible, use a matched normal from the same block or an adjacent section, so that fixation artefacts shared by both samples are subtracted. For a variant that changes clinical management, confirm by an orthogonal method rather than relying on a single library. And treat very low allele fractions in FFPE with more caution than the same fraction in a frozen sample: the prior probability of an artefact is higher.

## On the platform

`nf-core/sarek` handles FFPE tumour-normal pairs in the same way as frozen material, with trimming, duplicate marking and the usual somatic callers; the matched normal remains the main artefact control available in the workflow, and tools that model orientation bias are run outside the default path. The pipeline, its parameters and its containers are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and the fragment-size and coverage metrics are kept with the run report so a low-yield library can be recognised before the calls are interpreted.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

`nf-variants` packages this analysis for production across matched normal/tumour, tumour-only and FFPE samples, on Illumina, ONT and MGI, with ACMG/AMP annotation built in. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- Do & Dobrovic (2015), *Clinical Chemistry* — [doi:10.1373/clinchem.2014.223040](https://doi.org/10.1373/clinchem.2014.223040)
- Haile et al. (2019), *Nucleic Acids Research* — [doi:10.1093/nar/gky1142](https://doi.org/10.1093/nar/gky1142)
- Robbe et al. (2018), *Genetics in Medicine* — [doi:10.1038/gim.2017.241](https://doi.org/10.1038/gim.2017.241)
- Van Allen et al. (2014), *Nature Medicine* — [doi:10.1038/nm.3559](https://doi.org/10.1038/nm.3559)
