---
slug: repeat-masking
title: "Repeat masking before gene prediction: why lowercase matters"
description: "Repeat masking marks repetitive sequence so gene predictors do not read it as coding. The library and the masking mode change how much is masked, and with it the gene set."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/repeat-masking-cover.jpg
---

:::info
Repeat masking marks sequence that looks repetitive so that later steps can treat it differently. Gene predictors score coding potential, and transposon-derived sequence contains open reading frames that score well; without masking, those regions accumulate as genes. The step is routine in eukaryotic annotation and often skipped in bacteria, where the repeats are of a different kind. Either way, the library and the masking mode change the gene set, and both belong in the methods.
:::

## Why repeats interfere

An ab initio predictor asks whether a stretch of sequence looks like a protein-coding gene. Transposons carry their own coding sequence — transposases, resolvases, reverse transcriptases — and fragments of it, at various stages of decay, are scattered through most eukaryotic genomes. Those fragments can be predicted as genes, and a family with a thousand copies can add a thousand entries to the gene count.

Repetition also damages the assembly before annotation begins. Copies that are nearly identical collapse into one, so a gene inside a repeat may be present once instead of many times, or truncated at the join. Masking does not repair that; it only stops the predictor from building on it.

![Schematic of an LTR transposon: genes for transposition between two long terminal repeats](./imgs/retrotransposon-schematic.jpg)

*Figure 1 — An LTR transposon: the coding region for transposition sits between two long terminal repeats. That coding region — transposase, reverse transcriptase and their relatives — is what an ab initio predictor reads as a gene, and copies in various states of decay are what masking takes out of the gene set. Schematic of a retrotransposon by Sogeking, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Retrotransposon.jpg), public domain.*

## Hard masking and soft masking

Hard masking replaces repeat positions with `N`. The sequence is gone from the view of every downstream tool, which is unambiguous and irreversible.

Soft masking leaves the bases in place and writes them in lowercase. Predictors that honour lowercase skip those positions during model building but can still use them as evidence later; predictors that ignore case treat the region as ordinary sequence. RepeatMasker writes lowercase by default and can replace masked positions with `N` when asked. Because the two conventions produce different gene sets, the mode has to be recorded.

## Building the library

RepeatMasker screens a genome against a library of consensus repeats. Dfam provides curated models and is the default source for many workflows; Repbase was long the reference collection but is no longer freely redistributed, which matters for reproducibility. RepeatModeler2 builds a library de novo from the genome itself and is usually combined with a curated set.

For plants and other repeat-rich genomes, EDTA combines several structural detectors and filters the output. For bacteria the problem is narrower: insertion sequences, rRNA operons and low-complexity regions. ISfinder is the reference collection for insertion sequences, and rRNA and tRNA are better handled by dedicated predictors than by a repeat library.

![Schematic of a bacterial insertion sequence: a central region of genes for transposition flanked by two inverted repeats](./imgs/insertion-sequence-schematic.jpg)

*Figure 2 — A bacterial insertion sequence: the genes for transposition sit between two inverted repeats. That layout is what lets a library such as ISfinder recognise the element, and it is also why an unmasked copy can move between plasmid and chromosome and leave fragments behind in the annotation. Schematic of an insertion sequence by Sogeking, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Insertion_sequence.jpg), public domain.*

## The cost of masking too much

| Library | Content | Suited to | Main risk |
|---|---|---|---|
| Dfam | curated repeat families and models | eukaryotes, general use | families absent from the release go unmasked |
| RepeatModeler2 | de novo families from the genome | repeat-rich genomes | misclassified genes enter the library |
| EDTA | structural TE detectors, filtered | plants, large genomes | runtime, duplicate families |
| ISfinder | insertion sequences | bacteria, mobile elements | no rRNA or low-complexity models |

*Table 1 — Four repeat libraries, what they contain, and the failure each one invites.*

Aggressive masking removes real genes. Multi-copy gene families, rRNA genes and low-complexity stretches inside coding sequence are all candidates for over-masking, and a family that loses its members produces a gene count that looks cleaner and is wrong in the other direction. Comparing gene counts with and without masking, and checking that known single-copy genes survive, is a cheap control.

The opposite failure is quieter. An unmasked IS element contributes fragments that pass the length and coding filters, and the annotation grows by dozens of partial genes that no database supports.

## Reporting

The library name and version, whether masking was hard or soft, the fraction of the assembly masked, and the gene count before and after are reported. Tool versions go with the annotation. Where masking was skipped — as it often is for bacteria — that is stated as a decision rather than left implicit, because a reader comparing two gene counts needs to know whether the same preprocessing was applied.

## On the platform

[nf-core/bacass](https://nf-co.re/bacass) annotates the assembly with Prokka by default, or with Bakta, DFAST or LIFTOFF on request, and those tools predict rRNA and tRNA themselves. Repeat masking is not a step inside the pipeline: where a genome needs it, it is applied before annotation and the library is recorded alongside the run. On Omicslab the annotation runs as an Analysis job, and the version and parameters travel with the result.

:::info
**Have your own data?** Omicslab runs assembly and annotation on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Tempel S. Using and understanding RepeatMasker. *Methods in Molecular Biology.* 2012;859:29–51. [doi:10.1007/978-1-61779-603-6_2](https://doi.org/10.1007/978-1-61779-603-6_2)
- Flynn JM, Hubley R, Goubert C, et al. RepeatModeler2 for automated genomic discovery of transposable element families. *PNAS.* 2020;117(17):9451–9457. [doi:10.1073/pnas.1921046117](https://doi.org/10.1073/pnas.1921046117)
- Ou S, Su W, Liao Y, et al. Benchmarking transposable element annotation methods for creation of a streamlined, comprehensive pipeline. *Genome Biology.* 2019;20:275. [doi:10.1186/s13059-019-1905-y](https://doi.org/10.1186/s13059-019-1905-y)
- Siguier P, Perochon J, Lestrade L, Mahillon J, Chandler M. ISfinder: the reference centre for bacterial insertion sequences. *Nucleic Acids Research.* 2006;34(suppl_1):D32–D36. [doi:10.1093/nar/gkj014](https://doi.org/10.1093/nar/gkj014)
- Storer J, Hubley R, Rosen J, Wheeler TJ, Smit AF. The Dfam community resource of transposable element families, sequence models, and genome annotations. *Mobile DNA.* 2021;12:2. [doi:10.1186/s13100-020-00230-y](https://doi.org/10.1186/s13100-020-00230-y)
