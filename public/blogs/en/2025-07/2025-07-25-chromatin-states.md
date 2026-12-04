---
slug: chromatin-states
title: "Chromatin states: segmenting the genome"
description: "How chromatin-state models combine several histone marks into genome segments, what the canonical states mean, and why a state label is a summary rather than a function."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/chromatin-states-cover.jpg
---

:::info
A single histone mark rarely determines what a genomic element does. The same mark can sit at promoters in one context and at transcribed gene bodies in another, and marks co-occur in combinations that carry more information than any one of them alone. Chromatin-state models exploit this: they segment the genome into stretches that share a consistent pattern of marks — promoter-like, enhancer-like, repressed, transcribed — and summarise dozens of ChIP-seq tracks as a small set of labelled states. The labels are useful shorthand, with the important qualification that a state is a statistical summary of the input tracks, not a causal description of function.
:::

## Why one mark is not enough

Chromatin modifications come in families and combinations. A promoter in an active state typically shows H3K4me3 together with H3K27ac; a poised enhancer may carry H3K4me1 without acetylation; a Polycomb-repressed region carries H3K27me3, sometimes with H3K4me1; transcribed gene bodies carry H3K36me3. Reading any of these tracks alone mislabels elements that share a mark but differ in the rest of the pattern — for example, regions that are H3K4me1-positive and H3K27me3-positive behave differently from classic enhancers in most analyses.

The combinatorial reading also matches how the marks are produced: writers, erasers and readers act together, so the biological state is more plausibly described by the pattern than by any single modification.

## How the model works

The common design bins the genome and treats the sequence of bins as an observation of a hidden state. A hidden Markov model then learns, from the input tracks, an emission profile — which combination of marks each state shows — and transitions — how often the state changes between adjacent bins. ChromHMM learns emissions from the data itself, allowing states to be discovered rather than fixed in advance, while Segway extends the approach with continuous signal modelling. Both produce a state assignment for every bin, plus the learned emission profiles that give each state its interpretation.

The number of states is a choice, typically between 10 and 20 for mammalian data. Fewer states merge distinct patterns; more states split real elements into fragments that are harder to interpret. Because the model is learned per dataset, the same state number in two different analyses need not mean the same thing — which is the main argument for reference models.

| State (typical label) | Common mark pattern | Usual interpretation |
|---|---|---|
| Active promoter | H3K4me3 + H3K27ac | Strong, actively transcribed TSS |
| Active enhancer | H3K4me1 + H3K27ac | Distal regulatory element in use |
| Poised enhancer | H3K4me1, little H3K27ac | Prepared but not currently active |
| Polycomb-repressed | H3K27me3 (± H3K4me1) | Repressed developmental regulators |
| Heterochromatin | H3K9me3 | Constitutive repression, repeats |
| Transcribed | H3K36me3 | Gene bodies in productive transcription |

*Table 1 — The canonical state labels, the mark combinations that typically define them, and the reading they support. The mapping varies between reference models and datasets.*

## Reference models and reuse

Reference chromatin-state models fix this vocabulary. The 15-state model of Ernst and Kellis, trained across multiple human cell types and carried through the Roadmap Epigenomics project, defines the widely used state names — active promoter, enhancer, transcribed, Polycomb repressed, heterochromatin, quiescent — together with colour schemes used in most genome browsers. Applying a fixed reference model to a new dataset means the states are comparable across studies; learning a model per dataset trades that comparability for a fit closer to the specific marks measured. Figure 1 shows what a 15-state annotation looks like along a single locus, with the state vocabulary and colours used in reference models (Räisänen et al., 2025).

![Fifteen chromatin states painted along the SATB2 locus in myometrium and three leiomyoma subclasses, with the state colour legend](./imgs/chromatin-states-15-state-locus.png)

*Figure 1 — A 15-state annotation along one locus. The SATB2 region (chr2:199.2–199.4 Mb) is painted with the chromHMM state assigned to each bin in myometrium and in three leiomyoma subclasses (MED12, HMGA2, FH), and the colours on the right give the 15-state vocabulary — active TSS (TssA), flanking TSS, transcribed, enhancer, heterochromatin, bivalent and repressed states. The GWAS track above marks the association signal at the locus. The tracks are state calls, not measured marks: each state summarises the five histone ChIP-seq tracks that entered the model, so the label describes a pattern rather than a function. From panel a of Fig. 6 in [Räisänen et al. (2025), *Nature Communications* 16:4307](https://doi.org/10.1038/s41467-025-59646-w), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); cropped to that panel, otherwise unchanged.*

Transferring a model also has limits: it presumes the input tracks are comparable in quality and that the cell type does not use patterns the reference model never saw. Both assumptions deserve a check against the emission profiles when a new cell type is analysed.

## Reading states with care

The state label is a description of the ChIP-seq pattern, and the jump from pattern to function needs evidence. An "active enhancer" state identifies a region that looks like enhancers do in the training data; whether it functions in the cell, for which target gene, and how strongly it does so are separate questions, usually approached with perturbation experiments or with enhancer-gene linking methods. The same caution applies to "poised" states, which can reflect genuinely prepared elements or simply lower signal intensity.

A practical workflow combines the segmentation with orthogonal assays: ATAC-seq peaks narrow the state calls that indicate regulatory potential, RNA-seq supports promoter activity calls, and conservation or eQTL data support the enhancer interpretation. A state map used this way is a scaffold for prioritising elements rather than a final annotation, and in most analyses that is the role it serves best.

:::info
**Have your own data?** Omicslab runs epigenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Ernst et al. (2011), *Nature* — [doi:10.1038/nature09906](https://doi.org/10.1038/nature09906)
- Ernst & Kellis (2012), *Nature Methods* — [doi:10.1038/nmeth.1906](https://doi.org/10.1038/nmeth.1906)
- Hoffman et al. (2012), *Nature Methods* — [doi:10.1038/nmeth.1937](https://doi.org/10.1038/nmeth.1937)
- Kundaje et al. (2015), *Nature* — [doi:10.1038/nature14248](https://doi.org/10.1038/nature14248)
- Räisänen et al. (2025), *Nature Communications* — [doi:10.1038/s41467-025-59646-w](https://doi.org/10.1038/s41467-025-59646-w)
