---
slug: phred-quality-scores
title: "Phred quality scores: what Q20 and Q30 actually mean"
description: "A Phred score is a basecaller's estimate of how likely that base is wrong. The scale, the ASCII encoding, and the limits of reading a threshold as a guarantee."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/phred-quality-scores-cover.jpg
---

:::info
A Phred quality score, Q, is a compact way to write an error probability: Q = −10 log10(P). Q20 means an estimated 1% chance that the base is wrong; Q30 means 0.1%. The number comes from the basecaller's model, not from an independent check of every base.
:::

## The scale

The logarithm exists because error probabilities span several orders of magnitude. The same scale appears in the FASTQ quality string, one character per base, encoded as `Q + 33` in modern Illumina data (Phred+33) and as `Q + 64` in some older data.

| Score | Error probability | Estimated accuracy | Typical use |
| --- | --- | --- | --- |
| Q10 | 1 in 10 | 90% | rarely accepted |
| Q20 | 1 in 100 | 99% | common trimming floor |
| Q30 | 1 in 1,000 | 99.9% | common reporting target |
| Q40 | 1 in 10,000 | 99.99% | best-called bases |

The table is a definition, not a promise. A Q30 base is not guaranteed to be correct; it is a base the caller considers 99.9% likely to be correct under its model.

![Phred quality scores in a sequence trace: high-scoring and low-scoring bases, and a base with no score](./imgs/phred-quality-scale.jpg)

*Figure 1 — Phred scores on a real trace: a high-scoring base, a low-scoring base, and a base with no score (N), with the Q20 line marked. The score is the basecaller's estimate, not an independent check. From the Phred authors, Wikimedia Commons, public domain.*

## Per-base, per-read, and the difference that matters

FastQC and similar tools report a mean quality per position and a distribution per read. A read with a good mean can still contain a low-quality stretch, and a read with a low mean can be mostly sound. For trimming decisions, the per-base profile is usually more useful than the single mean, because it shows where quality falls.

Quality is also correlated along a read: an error in one cycle makes the next base harder to call, so low-quality bases tend to cluster rather than appear independently. That correlation is one reason a run of Q20 bases is treated differently from isolated Q20 bases.

## Where the estimate comes from

Phred was introduced for Sanger trace data, where the basecaller combined peak spacing, shape and signal intensity into an error estimate (Ewing et al., 1998; Ewing & Green, 1998). Sequencing-by-synthesis instruments use a comparable idea: fluorescence intensity, colour separation and the fitted signal model produce a probability for each base. The scores are calibrated against reference data, but they remain model estimates.

Two practical consequences follow. First, older instruments may report binned quality values, so small differences between positions are not measured differences. Second, scores from different platforms or basecaller versions are not directly interchangeable; compare within a run before comparing across runs.

## Using a threshold without over-reading it

Trimming at Q20 or Q30 is a reasonable default in many pipelines, but the threshold is a trade-off: aggressive trimming removes real bases and shortens reads, which can reduce mappability. A gradual decline at the 3′ end is expected on many platforms; a sudden drop at a fixed position often points to adapter read-through or the end of the insert rather than to a general chemistry problem.

It also helps to state which number is being reported: mean quality over all bases, mean over retained reads, or the fraction of bases above Q30. These are different summaries and they can move in different directions after trimming.

## Practice

The script converts the Q10–Q40 scale into error probabilities and then decodes one quality string the way a FASTQ reader does:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/phred.py
```

Expected output:

```text
score  P(error)  accuracy
Q10    0.1        90.00%
Q20    0.01       99.00%
Q30    0.001      99.90%
Q40    0.0001     99.99%

quality string: IIII5555####
base Q:         40 40 40 40 20 20 20 20 2 2 2 2
mean Q:         20.7
bases >= Q30:   4/12 (33.3%)
```

What to look for:

- Each ten points of Q divide the error probability by ten: Q20 is 1 error in 100, Q30 is 1 in 1,000.
- Characters are ASCII minus 33: `I` (73) is Q40, `5` (53) is Q20, `#` (35) is Q2 — the scale starts at Q2, not Q0.
- Mean Q (20.7) and the share of bases at Q30 (33.3%) summarise the same twelve bases differently; state which one is being reported.
- A Q30 base is 99.9% likely to be correct under the basecaller's model, not guaranteed to be correct.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Ewing, B., Hillier, L., Wendl, M. C. & Green, P. (1998). Base-calling of automated sequencer traces using phred. I. Accuracy assessment. *Genome Research*, 8, 175–185. [doi:10.1101/gr.8.3.175](https://doi.org/10.1101/gr.8.3.175)
- Ewing, B. & Green, P. (1998). Base-calling of automated sequencer traces using phred. II. Error probabilities. *Genome Research*, 8, 186–194. [doi:10.1101/gr.8.3.186](https://doi.org/10.1101/gr.8.3.186)
- Illumina (2011). Quality scores for next-generation sequencing. Technical note. [www.illumina.com](https://www.illumina.com/documents/products/technotes/technote_Q-Scores.pdf)
- Ledergerber, C. & Dessimoz, C. (2011). Base-calling for next-generation sequencing platforms. *Briefings in Bioinformatics*, 12, 489–497. [doi:10.1093/bib/bbq077](https://doi.org/10.1093/bib/bbq077)

- Cover image: [Phred Figure 1](https://commons.wikimedia.org/wiki/File:Phred_Figure_1.jpg) — Phred authors, Wikimedia Commons, public domain
