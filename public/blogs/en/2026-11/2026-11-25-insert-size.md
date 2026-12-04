---
slug: insert-size
title: "Insert size: the fragment length that shapes mapping, trimming and SV calling"
description: "Insert size is the distance between the outer ends of a paired-end fragment. Why the distribution matters, how it is estimated from alignments, and what a short-insert tail does to a library."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/insert-size-cover.jpg
---

:::info
Insert size is the length of the DNA fragment between the two adapter ends, not the length of either read. For paired-end data it is estimated from the aligned positions of read 1 and read 2. The distribution is a property of the library, and it affects adapter read-through, mapping, duplicate marking and structural-variant detection.
:::

## What the number refers to

A paired-end read comes from one fragment: read 1 from one end, read 2 from the other. If each read is 150 bp and the fragment is 400 bp, the two reads cover 300 bp and leave a 100 bp gap in the middle. The insert size is 400 bp — the outer distance — while the template length recorded in the SAM `TLEN` field is usually the same value with a sign that indicates which read is leftmost.

Insert size is therefore a property of the library preparation, not of the sequencing run. Fragmentation, size selection and the input material set it; the read length is chosen later. A library can have a narrow distribution around 350 bp or a broad one from 200 to 800 bp, and both can be valid for different applications.

## How it is estimated

Aligners infer insert size from the positions and orientations of properly paired reads. The estimate is collected across many pairs, and tools such as Picard's `CollectInsertSizeMetrics` summarise the distribution as a histogram with a median and a spread (Broad Institute, n.d.). The estimate is only as good as the alignments: mismapped pairs, repeats and soft-clipped reads pull the distribution.

For a quick check, the SAM `TLEN` field of proper pairs is enough. A histogram with a sharp peak suggests a well-controlled library; a long tail towards short inserts suggests that a meaningful fraction of fragments are shorter than the read length.

## Why the distribution matters

- **Adapter read-through.** Fragments shorter than the read length are sequenced into the adapter. A short-insert tail is the library-level explanation for adapter content at the 3′ end.
- **Mapping.** The aligner uses pair orientation and distance to place reads. A pair that is much closer or farther than expected may be downgraded or flagged.
- **Duplicate marking.** Duplicate tools use the fragment coordinates, not only the read start, so the insert size is part of the duplicate definition.
- **Structural variants.** Discordant pairs — wrong orientation or an insert size far outside the distribution — are one of the signals for deletions, insertions and rearrangements (Medvedev et al., 2009).
- **Assembly and scaffolding.** Paired-end libraries with a known insert size constrain the distance between contigs.

## Reading an insert-size plot

A few patterns are worth recognising:

- a single narrow peak: the library behaved as designed;
- a shoulder at short inserts: some fragments are shorter than expected, and adapter trimming will be more active;
- a broad or bimodal distribution: size selection was weak, or two libraries were mixed;
- a peak far from the protocol's target: the fragmentation or selection step differed from what the methods say.

None of these is automatically a failure. The question is whether the distribution matches the protocol and whether the downstream step — mapping, assembly or SV calling — depends on the property that changed.

## What it is not

Insert size is not read length, and it is not coverage. A 2×150 bp run of a 400 bp library has 300 bp of sequence per fragment and a 100 bp gap; a 2×250 bp run of the same library covers the fragment completely. The insert size stays the same in both cases, while the usable information changes.

## References

- Li, H., Handsaker, B., Wysoker, A. et al. (2009). The Sequence Alignment/Map format and SAMtools. *Bioinformatics*, 25, 2078–2079. [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- Broad Institute (n.d.). Picard toolkit: CollectInsertSizeMetrics. [broadinstitute.github.io/picard](https://broadinstitute.github.io/picard/command-line-overview.html#CollectInsertSizeMetrics)
- Medvedev, P., Stanciu, M. & Brudno, M. (2009). Computational methods for discovering structural variation with next-generation sequencing. *Nature Methods*, 6, S13–S20. [doi:10.1038/nmeth.1374](https://doi.org/10.1038/nmeth.1374)

- Cover image: [Agarose gel with DNA ladders](https://commons.wikimedia.org/wiki/File:Agarose_gel_with_DNA_ladders.jpg) — Joseph Elsbernd, Wikimedia Commons, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0), cropped and resized
