---
slug: rna-seq-quantification
title: "From reads to counts: alignment and selective alignment"
description: "RNA-seq quantification counts reads per gene or transcript. How splice-aware alignment and selective alignment differ, what the counts represent, and which checks to run before differential expression."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/rna-seq-quantification-cover.jpg
---

:::info
Quantification turns reads into a number per gene or per transcript, and every step after it inherits those numbers. Two families of methods do the work: splice-aware aligners that place each read on the genome and count overlaps with an annotation, and selective aligners that score reads directly against transcript sequences. The counts differ in small ways that rarely change a strong result and can change a borderline one, so method, version and parameters belong in the record.
:::

## Counting by alignment

An aligner such as STAR or HISAT2 places each read on the reference, splitting it across exon junctions where needed. A separate counter, such as featureCounts or HTSeq, then assigns reads to genes using a fixed rule: reads overlapping several genes may be discarded or assigned, and paired reads may be counted once or twice (Anders et al., 2015). These rules are not neutral: a table built with different settings is a different table.

![RNA-seq from gene to counts: transcription and splicing in vivo, fragmentation, reverse transcription and sequencing in vitro, then alignment of the reads to the genome sequence and reconstruction of splice variants A and B in silico](./imgs/rna-seq-read-alignment.png)

*Figure 1 — The route an alignment-based count travels: a gene is transcribed and spliced, the mRNA is fragmented, converted to cDNA and sequenced, and the reads are aligned back to the genome sequence, where they rebuild the splice variants that the counting rule then assigns to genes. Cropped from Fig 4 of Lowe, Shirley, Bleackley, Dolan and Shafee, "Transcriptomics technologies", *PLOS Computational Biology* 13(5):e1005457 (2017), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Transcriptomics_technologies_-_journal_pcbi.1005457.pdf), CC BY 4.0; rendered at 300 dpi from the PDF and cropped to the figure, no other change.*

## Counting without a full alignment

Selective alignment scores reads against the transcriptome directly and uses an expectation-maximisation step to distribute fragments shared between isoforms. Salmon and kallisto made this fast enough to be routine, and bias correction for GC and sequence content improved agreement with alignment-based counts (Bray et al., 2016; Patro et al., 2017). The price is dependence on the annotation: a transcript absent from the index cannot be quantified, and a decoy-aware index is needed so that unassigned genomic fragments do not inflate estimates.

## Gene level or transcript level

Gene-level counts are the safer default for comparisons between conditions, because isoform estimates carry uncertainty that most count models do not represent. Transcript-level output remains useful for inspecting isoform switching, provided the uncertainty is carried along. RSEM and similar tools report that uncertainty explicitly (Li & Dewey, 2011), and ignoring it makes small isoform differences look more solid than they are.

## Checks before differential expression

Four checks catch most upstream problems. Confirm the strandedness setting against the library protocol, since a reversed setting halves the assignment rate. Look at the fraction of reads assigned to features; a large drop usually means rRNA contamination, adapter residue or the wrong annotation build. Compare count distributions across samples to see whether one sits apart. Finally, check that library sizes and count distributions match what the design expects.

| Method | Strength | Characteristic failure |
|---|---|---|
| Splice-aware alignment | Explicit placement, inspection of ambiguous reads | Slower; counting rules decide the result |
| Selective alignment | Fast; bias correction built in | Depends on a complete, decoy-aware index |

*Table 1 — What each approach is good at, and where it typically fails.*

## On the platform

`nf-core/rnaseq` runs the whole path from raw reads to a count matrix, with STAR and Salmon as the default routes, strandedness detection, and a MultiQC report that carries the assignment rates ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)). The counts it returns are gene-level and can be passed directly to a differential expression step.

:::info
**Have your own data?** Omicslab runs RNA-seq analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

1. Anders, S., Pyl, P. T. & Huber, W. (2015). HTSeq — a Python framework to work with high-throughput sequencing data. *Bioinformatics*, 31, 166–169. https://doi.org/10.1093/bioinformatics/btu638
2. Bray, N. L., Pimentel, H., Melsted, P. & Pachter, L. (2016). Near-optimal probabilistic RNA-seq quantification. *Nature Biotechnology*, 34, 525–527. https://doi.org/10.1038/nbt.3519
3. Patro, R., Duggal, G., Love, M. I., Irizarry, R. A. & Kingsford, C. (2017). Salmon provides fast and bias-aware quantification of transcript expression. *Nature Methods*, 14, 417–419. https://doi.org/10.1038/nmeth.4197
4. Li, B. & Dewey, C. N. (2011). RSEM: accurate transcript quantification from RNA-seq data with or without a reference genome. *BMC Bioinformatics*, 12, 323. https://doi.org/10.1186/1471-2105-12-323

- Cover image: [DNA sequencing](https://commons.wikimedia.org/wiki/File:DNA_sequencing.jpg) — Linda Bartlett, National Cancer Institute, Wikimedia Commons, Public domain
