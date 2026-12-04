---
slug: read-groups
title: "Read groups: what @RG is for and why variant callers ask for it"
description: "A read group records which sample, library, platform and sequencing unit produced a read. The fields that matter, the mistakes that merge samples, and how to add or check them."
authors: [vieomics]
tags: [fundamental, variant-calling]
image: ./imgs/read-groups-cover.jpg
---

:::info
A read group (`@RG`) is a label attached to every alignment in a BAM. It records the sample (`SM`), the library (`LB`), the sequencing platform (`PL`) and the specific sequencing unit (`ID`), so downstream tools can tell reads apart even when they are aligned together. Variant callers use these fields to group samples, model library-specific errors and avoid mixing lanes that should be treated separately.
:::

## The header line

A read group is declared once in the BAM header and referenced from each alignment:

```text
@RG	ID:lane1	SM:sampleA	LB:libA	PL:ILLUMINA	PU:unit1
```

The fields that matter most:

| Field | Meaning | Why it matters |
| --- | --- | --- |
| `ID` | Read-group identifier | Must be unique; alignments point to it |
| `SM` | Sample name | Variant callers group reads by sample |
| `LB` | Library | Errors and duplicates are modelled per library |
| `PL` | Platform | Selects the base-quality error model |
| `PU` | Platform unit | Distinguishes lanes or flow cells |

Each alignment then carries `RG:Z:lane1`. If the header declares several read groups, each alignment says which one it belongs to.

## Why callers require it

GATK's best-practice pipeline expects read groups for several steps. Base quality score recalibration learns error patterns per read group, and HaplotypeCaller uses `SM` to decide which reads belong to the same sample. Without read groups, the tools either refuse to run or assume that all reads come from one sample and one library, which is rarely true (Van der Auwera et al., 2013).

The consequences of a wrong `SM` are worse than a missing field: two different samples can be merged into one, or one sample split into two, and the variant calls change accordingly. A missing `LB` hides the fact that reads come from different libraries, so library-specific errors are pooled.

## Common mistakes

- **One read group for everything.** Reads from several lanes or libraries get the same label, and lane-specific effects disappear.
- **Wrong `SM`.** Sample names copied from file names may not match the sample sheet.
- **`ID` mismatch.** The header declares `lane1` but the alignments say `RG:Z:1`.
- **Missing `PL`.** The caller falls back to a default error model that may not fit the data.
- **Duplicating the label after merging.** Merging BAMs without re-labelling can create two read groups with the same `ID`.

## Adding and checking read groups

Aligners can attach a read group during mapping:

```bash
bwa mem -R '@RG\tID:lane1\tSM:sampleA\tLB:libA\tPL:ILLUMINA' ref.fa R1.fq R2.fq
```

For an existing BAM, `samtools addreplacerg` or Picard's `AddOrReplaceReadGroups` can add or replace the header fields. After either step, check the header and a few alignments:

```bash
samtools view -H reads.bam | grep '^@RG'
samtools view reads.bam | head -1 | cut -f1-12
```

The first command shows the declared groups; the second shows the `RG:Z:` tag on a read. If the two do not agree, the downstream tools will not agree either.

## What read groups do not do

A read group is metadata, not a correction. It does not remove duplicates, fix base qualities or merge lanes. It tells the tools what the data is, so that the tools can apply the right model. The information has to be correct for that to help.

## Practice

The script parses three embedded `@RG` header lines and lists the sample, library and platform unit behind each group:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/read_groups.py
```

Expected output:

```text
ID     SM       LB    PL        PU
lane1  sampleA  libA  ILLUMINA  flowcell1.lane1
lane2  sampleA  libA  ILLUMINA  flowcell1.lane2
lane3  sampleB  libB  ILLUMINA  flowcell2.lane1

read groups:     3
samples (SM):    sampleA, sampleB
libraries (LB):  libA, libB
platform units (PU): 3
```

What to look for:

- Two read groups share `SM:sampleA`: two lanes merged into one sample, which is what a caller expects.
- The `ID` values are unique; a duplicate `ID` after merging is one of the common mistakes.
- Both sampleA groups share `LB:libA`, so their errors and duplicates are modelled together.
- `PU` still separates the lanes, so lane-specific effects stay visible after merging.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Li, H., Handsaker, B., Wysoker, A. et al. (2009). The Sequence Alignment/Map format and SAMtools. *Bioinformatics*, 25, 2078–2079. [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- Van der Auwera, G. A., Carneiro, M. O., Hartl, C. et al. (2013). From FastQ data to high-confidence variant calls: the Genome Analysis Toolkit best practices pipeline. *Current Protocols in Bioinformatics*, 43, 11.10.1–11.10.33. [doi:10.1002/0471250953.bi1110s43](https://doi.org/10.1002/0471250953.bi1110s43)
- Broad Institute (n.d.). GATK documentation: read groups. [gatk.broadinstitute.org](https://gatk.broadinstitute.org/hc/en-us/articles/360035890671-Read-groups)

- Cover image: [Illumina NovaSeq 6000 flow cell](https://commons.wikimedia.org/wiki/File:Illumina_NovaSeq_6000_flow_cell.jpg) — Cirosantilli2, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), cropped and resized
