---
slug: bwa-mem3-short-read-aligner
title: "bwa-mem3: 3.7–5.7× faster than bwa-mem2, record-identical, with --meth built in"
description: "bwa-mem3 is a fork of bwa-mem2 maintained by Fulcrum Genomics. On the same 16-vCPU host, v0.18.0 aligns 5 million WGS read pairs in 15.4 s (8.95 s with --fast) against 88.3 s for bwa-mem2. This article reviews the record-level compatibility, what --fast trades away, and how --meth replaces bwameth — plus one preprint that used bwa-mem3 on real WES data."
tags: [sequencing, genomics, HPC, article]
authors: [vieomics]
image: ./imgs/bwa-mem3-flowcell-cover.png
citations:
  - https://github.com/fg-labs/bwa-mem3
  - https://bwa-mem3.readthedocs.io/en/latest/whats-different/modes.html
  - https://bwa-mem3.readthedocs.io/en/latest/whats-different/equivalence.html
  - https://bwa-mem3.readthedocs.io/en/latest/methylation/overview.html
  - https://bwa-mem3.readthedocs.io/en/latest/getting-started/quick-meth.html
  - https://github.com/fg-labs/bwa-mem3-bench
  - https://doi.org/10.1109/IPDPS.2019.00041
  - https://doi.org/10.64898/2026.09.17.752421
  - https://doi.org/10.1093/bioinformatics/btag856
  - https://doi.org/10.5281/zenodo.23735739
  - https://github.com/nf-core/methylseq
  - https://docs.nvidia.com/clara/parabricks/latest/index.html
  - https://arxiv.org/abs/1303.3997
---

:::info
bwa-mem3 is a fork of bwa-mem2, not a new algorithm. It keeps the command line and, in the default mode, produces alignment output equivalent to bwa-mem2 on the datasets that have been checked, while running 3.7–5.7× faster depending on the instance — and up to 9.9× with `--fast` on the benchmark host. For the alignment step alone, that timing is in the same band as Parabricks on a GPU.

It also adds `--meth` for methylation analysis (bisulfite, EM-seq, TAPS) inside the same binary. Real-world evidence, however, is still thin: only one preprint has used bwa-mem3 for WES, and no peer-reviewed study has been identified yet.

That raises the question: with a compact CPU/binary option that approaches GPU-class speed, is Parabricks still necessary?
:::

## 1. Faster, but still the same alignment records

bwa-mem3 is maintained by Fulcrum Genomics as a fork of bwa-mem2; bwa-mem2 itself is the accelerated port of BWA-MEM. The tool keeps bwa-mem2's algorithm and command line, and adds correctness fixes and infrastructure tuning. The question is therefore not "is it BWA-MEM?", but "how close is it, and how much faster".

### 1.1 Three modes, three levels of compatibility

bwa-mem3 can be run three ways, and they differ in whether the alignment records match an upstream.

| Mode | Alignment records | Tags and header | Use when |
|---|---|---|---|
| `plain` (default) | Match bwa-mem2 v2.2.1 on the cells that have been checked | Adds `MQ:i`, `HN:i`; header differs | Migration, validation |
| `--compat=bwa-mem2` or `--compat=bwa-mem` | Byte-identical to **one** specific upstream | `@PG` still names bwa-mem3 | Diff-clean validation against a golden set |
| `--fast` | Not record-compatible | bwa-mem3 tags and header | New pipelines that only use confident reads |

In the default mode, the project reports that the complete alignment-record stream (after stripping `MQ:i` and `HN:i`) is byte-identical to bwa-mem2 v2.2.1 on `wgs-5M`, `wes-5M` and `hic-1M`: 22.5 million records, including 436,000 supplementary records, measured on x86 AVX2, with a cross-check showing the ARM NEON build is byte-identical to the x86 build. The header is not part of that claim, and the scope stops at the cells that were measured, not the whole genome across every sample.

`--compat` goes further: it reproduces byte-identical records to **one** upstream — bwa-mem2 v2.2.1 or bwa 0.7.19 — except for the `@PG` line. The two targets are not interchangeable, because bwa and bwa-mem2 themselves differ on two known records. A clean diff requires the right target, and matching `-t` or a pinned `-K`, since batch boundaries feed `mem_pestat` and therefore pairing.

`--fast` does the opposite: it deliberately changes alignments to gain speed. On WGS, about 3% of positions are re-placed; on a high-depth amplicon panel the figure rises to about 6%. About 85% of the moved reads had MAPQ 0, and the MAPQ-60 core barely moves: 0.011% on WGS, at most 0.45% on the panel. That is why accuracy against simulated truth is nearly unchanged even though the records are not.

> **Wording matters:** "identical" only means something when the mode and the upstream are named. The default matches bwa-mem2; matching bwa-mem requires `--compat=bwa-mem`; `--fast` matches neither.

A validation recipe:

```bash
bwa-mem2 mem -t 16 -K 160000000 ref.fa R1.fq.gz R2.fq.gz > mem2.sam
bwa-mem3 mem --compat=bwa-mem2 -t 16 -K 160000000 ref.fa R1.fq.gz R2.fq.gz > mem3.sam
diff <(grep -v '^@PG' mem2.sam) <(grep -v '^@PG' mem3.sam)
```

### 1.2 How much faster

The project's benchmark suite aligns 4.99 million WGS read pairs to hg38 with 16 threads, on one fixed host per architecture, with interleaved runs and the median of five. On the m8a instance (AMD EPYC Turin, AVX-512):

| Aligner | Wall time (s) | Versus bwa-mem3 |
|---|---:|---:|
| bwa 0.7.19 | 198.33 | 12.85× |
| bwa-mem2 v2.2.1 | 88.30 | 5.72× |
| **bwa-mem3 v0.18.0** | **15.44** | 1.00× |
| **bwa-mem3 `--fast`** | **8.95** | 1.73× over stock |

![Alignment speed on 5 million WGS read pairs](./imgs/bwa-mem3-speed.png)

*Figure 1 — 4.99 million WGS read pairs, 16 threads, hg38. Shorter bars are faster.*

The 5.7× figure is the best case in that table. On other instances the ratio is lower: 3.67× on c6a (AVX2), 4.96× on c7a (AVX-512), 4.55× on m7i; c8g (Graviton4, NEON) takes 34.36 s. The defensible reading is therefore **3.7–5.7×**, not a single fixed number.

Extrapolating to a 30× genome: 8.95 s for 1.5 Gbp corresponds to about **9 minutes** for 90 Gbp, if time scales linearly and only the alignment step is counted. The default mode corresponds to about **15.4 minutes**. These are arithmetic, not measurements; I/O, index loading and the actual thread count can change the result.

Memory and disk also matter. The hg38 index is about 11 GB; since v0.13.0 the benchmark table uses a denser index (stride 2 instead of 8) that costs about 12 GB more without changing the records. WGS with 5 million read pairs uses 18.8–19.0 GB RSS, below bwa-mem2's 21.2 GB.

:::note
**Two methodological caveats.** Since v0.16.0, bwa-mem3 writes BAM natively (`--bam=0`) while bwa, bwa-mem2 and minibwa write SAM and pipe it through `samtools view -u`; the wall-clock ratio therefore includes format and I/O overhead, not only the algorithm. And the numbers depend on the version: the 2026 minibwa paper measured bwa-mem3 v0.2.1, which is about 3.5× slower than v0.18.0 on the same host, so rankings in older benchmarks no longer hold.
:::

### 1.3 `--fast`: what it trades

`--fast` enables a bundle of optimizations: shallower mate rescue (`-m 10`), no third-round seeding (`-y 0`), no extension of short seeds (`--min-ext-len 30`), `--smem-dedup`, a lower `--max-extend-chains 20`, `--adaptive-band` and `--extend-mate-concordant`. Each one targets the least valuable work in repetitive or low-confidence regions.

Against simulated truth, accuracy is nearly unchanged:

| Metric (simulated WGS) | Default | `--fast` |
|---|---:|---:|
| Correct placement | 95.17% | 95.15% |
| MAPQ ≥ 20 | 92.19% | 92.29% |
| Mismapped at MAPQ ≥ 20 | 0.019% | 0.026% |

On simulated methylation data, the correct-placement rate is 94.74% versus 94.72%. The difference is in the decimal places, but it is not zero.

What `--fast` actually trades is the **record**, not average accuracy. It re-places reads that are near-ties between repetitive loci, where which copy wins is close to a coin flip. That makes it suitable for pipelines that only read high-MAPQ alignments — germline SNV/indel calling, for example — and unsuitable for analyses that aggregate over repeats.

### 1.4 What "near Parabricks" means

Counting only the alignment step, a 16-vCPU host running `--fast` lands in the same time band as a GPU pipeline:

| | bwa-mem3 `--fast` | Parabricks FQ2BAM, 30× |
|---|---|---|
| Time | ~9 min (extrapolated) | 5.65–6.97 min on 2–4× RTX PRO 6000 |
| Scope | `mem` only, unsorted BAM | Align + sort + mark-duplicate + BQSR |
| Hardware | 16 vCPU | 2–4 data-centre GPUs |

That is the **same order of magnitude**, not "faster than a GPU". FQ2BAM bundles several steps that bwa-mem3 does not; adding `samtools sort` and mark-duplicate on the CPU side widens the gap. The practical value of bwa-mem3 is not beating a GPU, but bringing alignment down to minutes on existing CPU hardware, without a GPU and without changing the pipeline.

A short answer to the question at the top: if only alignment is needed and CPUs are already available, bwa-mem3 makes Parabricks harder to justify; if a complete FASTQ→BAM on GPUs is needed, Parabricks still does work that bwa-mem3 does not.

### 1.5 When not to use `--fast`

- **CNV, SV, mobile elements, repeat methylation:** the result depends on which repeat copy is reported, and `--fast` can change that choice.
- **MAPQ calibration in repetitive regions:** `--fast` changes MAPQ and `XS`, so any MAPQ threshold needs re-checking.
- **Pipelines pinned to a golden record:** use `plain` or `--compat`, not `--fast`.
- **Clean data does not remove repeats:** higher base quality makes the confident core larger, but it does not shorten the repeats.

A practical migration: run `plain`, compare against bwa-mem2 with `--compat`, then enable `--fast` and check it against a representative truth set.

## 2. Methylation in the same binary

### 2.1 What `--meth` replaces

The classic bwameth.py pipeline has several steps: build a C→T-converted reference, convert the reads, invoke bwa or bwa-mem2, then post-process to restore the original bases and write tags. bwa-mem3 folds that into two commands:

```bash
bwa-mem3 index --meth ref.fa
bwa-mem3 mem --meth -t 16 ref.fa R1.fq.gz R2.fq.gz | samtools sort -o out.bam -
```

The output keeps headers from the original reference and carries the Bismark `XR`/`XG`/`XM` tags, so methylation callers can read it directly. In `genomic` or `neutral` scoring, the same BAM is also usable for variant calling, because conversions are not counted as mismatches.

### 2.2 How it works: seed in three letters, score in four

`index --meth` builds **two** indexes: the normal four-letter index on the original reference, used for extension and scoring; and a seed index on the converted reference, with doubled `f`/`r` contigs, used **only for seeding**. During alignment, reads are projected into three-letter space (R1 C→T, R2 G→A) to find seeds, then extended and scored against the four-letter reference. This differs from bwameth.py, which scores entirely in three-letter space.

Not writing a `.0123` file saves about 19 GB of disk on hg38. `--meth-only` keeps only the minimal seed index when only methylation is needed.

![The --meth flow: two indexes, three-letter seeding, four-letter scoring](./imgs/bwa-mem3-meth-flow.png)

*Figure 2 — `--meth` separates seeding from scoring: seeds are found in three-letter space, scores are computed against the original four-letter reference.*

### 2.3 Three chemistries, one flag set

| Chemistry | Flag | Default scoring | Note |
|---|---|---|---|
| Bisulfite/EM-seq | `--meth` | `genomic` | Variant-aware; conversions are not penalised |
| TAPS | `--meth=taps` | `neutral` | Conversions are tolerated, not rewarded |
| Illumina 5-base | `--meth=5base` | `neutral` | Record-identical to TAPS |

All three support **directional libraries only**: R1 C→T, R2 G→A. PBAT and non-directional libraries are not supported; a kit name or a single-cell label is not enough to establish orientation. Inline UMIs must be trimmed first, otherwise UMI bases can be soft-clipped or receive incorrect methylation calls.

### 2.4 Accuracy and speed

For placement, `--meth-scoring collapsed` is designed to track bwameth.py without being a byte-for-byte copy: about 1% of records differ in `POS`/`CIGAR`/`MAPQ`, and true `POS` changes affect a smaller subset, a few tenths of a percent. The default `genomic` mode does not track bwameth; it keeps C/T and G/A changes outside the conversion direction as mismatches, which gives better-calibrated MAPQ: on simulated EM-seq, 1.3 pp more reads at MAPQ ≥ 20 in the right place and about 20× fewer wrong placements at MAPQ 60.

Speed on the Twist EM-seq set of 5.18 million read pairs, 16 threads, m7i instance:

| Tool | Wall time (s) | Versus bwameth |
|---|---:|---:|
| bwameth | 227.72 | 1.00× |
| **bwa-mem3** | **37.39** | 6.09× |
| **bwa-mem3 `--fast`** | **22.51** | 10.12× |

Peak memory is 34.7 GB against bwameth's 43.8 GB. On simulated data, bwa-mem3 places 94.74% correctly against bwameth's 94.66%; the mismapped rate at MAPQ ≥ 20 is 0.009% against 0.023%.

One thing to know when reading the BAM: under `--meth`, `NM` does not count conversions as mismatches. A tool that recomputes `NM` from the reference will report a different value; that is the intended behaviour of the scoring model, not a bug. `--md full` still lists every reference base the read differs from, conversions included.

![Methylation alignment speed](./imgs/bwa-mem3-meth-speed.png)

*Figure 3 — Twist EM-seq, 5.18 million read pairs, 16 threads, m7i. Shorter bars are faster.*

### 2.5 Downstream tools and limits

The `--meth` output has been used with MethylDackel, `bismark_methylation_extractor`, methylKit, methtuple, DMRfinder and epialleleR. nf-core/methylseq supports `--aligner bwamem3`: bisulfite/EM-seq proceeds to MethylDackel, TAPS to rastair, and 5-base follows the Bismark route.

Practical limits:

- **RAM:** the methylation index is larger than the ordinary index; the benchmark uses a 64 GB host for hg38. A 32 GB instance may not be enough.
- **Orientation:** directional only. PBAT and non-directional libraries need a different aligner.
- **bwameth compatibility:** if a pipeline is pinned to a specific bwameth release, re-validate; `collapsed` is not a byte-for-byte copy.
- **`--chimera-qc`:** a post-alignment heuristic only; it does not detect orientation and does not add PBAT support.

## 3. Real data: who has used bwa-mem3?

### 3.1 One independent preprint

Rückert and colleagues (bioRxiv 2026, `10.64898/2026.09.17.752421`) used bwa-mem3 v0.6.0 with `-Y` to align WES from 81 HCMV-seropositive donors. The study compared NKG2C+ memory NK cells (N=81) with conventional NK cells (N=15), using monocytes as a control to remove germline variants. Reads were aligned to GRCh38 no-alt in the `imprint` Nextflow pipeline, then called with Mutect2, Strelka2 and DeepSomatic.

This appears to be the first recorded example of a biological analysis — rather than a benchmark — that used bwa-mem3. Two caveats: it is a preprint, not peer-reviewed; and v0.6.0 is considerably older than v0.18.0. The paper does not present an aligner comparison; bwa-mem3 is a tool there, not the subject.

### 3.2 A report from the developers

At a 2026 conference, the Fulcrum group reported a real dataset comprising Twist EM-seq (15.6 million pairs) and Broad TAPS WGS for HG001/HG002 (50 million pairs each), using bwa-mem3 v0.15.0 and fgumi 0.8.0. The reported results: 4.2× faster than bwameth and 6.4× faster than bwa; 34× fewer confident mismaps on TAPS (wrong placements reported with high confidence); and 97.6% of clear-cut CpGs matching WGBS.

This is real data, but run and reported by the developers, not an independent study. It is best read as technical evidence, not clinical evidence.

### 3.3 A benchmark, not a user

Li and Homer's minibwa paper (Bioinformatics 2026, `10.1093/bioinformatics/btag856`) used bwa-mem3 v0.2.1 as one comparator on real WGS, Hi-C, SBX and BS-seq data. That is a controlled benchmark, not evidence of production use. It measured v0.2.1; v0.18.0 is about 3.5× faster on the same host, so the aligner ranking in that paper should not be read as the current state.

### 3.4 Pipelines that have integrated it

nf-core/methylseq supports `--aligner bwamem3`. TheBoutrosLab/pipeline-align-DNA supports BWA-MEM3 and has been validated with the SMC-HET dataset. rust-hic, genome-flow, viRusneRd5/CMVResistanceFinder and osmotool also use or support bwa-mem3. These are adoption signals, not independent validation, and the version pinned in each pipeline differs.

### 3.5 What this section means

As of December 2026, no peer-reviewed paper has been identified that uses bwa-mem3 as the primary aligner for a primary analysis. The available evidence is one independent preprint, one developer abstract and several pipelines. For production use, validate on representative in-house data.

On citation: bwa-mem3 has no paper of its own. The project's citation page asks users to cite the bwa-mem2 paper (Vasimuddin et al., IPDPS 2019), and the original BWA-MEM paper (Li, 2013) for the algorithm.

## Conclusion

bwa-mem3 is not a new algorithm. It is an optimized fork of bwa-mem2 with three real gains: it keeps the alignment records in the default mode, it is 3.7–5.7× faster depending on the instance (9.9× with `--fast` on the benchmark host), and it folds methylation into the same binary.

Three caveats are equally real: no peer-reviewed paper yet uses it as the primary aligner; `--fast` trades records and needs validation when the analysis depends on repeats; and `--meth` needs a large host and supports directional libraries only.

A sensible path is to run `plain`, compare against bwa-mem2 with `--compat`, then enable `--fast`. For methylation, use `genomic` by default; choose `collapsed` only when bwameth placement is the reference.

## References

- Fulcrum Genomics (2026). *bwa-mem3* (v0.18.0): accelerated short-read alignment derived from bwa-mem2. GitHub. [github.com/fg-labs/bwa-mem3](https://github.com/fg-labs/bwa-mem3)
- bwa-mem3 documentation (2026). Alignment modes, equivalence with bwa-mem2, methylation overview, and the methylation quick start. [bwa-mem3.readthedocs.io](https://bwa-mem3.readthedocs.io/)
- Fulcrum Genomics (2026). *bwa-mem3-bench*: benchmark suite for bwa-mem3 v0.18.0. GitHub. [github.com/fg-labs/bwa-mem3-bench](https://github.com/fg-labs/bwa-mem3-bench)
- Vasimuddin, M., Misra, S., Li, H. & Aluru, S. (2019). Efficient architecture-aware acceleration of BWA-MEM for multicore systems. In *2019 IEEE International Parallel and Distributed Processing Symposium (IPDPS)*, pp. 314–324. [doi:10.1109/IPDPS.2019.00041](https://doi.org/10.1109/IPDPS.2019.00041)
- Li, H. (2013). Aligning sequence reads, clone sequences and assembly contigs with BWA-MEM. *arXiv*, 1303.3997. [arxiv.org/abs/1303.3997](https://arxiv.org/abs/1303.3997)
- Rückert, T., Günther, M., Knight, O. et al. (2026). Somatic genetic variation shapes clonal selection of memory NK cells. *bioRxiv* (preprint). [doi:10.64898/2026.09.17.752421](https://doi.org/10.64898/2026.09.17.752421)
- Li, H. & Homer, N. (2026). Fast genomic read alignment with minibwa. *Bioinformatics*, btag856. [doi:10.1093/bioinformatics/btag856](https://doi.org/10.1093/bioinformatics/btag856)
- Homer, N. (2026). fgumi and bwa-mem3: open-source tools for UMI-aware methylation sequencing. *Conference abstract*, Zenodo. [doi:10.5281/zenodo.23735739](https://doi.org/10.5281/zenodo.23735739)
- nf-core. *methylseq*: methylation (bisulfite-sequencing) analysis pipeline. GitHub. [github.com/nf-core/methylseq](https://github.com/nf-core/methylseq)
- NVIDIA. *NVIDIA Parabricks* documentation. [docs.nvidia.com/clara/parabricks](https://docs.nvidia.com/clara/parabricks/latest/index.html)

- Cover image: [DNA nanoball sequencing flow cell](https://commons.wikimedia.org/wiki/File:DNA_Nanoball_sequencing_flow_cell.jpg) — Suspencewl, Wikimedia Commons, CC0
