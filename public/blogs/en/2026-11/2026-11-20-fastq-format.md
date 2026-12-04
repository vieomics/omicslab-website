---
slug: fastq-format
title: "The FASTQ format: four lines per read, and what each line holds"
description: "A FASTQ record is four lines: a header, the sequence, a separator and the quality string. How to read it, how quality is encoded, and why line-based tools assume a structure that can break."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/fastq-format-cover.jpg
---

:::info
FASTQ is the usual output format for short-read sequencing. Each read is four lines: a header beginning with `@`, the sequence, a separator beginning with `+`, and one quality character per base. The fourth line is what makes FASTQ different from FASTA: it stores a confidence value for every base.
:::

## A record

```text
@A00123:45:H7G2LDSX2:1:1101:1000:2000 1:N:0:ACGTACGT
GATCACAGTCTACACTGCTCACTCCAACCCCGGCCCCTGAGTCCGAGGAGAGGGTGCTTC
+
IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII
```

The four lines are:

1. **Header** — starts with `@` and identifies the read. Illumina headers often carry instrument, run, flow cell, lane, tile and coordinates, followed by read number (`1` or `2`) and whether the read passed filtering.
2. **Sequence** — the called bases, written 5′ to 3′.
3. **Separator** — starts with `+` and may repeat the header, though most pipelines leave it bare.
4. **Quality** — one character per base, in the same order as the sequence.

The sequence and quality lines must be the same length. That is the check most parsers perform first, because a truncated record shifts every following record by one line.

## What the quality characters encode

Each quality character is an ASCII character shifted by an offset. Modern Illumina data uses Phred+33: the character `I` is ASCII 73, so the score is 73 − 33 = 40, or Q40. Older data may use Phred+64, and Solexa scores used a different scale. Mixing files with different offsets produces quality values that look plausible but are wrong.

The Phred score itself is defined in a separate article; the important point here is that the quality line is not text to be read, it is a numeric array encoded as characters.

![Mean Phred quality at each base position for the two mates and their composite fragment](./imgs/fastq-per-read-quality-profile.jpg)

*Figure 1 — The quality line decoded and plotted: mean Phred score at each base position, with the 25th and 75th percentiles as error bars, for the two mates of a pair (left and right panels) and for the composite fragment they overlap into. In these data, from a 143 bp Illumina run, quality holds near the top of the range early in the read, falls toward the ends and is lower on the second mate. From Fig. 3 of Rodrigue et al. (2010), [PLOS ONE 5(8):e11840](https://doi.org/10.1371/journal.pone.0011840), CC BY 3.0; image file from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unlocking-Short-Read-Sequencing-for-Metagenomics-pone.0011840.g003.jpg).*

## Variants that break the four-line assumption

The four-line layout is a convention, not a guarantee. A few things can differ:

- **Wrapped sequence lines.** Some writers wrap long sequences across several lines; a parser that assumes exactly four lines will lose sync.
- **Multi-line headers or comments.** Rare, but present in some tools.
- **Interleaved paired-end files.** Read 1 and read 2 alternate, still four lines each, but the pairing is positional.
- **Compressed files.** `.fastq.gz` is common; decompress on the fly rather than writing an uncompressed copy.

This is why shell one-liners such as `awk 'NR%4==2'` work on clean FASTQ and fail silently on wrapped records. Command-line tools that understand the format, such as SeqKit, are safer when the input is not under your control (Shen et al., 2016).

## Why the format matters downstream

The header carries the read identity and, for paired-end data, the mate number. Trimming tools use it to keep pairs together; aligners use it to assign reads to samples; duplicate marking uses the coordinates embedded in it. A header that is edited or truncated can break pairing without changing the sequence at all.

![Mean Phred quality and error probability along composite fragments formed by overlapping read pairs](./imgs/fastq-paired-end-composite-quality.jpg)

*Figure 2 — Why the mate number in the header matters for the quality line: when read 1 and read 2 overlap, mean Phred quality and the matching error probability can be plotted along the composite fragment at three lengths (143, 180 and 250 bp). The middle of a composite draws on both mates, its flanks on one, which is why quality profiles are usually read per mate rather than per fragment. From Fig. 5 of Rodrigue et al. (2010), [PLOS ONE 5(8):e11840](https://doi.org/10.1371/journal.pone.0011840), CC BY 3.0; image file from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unlocking-Short-Read-Sequencing-for-Metagenomics-pone.0011840.g005.jpg).*

For small examples, writing FASTQ by hand is fine. For real data, validate the record structure once at the start of the pipeline and fail early if it does not hold.

## Practice

The example parses three embedded 16 bp records and prints each one back the way a parser sees it, so the four-line structure is visible line by line.

![Workflow: generated FASTQ, metric script, table](./imgs/fundamental-workflow.svg)

*Figure — The example in three steps: a three-record FASTQ is embedded in the script, parsed four lines at a time, and printed as headers, sequences and quality strings.*

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/inspect_fastq.py
```

Expected output:

```text
--- record 1
header   A00123:45:H7G2LDSX2:1:1101:1000:2000 1:N:0:ACGTACGT
sequence GCTAAAGACAATTACA
quality  IIIIIIIIIIIIIIII
length   16 bp
--- record 2
header   A00123:45:H7G2LDSX2:1:1101:1001:2001 1:N:0:ACGTACGT
sequence GATCACAGTCTACACT
quality  55555IIIIIIIIIII
length   16 bp
--- record 3
header   A00123:45:H7G2LDSX2:1:1101:1002:2002 1:N:0:ACGTACGT
sequence AGATCGGAAGAGCACA
quality  IIIIIIII########
length   16 bp

3 records; sequence and quality lengths match in all of them
```

What to look for:

- The header is the only line starting with `@`; the separator stays a bare `+`.
- Sequence and quality lines are both 16 characters — the length check most parsers run first.
- In record 3 the quality falls to `#` (Q2) over the last six bases: one ASCII value per base, in sequence order.
- A record with unequal lengths stops the parser instead of shifting every following record.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Cock, P. J. A., Antao, T., Chang, J. T. et al. (2009). Biopython: freely available Python tools for computational molecular biology and bioinformatics. *Bioinformatics*, 25, 1422–1423. [doi:10.1093/bioinformatics/btp163](https://doi.org/10.1093/bioinformatics/btp163)
- Shen, W., Le, S., Li, Y. & Hu, F. (2016). SeqKit: a cross-platform and ultrafast toolkit for FASTA/Q file manipulation. *PLOS ONE*, 11, e0163962. [doi:10.1371/journal.pone.0163962](https://doi.org/10.1371/journal.pone.0163962)
- Andrews, S. FastQC: a quality control tool for high throughput sequence data. [bioinformatics.babraham.ac.uk/projects/fastqc](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/)

- Cover image: [Sanger sequencing read display](https://commons.wikimedia.org/wiki/File:Sanger_sequencing_read_display.png) — Loris, Wikimedia Commons, public domain
