---
slug: ngs-platforms-comparison
title: "Comparing sequencing platforms: Illumina, MGI, Element, Ion Torrent, Ultima and long reads"
description: "Read length, error mode, throughput, run time and cost structure separate the main platform families. A comparison framed around the questions each design has to answer, including Element, Ion Torrent, Ultima, PacBio, CycloneSEQ and QNome."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/ngs-platforms-comparison-cover.jpg
---

:::info
A sequencing platform is chosen twice: once when a study is designed and again when the budget is fixed. Comparison tables usually list read length and output per run, but the properties that decide a project are narrower — whether the measurement can span the region of interest, which error mode dominates, how much sample is needed, and what the analysis costs after the run. The platform families below are compared on those properties rather than ranked. Figures are typical ranges; chemistry and instrument versions move them.
:::

## The measurement comes before the instrument

No platform is best in general. Short reads sample a molecule in fragments; long reads follow a molecule from end to end. Most other differences follow from that one: how evenly coverage accumulates, whether repeats can be crossed, which errors dominate, and which assemblies or variant calls are defensible from the data.

Within the short-read group, the differences are now mostly engineering and supply rather than a change in the measurement. Within the long-read group, the differences are more substantial: accuracy, read-length distribution and the maturity of the basecalling and assembly ecosystem still separate the platforms.

![Overview of sequencing technologies by read length, PCR strategy and chemistry](./imgs/ngs-platform-overview.jpg)

*Figure 1 — Platform families by read length, PCR strategy and sequencing chemistry. From [Satam et al. (2023)](https://doi.org/10.3390/biology12070997), CC BY 4.0.*

## Illumina: short reads at depth

Illumina instruments sequence by synthesis with reversible terminators. A typical run returns 2×75–300 bp reads, substitution errors dominate, and most bases exceed Q30 ([what that score means](/en/blogs/phred-quality-scores)). Output ranges from a few million reads on a benchtop instrument to billions on a production instrument, which is what makes deep coverage of large genomes routine (Goodwin et al., 2016; Hu et al., 2021).

![Bridge amplification and cluster generation on an Illumina flow cell](./imgs/ngs-illumina-cluster.png)

*Figure 2 — Bridge amplification: a library molecule binds the flow cell, folds over, is copied, and forms a clonal cluster. Diagram: [DMLapato](https://commons.wikimedia.org/wiki/File:Cluster_Generation.png), Wikimedia Commons, CC BY-SA 4.0.*

The limitation is geometric. A 150 bp read cannot cross a repeat longer than 150 bp, and pairing extends that only to the fragment length. Structural variants, tandem repeats, segmental duplications and phasing are therefore inferred from depth and discordant pairs rather than observed directly. For SNP and indel discovery at scale that inference is well characterised; for rearrangements in repetitive regions it is where short-read studies most often stop.

## MGI: a second short-read chemistry

MGI's DNBSEQ platforms produce short reads through DNA nanoballs and combinatorial probe-anchor synthesis. In a side-by-side whole-genome comparison with Illumina HiSeq 2500, Korostin et al. (2020) reported high concordance for SNP and indel calls, with differences in error profile and coverage uniformity rather than a clear accuracy gap.

![MGI DNBSEQ workflow: library preparation, DNB making, DNB loading and sequencing](./imgs/ngs-mgi-dnanoball.png)

*Figure 3 — MGI DNBSEQ workflow: library preparation, circularisation to ssCirDNA, rolling-circle amplification into DNBs, and loading onto the flow cell for sequencing. Source: [MGI DNBSEQ workflow](https://framerusercontent.com/images/Ic0PepqcD55zsg5bb90CBiCjEuE.png).*

For a study, the practical differences are supply, price, batching and whether the local analysis stack has been validated on that error profile. Reads of the same class pass through the same aligners and variant callers, but parameters and filters should be re-checked on a pilot rather than assumed to transfer.

## Element Biosciences: avidity sequencing

Element's AVITI uses avidity base chemistry rather than the reversible-terminator cycle used by Illumina. A polymerase traps a base-specific, dye-labelled avidite at each polony, and unbound reagent is washed away before imaging. Element describes the chemistry as PCR-free polony formation with lower reagent consumption; the practical consequence for a user is another short-read instrument with a different error profile, not a different class of data.

![Avidity sequencing cycle and avidite binding](./imgs/ngs-element-avidity.jpg)

*Figure 4 — Avidity sequencing: an avidite binds a polony, the cycle is imaged and stripped, and the polymerase steps to the next base. From [Arslan et al. (2024)](https://doi.org/10.1038/s41587-023-01750-7), CC BY 4.0.*

Vendor specifications list read lengths from 2×75 to 2×300 bp, up to about 1 billion reads and 300 Gb for a 2×150 run, with more than 90% of bases above Q30 (Element Biosciences, 2025). The AVITI24 adds a higher-output configuration. An independent comparison with NovaSeq 6000 across WGS, exome and targeted panels found higher base quality on AVITI, comparable SNV concordance, and more platform-specific variation in indel calls (Schmalz et al., 2026).

The caveats are the usual ones for a newer instrument: fewer service providers, fewer validated pipelines, and a chemistry that a laboratory may need to characterise on its own samples. For a lab already running Illumina, AVITI is a second source of short reads; it does not remove the need for a pilot.

## Ion Torrent: semiconductor sequencing for in-house panels

Ion Torrent instruments detect the hydrogen ions released during nucleotide incorporation with an ion-sensitive sensor, rather than imaging fluorescent dyes. The approach removes the optics and shortens the instrument path, but homopolymer runs are harder to resolve, so indel errors are the characteristic failure mode.

The Ion GeneStudio S5 series covers roughly 2–130 million reads per run with read lengths up to about 400 bp, and up to 600 bp with some templating kits. The Genexus integrated sequencer automates library preparation, templating, sequencing and analysis, with a sample-to-result turnaround of about a day; a clinical feasibility study used this workflow for a 50-gene ctDNA panel and reported results within 18 hours for four samples (Low et al., 2022). That is the setting the platform is designed for: a laboratory that wants a closed, on-premise workflow for a defined panel, rather than the lowest cost per gigabase.

The trade is throughput and flexibility. Ion Torrent runs are panel-scale, the error profile is different from Illumina, and the clinical use of any assay still depends on local validation and the regulatory status of that assay in the jurisdiction. The instrument being in-house does not make the test validated.

## Ultima Genomics: wafer-scale short reads

Ultima's UG 100 uses a mostly natural sequencing-by-synthesis chemistry on a patterned wafer and an open fluidics design, with the goal of lowering reagent cost per base rather than changing read length. Reads are short — commonly 225–300 bp, with a distribution around that range — and a wafer can produce billions of reads and multiple terabases in a run.

The 2025 evaluation by Shean et al. used the UG 100 for metagenomic pathogen detection from cerebrospinal fluid, with 300 bp single-end reads, about 190 million reads per sample, and mean base quality around Q32. The study reported 93% positive agreement with orthogonal testing and detection near the limit of the comparator assays, while noting that library preparation and analysis still needed adaptation. Ultima is therefore interesting where sequencing cost per sample is the binding constraint — population WGS, very deep metagenomics, some agriculture applications — rather than where a specific read length or a mature clinical pipeline is required.

The constraints are real: fewer validated pipelines, a read-length distribution that differs from Illumina, and a service and library-prep model that may not fit every laboratory. A pilot with the intended application is the only way to know whether the cost advantage survives the analysis.

## Oxford Nanopore: length as the measurement

Nanopore instruments detect current changes as a nucleic acid strand passes through a pore. Read length is set by the molecule rather than by a cycle count: routine runs produce reads of tens of kilobases, and protocols exist for reads above 100 kb. Current chemistries and basecallers report modal raw accuracy of roughly 99%, with residual errors concentrated in homopolymers and indels (Jain et al., 2016).

Two consequences matter at the design stage. A single read can span a repeat, a breakpoint or a complete transcript, which turns several inference problems into direct observations (Logsdon et al., 2020). The same signal can also carry base-modification information, so methylation can be estimated without bisulfite conversion. The trade is a higher cost per gigabase, more run-to-run variability, and heavier computation for basecalling and assembly.

## PacBio: HiFi long reads

PacBio's current long-read chemistry builds circular consensus sequences from multiple passes around a single molecule, producing HiFi reads that are both long and accurate. On the Revio, typical HiFi reads are 15–20 kb with median accuracy above 99.9% (Q33), and a SMRT cell yields roughly 70–120 Gb depending on the read-length recipe (Wenger et al., 2019; PacBio, 2025).

![PacBio SMRT and Oxford Nanopore signals compared](./imgs/ngs-pacbio-ont-signal.png)

*Figure 5 — PacBio SMRT and nanopore signals side by side: fluorescence pulses from nucleotide incorporation versus current changes as a strand passes through a pore. Diagram: [Nivretta Thatra](https://commons.wikimedia.org/wiki/File:3rd_gen_Epigenetics.png), Wikimedia Commons, CC BY-SA 4.0.*

HiFi is the long-read option to consider when base accuracy matters as much as length: de novo assembly, structural variants, segmental duplications, and methylation from native DNA. The trade is cost per gigabase and a library workflow that is less forgiving of low input than a short-read library. For a project that needs both long-range structure and high per-base accuracy, HiFi often replaces a hybrid short-read assembly rather than supplementing it.

## CycloneSEQ and QNome: newer nanopore platforms

Two additional nanopore families are worth knowing about, mainly because they change the supply and cost picture rather than the underlying measurement.

![Nanopore sequencing principle](./imgs/ngs-nanopore-schematic.png)

*Figure 6 — Nanopore sequencing principle: a strand passes through a pore and changes the ionic current. ONT, CycloneSEQ and QNome all use this measurement. Diagram: [Nova IC](https://commons.wikimedia.org/wiki/File:Nanopore_DNA_sequencing.png), Wikimedia Commons, CC BY 4.0.*

**CycloneSEQ** is MGI's nanopore platform. Published evaluations report read N50 values around 7–12 kb for bacterial genomes, with a subset of reads above 100 kb, and single-read accuracy around 92–96% depending on chemistry; the updated chemistry reached about 96.2% average read accuracy and produced assembled bacterial genomes at 99.98% accuracy in one study (Peng et al., 2025). That is sufficient for bacterial genome closure and plasmid reconstruction, but below HiFi for applications where single-base accuracy is the point.

**QNome** is QitanTech's nanopore platform. The QNome-3841 and its flow cells have been used for bacterial and viral applications, with read lengths from a few hundred bases to megabases and a run output of roughly 500 Mb in 8 hours in an early evaluation (Peng et al., 2022). Vendor specifications for newer chemistry claim single-read accuracy near 99%, but peer-reviewed evaluations of earlier versions reported substantially lower values, and the published base of evidence is smaller than for ONT. Treat the specifications as a starting point and validate on the intended sample type.

Both platforms use nanopore signal, so the analysis stack is conceptually similar to ONT: basecalling, read-level QC, minimap2 or similar alignment, and assembly or variant calling. The practical differences are the basecaller, the error profile, the flow-cell lifetime and the maturity of the tooling. For a laboratory that needs a second nanopore source, they are worth a pilot; for a first long-read platform, ONT or PacBio remains the better-characterised choice.

## Matching platform to study design

| Platform family | Typical read length | Dominant error mode | Fits well | Main constraint |
|---|---|---|---|---|
| Illumina (NovaSeq, NextSeq, MiSeq) | 2×75–300 bp | Substitutions | WGS, exomes, RNA-seq, amplicon panels at depth | Cannot span long repeats or resolve phase directly |
| MGI DNBSEQ | 2×100–200 bp | Substitutions, platform-specific profile | High-volume short-read work, supply diversification | Chemistry and error profile differ from Illumina; re-validate parameters |
| Element AVITI | 2×75–300 bp | Substitutions | High-quality benchtop short reads, second source | Fewer validated pipelines and service providers |
| Ion Torrent (Genexus, S5) | 200–400 bp; up to 600 bp on S5 | Indels in homopolymers | Targeted panels, in-house clinical workflows | Panel-scale throughput; platform-specific error profile |
| Ultima UG 100 | 225–300+ bp | Substitutions | Population WGS, deep metagenomics, cost-sensitive work | Read-length distribution and pipeline maturity |
| Oxford Nanopore | Kilobases to >100 kb | Indels, homopolymer errors | Structural variation, repeats, phasing, methylation, full-length RNA | Higher cost per Gb, heavier compute, more variable output |
| PacBio Revio (HiFi) | 15–20 kb | Rare indels | Assembly, structural variation, methylation, accuracy-critical long reads | Cost per Gb, library input |
| CycloneSEQ | N50 ~7–12 kb, some >100 kb | Indels, homopolymers | Bacterial genomes, plasmids, AMR structures | Newer ecosystem; single-read accuracy below HiFi |
| QNome | Hundreds of bp to Mb | Indels, homopolymers | Plasmids, amplicons, small genomes | Limited published validation; pilot required |

*Table 1 — Properties that usually decide a platform choice, with the constraint each one imposes.*

A population study genotyping millions of SNPs is a short-read problem: depth is cheap and the variants are substitutions. Repeat expansions, balanced rearrangements, allele-specific expression and isoform structure need reads that cross the interval, which is where long reads answer directly what short reads estimate. Many projects end up hybrid, using short reads for depth and long reads for structure — a design decision rather than a fallback.

The newer platforms do not change that logic. They change who can supply the measurement, how much it costs, and how much validation work sits between a run and a result.

## On the platform

Short-read germline analysis runs as `nf-core/sarek` ([nf-co.re/sarek](https://nf-co.re/sarek)), covering alignment, variant calling and filtering for short-read data. Long-read DNA and RNA run as `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), from basecalled reads through quality control, alignment and transcript-level output. On Omicslab both are Analysis jobs, and the reference, platform and parameters are recorded with the results.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Goodwin, S., McPherson, J. D. & McCombie, W. R. (2016). Coming of age: ten years of next-generation sequencing technologies. *Nature Reviews Genetics*, 17, 333–351. [doi:10.1038/nrg.2016.49](https://doi.org/10.1038/nrg.2016.49)
- Hu, T., Chitnis, N., Monos, D. & Dinh, A. (2021). Next-generation sequencing technologies: an overview. *Human Immunology*, 82, 801–811. [doi:10.1016/j.humimm.2021.02.012](https://doi.org/10.1016/j.humimm.2021.02.012)
- Korostin, D. et al. (2020). Comparative analysis of novel MGISEQ-2000 sequencing platform vs Illumina HiSeq 2500 for whole-genome sequencing. *PLOS ONE*, 15, e0230301. [doi:10.1371/journal.pone.0230301](https://doi.org/10.1371/journal.pone.0230301)
- Schmalz, D., Urbán, P., Herczeg, R. et al. (2026). Comparative evaluation of Element BioSciences AVITI and Illumina NovaSeq 6000 sequencing platforms across diverse genomic applications. *BMC Genomics*. [doi:10.1186/s12864-026-13558-1](https://doi.org/10.1186/s12864-026-13558-1)
- Element Biosciences (2025). AVITI system specification sheet. [elementbiosciences.com](https://www.elementbiosciences.com/products/aviti/specs)
- Low, S.-K., Ariyasu, R., Uchibori, K. et al. (2022). Rapid genomic profiling of circulating tumor DNA in non-small cell lung cancer using Oncomine Precision Assay with Genexus integrated sequencer. *Translational Lung Cancer Research*, 11, 711–721. [doi:10.21037/tlcr-21-981](https://doi.org/10.21037/tlcr-21-981)
- Shean, R. C., Tardif, K. D., Rangel, A. et al. (2026). Evaluation of the Ultima Genomics UG 100 sequencer for low-cost, high-sensitivity metagenomic pathogen detection from cerebrospinal fluid. *Microbiology Spectrum*, 14, e01874-25. [doi:10.1128/spectrum.01874-25](https://doi.org/10.1128/spectrum.01874-25)
- Jain, M., Olsen, H. E., Paten, B. & Akeson, M. (2016). The Oxford Nanopore MinION: delivery of nanopore sequencing to the genomics community. *Genome Biology*, 17, 239. [doi:10.1186/s13059-016-1103-0](https://doi.org/10.1186/s13059-016-1103-0)
- Logsdon, G. A., Vollger, M. R. & Eichler, E. E. (2020). Long-read human genome sequencing and its applications. *Nature Reviews Genetics*, 21, 597–614. [doi:10.1038/s41576-020-0236-x](https://doi.org/10.1038/s41576-020-0236-x)
- Wenger, A. M., Peluso, P., Rowell, W. J. et al. (2019). Accurate circular consensus long-read sequencing improves variant detection and assembly of a human genome. *Nature Biotechnology*, 37, 1155–1162. [doi:10.1038/s41587-019-0217-9](https://doi.org/10.1038/s41587-019-0217-9)
- PacBio (2025). Revio system specifications. [pacb.com](https://www.pacb.com/revio/)
- Peng, K., Tong, Z., Li, C. et al. (2025). Rapid reconstruction of multidrug-resistant bacterial genomes using CycloneSEQ nanopore sequencing. *iMetaOmics*, 3, e70060. [doi:10.1002/imo2.70060](https://doi.org/10.1002/imo2.70060)
- Peng, K., Yin, Y., Li, Y. et al. (2022). QitanTech nanopore long-read sequencing enables rapid resolution of complete genomes of multi-drug resistant pathogens. *Frontiers in Microbiology*, 13, 778659. [doi:10.3389/fmicb.2022.778659](https://doi.org/10.3389/fmicb.2022.778659)

- Cover image: [Illumina MiSeq sequencer](https://commons.wikimedia.org/wiki/File:Illumina_MiSeq_sequencer.jpg) — Konrad Förstner, Wikimedia Commons, CC0
