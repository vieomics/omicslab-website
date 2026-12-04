---
slug: mapping-quality-mapq
title: "Mapping quality (MAPQ): what the number next to an alignment means"
description: "MAPQ is the aligner's confidence that a read is placed correctly. Why 0 means ambiguous rather than bad, why 60 is not a universal maximum, and where the score should and should not be trusted."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/mapping-quality-mapq-cover.jpg
---

:::info
Mapping quality (MAPQ) is a Phred-scaled estimate that a read's reported alignment position is wrong. MAPQ 0 means the read maps equally well to several places, so its position is ambiguous; a high value means the aligner found one placement much better than the alternatives. It describes placement, not base accuracy.
:::

## The scale

MAPQ is written in the SAM/BAM record and, like base quality, uses a Phred scale: MAPQ 20 corresponds to an estimated 1% chance that the alignment is misplaced, and MAPQ 30 to 0.1%. The maximum is aligner-specific. BWA-MEM caps at 60; other aligners may use different ranges, so a MAPQ of 60 from one tool does not mean the same thing as 60 from another (Li, 2013).

The score is not a probability derived from a physical model in the way base quality is. Aligners compute it from the alignment score of the best hit compared with the next-best hit, with heuristics for repeats and paired-end consistency. That makes MAPQ useful but not directly comparable across tools.

## What produces a low MAPQ

A low MAPQ usually means the read could have come from more than one place:

- **Repeats and paralogues.** A read inside a duplicated region matches several loci equally well.
- **Multi-mapping.** The aligner reports one position but marks the uncertainty with MAPQ 0.
- **Poor alignment.** Many mismatches, indels or a short match reduce the score.
- **Ambiguous pairing.** A pair whose two reads imply inconsistent positions may be downgraded.

MAPQ 0 does not mean the read is bad. It means the alignment cannot be placed uniquely, which is exactly what happens in repetitive sequence.

## Where MAPQ is used

Variant callers commonly ignore alignments below a threshold, often MAPQ 20, because a mis-placed read can create a false variant or hide a real one. Coverage tools apply a threshold for the same reason: depth in a repeat is not equivalent to depth in unique sequence. Structural-variant callers use mapping quality together with pair orientation and insert size.

The choice of threshold belongs in the methods. A pipeline that filters at MAPQ 20 and one that filters at 0 can report different coverage and different variant counts from the same BAM.

## Where it can mislead

A high MAPQ is not proof of correctness. A read from a paralogue can align uniquely to the wrong copy if that copy is closer in the reference, and the aligner will report a confident score. Reads in regions with a missing or collapsed repeat in the reference can behave the same way.

MAPQ is also not base quality and not a read-level quality score. A read can have excellent base qualities and MAPQ 0, or poor base qualities and a unique placement. The two numbers answer different questions and should be filtered separately.

## A practical reading

- Use MAPQ to exclude ambiguous placements, not to rank reads by overall quality.
- State the threshold; it changes coverage and variant results.
- Inspect low-MAPQ regions before interpreting depth or calls there.
- Do not compare MAPQ values across aligners without checking how each defines them.

## Practice

Nine embedded alignments carry MAPQ values from 0 to 60, and the script counts them in bins and applies a threshold:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/mapq_summary.py
```

Expected output:

```text
alignments: 9

MAPQ bin  count  percent
0         2      22.2%
1-9       1      11.1%
10-29     2      22.2%
30-59     1      11.1%
60        3      33.3%

alignments with MAPQ >= 20: 5/9 (55.6%)
```

What to look for:

- Two alignments sit at MAPQ 0: ambiguous placements rather than bad reads — exactly what a repeat produces.
- Filtering at MAPQ 20 keeps 5 of 9; the same alignments at threshold 0 keep all 9, so coverage and variant counts move with the threshold.
- MAPQ 60 is the BWA-MEM cap, not a universal maximum; 60 from another aligner is a different scale.
- MAPQ describes placement confidence, not base quality — the two are filtered separately.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Li, H., Handsaker, B., Wysoker, A. et al. (2009). The Sequence Alignment/Map format and SAMtools. *Bioinformatics*, 25, 2078–2079. [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- Li, H. (2013). Aligning sequence reads, clone sequences and assembly contigs with BWA-MEM. *arXiv*, 1303.3997. [arxiv.org/abs/1303.3997](https://arxiv.org/abs/1303.3997)
- Danecek, P., Bonfield, J. K., Liddle, J. et al. (2021). Twelve years of SAMtools and BCFtools. *GigaScience*, 10, giab008. [doi:10.1093/gigascience/giab008](https://doi.org/10.1093/gigascience/giab008)

- Cover image: [Human karyotype diagram showing autosomes and sex chromosomes](https://commons.wikimedia.org/wiki/File:Human_karyotype_diagram_showing_autosomes_and_sex_chromosomes_-_NHGRI.jpg) — National Human Genome Research Institute (NHGRI), Wikimedia Commons, public domain
