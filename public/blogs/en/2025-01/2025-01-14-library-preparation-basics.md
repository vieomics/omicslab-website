---
slug: library-preparation-basics
title: "Library preparation: what the bench step decides about the data"
description: "Fragmentation, adapters, size selection and amplification leave a signature in every read. How library choices shape coverage, duplicates and bias before sequencing begins."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/library-preparation-basics-cover.jpg
---

:::info
A sequencing library is the physical form in which nucleic acid enters the instrument: fragments of a suitable size, carrying adapters the platform can bind and indexes that identify the sample. The run reads whatever the library contains, so decisions taken at the bench — how the DNA was fragmented, which fragments were kept, how many PCR cycles were applied — are already part of the result. This article describes what each step controls and how its consequences appear in the reads.
:::

## What a library actually is

A library converts extracted nucleic acid into molecules the sequencer can read. For Illumina that means double-stranded fragments with P5 and P7 adapters and, when samples are pooled, i5 and i7 indexes. Nanopore libraries attach a motor protein and a leader sequence instead, and the native strand may be read directly. In every case the library fixes insert size ([what insert size means](/en/blogs/insert-size)), strand orientation and whether the original molecule can still be identified after amplification.

## Fragmentation and size selection

Mechanical shearing, usually by sonication, breaks DNA at near-random positions and gives the most unbiased starting point. Enzymatic tagmentation with Tn5 fragments and adds adapters in one reaction, which suits low inputs but carries insertion preferences that can be visible as uneven coverage (Head et al., 2014).

Size selection then decides which fragments enter the run. Bead-based selection with tuned ratios removes very short fragments and adapters; narrower distributions improve clustering and assembly, while broader ones retain more of the original complexity. Amplicon libraries skip fragmentation entirely, and their coverage reflects primer placement rather than the genome.

![Agarose gel with DNA ladders](./imgs/library-size-selection.jpg)

*Figure 1 — A gel with DNA ladders: size selection keeps a narrow fragment range and removes short fragments and adapter dimers. Photo: [Joseph Elsbernd](https://commons.wikimedia.org/wiki/File:Agarose_gel_with_DNA_ladders.jpg), Wikimedia Commons, CC BY 2.0.*

## Adapters, indexes and pooling

Adapters serve two purposes: they let the fragment bind to the flow cell and provide the priming sites for sequencing. Indexes are added during or after adapter ligation so that several libraries can be sequenced together. On patterned flow cells, index hopping can assign a small fraction of reads to the wrong sample; unique dual indexes reduce that risk, and the effect is worth checking in any highly multiplexed run (Kircher et al., 2012).

![Structure of an Illumina library molecule](./imgs/library-adapters.jpg)

*Figure 2 — An Illumina library molecule: insert DNA flanked by adapters, primer-binding sites, indexes and terminal sequences. Diagram: [DMLapato](https://commons.wikimedia.org/wiki/File:DNA_prep_for_illumina_sequencing.jpg), Wikimedia Commons, CC BY-SA 4.0.*

Pooling is part of library quality. Libraries are usually quantified by qPCR, not absorbance, because only a fraction of molecules form clusters. An imbalanced pool produces uneven read numbers, and rebalancing costs more than measuring beforehand.

## Amplification and its signatures

PCR recovers libraries from small inputs, but each cycle adds duplication and GC bias, since GC-rich fragments amplify less efficiently ([GC content and PCR bias](/en/blogs/gc-content-pcr-bias)). Duplicate rates rise with cycle number, and duplicates appear in the data as reads sharing start and end coordinates (Aird et al., 2011). Not every duplicate is a PCR artefact: optical duplicates arise when one cluster is called twice.

![Polymerase chain reaction cycles](./imgs/library-pcr-cycles.jpg)

*Figure 3 — PCR cycles: denaturation, primer annealing and extension double the target each cycle; the same exponential amplification also amplifies library bias. Diagram: [Tpirojsi](https://commons.wikimedia.org/wiki/File:Polymerase_chain_reaction_diagram.jpg), Wikimedia Commons, public domain.*

PCR-free protocols avoid this, at the cost of a higher input requirement — often several hundred nanograms — and remain unsuitable when material is limiting. For low-input work, unique molecular identifiers can tag each original molecule before amplification, so that duplicates can be collapsed by molecule rather than by coordinate. Whole-genome amplification extends the input range further, but it adds chimeras and uneven coverage that downstream correction does not fully remove. Protocols for picogram inputs exist, but they need additional handling (Parkinson et al., 2012).

## The RNA choice is a selection decision

For RNA, library preparation begins with a decision about which transcripts to keep. Poly(A) selection enriches mature messenger RNA and depends on an intact poly(A) tail; ribosomal RNA depletion keeps a broader set, including non-polyadenylated and degraded transcripts. The two protocols answer different questions, and the choice defines the denominator for every expression estimate that follows. Stranded protocols add another layer: they preserve which strand produced the transcript, which matters for antisense transcription and overlapping genes.

## Matching library to question

| Step | Common options | What it changes in the data |
|---|---|---|
| Fragmentation | Mechanical shearing, tagmentation, none (amplicon) | End randomness, minimum input, insert size |
| Size selection | Bead ratio, gel extraction, none | Insert distribution, read overlap, assembly continuity |
| Indexing | Single or unique dual indexes | Demultiplexing accuracy, index hopping |
| Amplification | PCR-free, 8–15 cycles | Duplicate rate, GC bias, input floor |
| RNA selection | Poly(A) capture, rRNA depletion | Which transcripts are represented and quantified |

*Table 1 — Library decisions and the data properties they influence.*

The library should match the analysis, not only the sequencer. An assembly benefits from long inserts and high complexity; a small RNA study needs a tight short-insert selection; a low-input clinical sample needs amplification and probably UMIs. Recording protocol, input mass and cycle number alongside the reads is what makes a later shift in coverage or duplicates interpretable.

## On the platform

`nf-core/rnaseq` takes the library protocol into account through `--strandedness`, which must match how the library was made; a mismatch changes gene assignment without producing an error. The pipeline, parameters and container versions are documented at [nf-co.re/rnaseq](https://nf-co.re/rnaseq). On Omicslab the setting is part of the Analysis job configuration and is stored with the run.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Head, S. R., Komori, H. K., LaMere, S. A., Whisenant, T., Van Nieuwerburgh, F., Salomon, D. R. & Ordoukhanian, P. (2014). Library construction for next-generation sequencing: overviews and challenges. *BioTechniques*, 56, 61–77. [doi:10.2144/000114133](https://doi.org/10.2144/000114133)
- Aird, D. et al. (2011). Analyzing and minimizing PCR amplification bias in Illumina sequencing libraries. *Genome Biology*, 12, R18. [doi:10.1186/gb-2011-12-2-r18](https://doi.org/10.1186/gb-2011-12-2-r18)
- Kircher, M., Sawyer, S. & Meyer, M. (2012). Double indexing overcomes inaccuracies in multiplex sequencing on the Illumina platform. *Nucleic Acids Research*, 40, e3. [doi:10.1093/nar/gkr771](https://doi.org/10.1093/nar/gkr771)
- Parkinson, N. J. et al. (2012). Preparation of high-quality next-generation sequencing libraries from picogram quantities of target DNA. *Genome Research*, 22, 125–133. [doi:10.1101/gr.124016.111](https://doi.org/10.1101/gr.124016.111)

- Cover image: [DNA purification](https://commons.wikimedia.org/wiki/File:DNA_purification.jpg) — Mike Mitchell, Wikimedia Commons, Public domain
