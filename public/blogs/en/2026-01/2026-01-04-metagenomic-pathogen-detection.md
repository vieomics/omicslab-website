---
slug: metagenomic-pathogen-detection
title: "Detecting pathogens with metagenomics"
description: "Metagenomic sequencing can find known and unexpected pathogens in one pass, but a detection is a sequence-similarity statement before it is anything else. The post describes how read-based and assembly-based detection work and how a result is weighed."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenomic-pathogen-detection-cover.jpg
---

:::info
Metagenomic sequencing sequences everything in a sample and asks afterwards what is there, so it can detect pathogens that were never targeted. This post describes the two main routes — read-based classification and assembly-based reconstruction — and the checks applied before treating a report as a detection rather than an artefact.
:::

## Read-based detection

The first pass is usually taxonomic classification of reads against a database: tools such as Kraken 2 or Centrifuge assign each read to a taxon, and coverage of a pathogen's genome is summarised as counts [4]. The result depends heavily on the database, its size and its contents, so the database version belongs with the output. Spurious hits are common: low-complexity regions, conserved genes and mislabelled reference sequences all produce reads that classify plausibly but mean little. A single read or a handful of reads assigned to a genus is a hint, not a detection.

## From reads to genomes

Where reads are abundant enough, assembly can reconstruct contigs and, with sufficient coverage, near-complete genomes or metagenome-assembled genomes (MAGs). Binning tools such as MetaBAT 2 group assembled contigs into genomes by coverage and composition [1], and workflows such as metaWRAP combine binning, refinement and assessment steps [2]. How well the software reproduces truth is not an open question but a benchmarked one — the CAMI evaluation measured assembly, binning and profiling tools against simulated and real communities with known composition [3]. Going from reads to a genome changes the kind of evidence: a reconstructed genome allows genes, mutations and completeness to be checked in ways read counts cannot.

## Weighing a detection

A metagenomic detection is treated as stronger when several independent signals agree: reads that map across most of a genome rather than one locus, coverage that is consistent with a real organism rather than contamination, and presence in the corresponding negative control at much lower levels. Taxonomic assignment does not by itself say anything about viability, abundance relative to load, or relevance to the clinical question. Those interpretations need separate evidence — a quantitative assay, culture, or clinical context — and sequencing does not replace them. How large the gap between a metagenomic flag and a confirmed detection can be has been measured: in 204 cerebrospinal fluid samples from patients with suspected central nervous system infections in Vietnam, metagenomic sequencing flagged a virus in 107 samples, and 30 of the 204 were confirmed by virus-specific PCR [6].

![Flowchart of a metagenomic detection attempt: 841 patients with suspected CNS infections in Vietnam, routine diagnostics identifying an etiology in 232, 609 of unknown origin, and 204 of those selected for mNGS](./imgs/metagenomic-csf-mngs-selection-flow.jpg)

*Figure 1 — How the sample side of a metagenomic detection attempt is set up once routine diagnostics stop: of 841 patients with suspected central nervous system infections admitted to 4 of 7 provincial hospitals in Vietnam (December 2012–October 2016), routine diagnosis — subculture, bacterial/viral PCR and Japanese encephalitis/dengue ELISA — identified an etiology in 232 (28%) while 609 (72%) stayed of unknown origin, and 204 of those (CSF leukocytes >5 cells/mm³, illness day ≤5) were selected for mNGS; the inset map marks the sampling sites. From [Anh et al. (2021), *Emerging Infectious Diseases* 27(1):205–213](https://doi.org/10.3201/eid2701.202723), figure file via [PMC7774551](https://pmc.ncbi.nlm.nih.gov/articles/PMC7774551/figure/F1/); authors Anh NT et al.; the article's license statement records a US Government work in the [public domain](https://pmc.ncbi.nlm.nih.gov/articles/PMC7774551/); used unchanged.*

| Signal | Reasonable reading |
|---|---|
| Reads distributed over most of a genome | A plausible detection of that organism |
| A few reads on one locus | A hint; check the database and the region |
| Present at equal levels in the negative control | Probably contamination or reagent-associated |
| Assembled genome with uniform coverage | Strong sequence evidence; biology still needs other assays |

*Table 1 — How the common categories of metagenomic detection output are read.*

## On the platform

nf-core/mag covers this second route — host read filtering, assembly, binning and genome refinement — for metagenomic samples [5]. On Omicslab it runs as an analysis job on private datasets, with the database versions recorded alongside the results so that a detection can be traced to what was actually searched.

:::info
**Have your own data?** Omicslab runs pathogen genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Kang DD, Li F, Kirton E, et al. MetaBAT 2: an adaptive binning algorithm for robust and efficient genome reconstruction from metagenome assemblies. *PeerJ.* 2019;7:e7359. [doi:10.7717/peerj.7359](https://doi.org/10.7717/peerj.7359)
- Uritskiy GV, DiRuggiero J, Taylor J. MetaWRAP — a flexible pipeline for genome-resolved metagenomic data analysis. *Microbiome.* 2018;6(1):158. [doi:10.1186/s40168-018-0541-1](https://doi.org/10.1186/s40168-018-0541-1)
- Sczyrba A, Hofmann P, Belmann P, et al. Critical Assessment of Metagenome Interpretation — a benchmark of metagenomics software. *Nat Methods.* 2017;14(11):1063–1071. [doi:10.1038/nmeth.4458](https://doi.org/10.1038/nmeth.4458)
- Chiu CY, Miller SA. Clinical metagenomics. *Nat Rev Genet.* 2019;20(6):341–355. [doi:10.1038/s41576-019-0113-7](https://doi.org/10.1038/s41576-019-0113-7)
- `nf-core/mag`: [https://nf-co.re/mag](https://nf-co.re/mag)
- Anh NT, Nhu LNT, Hong NTT, et al. Viral metagenomic analysis of cerebrospinal fluid from patients with acute central nervous system infections of unknown origin, Vietnam. *Emerg Infect Dis.* 2021;27(1):205–213. [doi:10.3201/eid2701.202723](https://doi.org/10.3201/eid2701.202723)
