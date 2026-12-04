---
slug: repeat-expansion-disorders
title: "Repeat expansion disorders from short reads: what current pipelines can see"
description: "Tandem repeat expansions cause a growing list of neurological disorders, but short-read sequencing struggles where the repeat is long or GC-rich. This post explains why, describes how sequence-graph tools such as ExpansionHunter recover part of the gap, and notes where PCR or long reads remain necessary."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/repeat-expansion-disorders-cover.jpg
---

:::info
More than fifty genetic disorders — Huntington disease, myotonic dystrophy, fragile X syndrome and amyotrophic lateral sclerosis among them — are caused by tandem repeats that expand beyond the normal size range. Short-read whole-genome sequencing aligns poorly in these regions, which is why repeat expansions were long invisible to exomes and genomes. Sequence-graph-based tools have recovered a useful part of this gap from ordinary short-read data, though with documented size limits and several disorder-specific blind spots.
:::

## Why expansions break short reads

A repeat expansion disorder arises when a tandem repeat — often a three-base motif — grows beyond its normal allele range and, for many disorders, beyond the length at which the repeat becomes unstable across generations. The mechanism and clinical picture of these unstable repeats were established long before sequencing (Gatchel and Zoghbi, 2005; Mirkin, 2007).

Short reads are typically 100–150 base pairs, comparable to the repeat lengths that matter clinically. When a repeat is longer than a read, no read spans the whole allele; when it is longer than a read pair, the reads that do align pile up inside the repeat or fail to align at all. Polymerase stutter during sequencing adds errors that make exact repeat counting unreliable, and in GC-rich repeats such as the fragile X CGG tract, reads often do not cover the region adequately to begin with.

![Repeat-primed PCR and Southern blot for repeat expansions](./imgs/repeat-expansion-diagnostics.jpg)

*Figure 1 — How repeat expansions are sized without short reads: repeat-primed PCR produces a characteristic ladder of fragments whose length increases with the expansion, while Southern blot resolves very large alleles. From [Chintalaphani et al. (2021)](https://doi.org/10.1186/s40478-021-01201-x), *Acta Neuropathologica Communications*, CC BY 4.0 (Fig. 3).*

## What sequence-graph pipelines recover

Current short-read methods model the problem rather than fight it. ExpansionHunter, published in 2019, represents each repeat locus as a graph in which reads align against the possible paths — flanking, in-repeat and spanning — and infers allele sizes from the distribution of these read types (Dolzhenko et al., 2019). In validation work, this approach recovered normal alleles and moderate expansions reliably, and flagged very large expansions as out-of-range rather than mis-sizing them.

The size limit follows from the strategy: an allele is precisely counted only when spanning or partially spanning reads provide anchors, so alleles much longer than a read pair are detected as "expanded beyond threshold" rather than sized. For several disorders, that threshold falls within the premutation or borderline range, where classification is exactly what is clinically difficult. Population-scale studies of the C9orf72 hexanucleotide expansion, one of the commonest known causes of amyotrophic lateral sclerosis, illustrate how repeat biology and detection thresholds interact (Majounie et al., 2012).

## Where short reads still fall short

Three blind spots recur in the literature. First, GC-rich and methylation-sensitive loci — fragile X syndrome being the standard example — are poorly covered by standard short-read pipelines, and methylation status, which is part of the clinical classification there, is not captured at all. Second, somatic mosaicism is the rule rather than the exception in many expansion disorders: repeat lengths differ between tissues and across a person's lifetime, so a blood-derived genome may not represent the tissue a clinician cares about. Third, very large expansions can sit out of range of both short reads and some long-read protocols, in which case targeted PCR-based methods remain the standard.

![Short-read, Oxford Nanopore and PacBio sequencing of a repeat tract](./imgs/repeat-expansion-short-vs-long-reads.jpg)

*Figure 2 — The same repeat locus seen three ways: short reads stop at the repeat or pile up inside it, while Oxford Nanopore and PacBio reads cross the entire tract and carry the repeat length in one molecule. From [Chintalaphani et al. (2021)](https://doi.org/10.1186/s40478-021-01201-x), *Acta Neuropathologica Communications*, CC BY 4.0 (Fig. 4).*

| Disorder | Repeat motif | Typical pathogenic range | Short-read WGS performance |
|---|---|---|---|
| Huntington disease | CAG | Usually 40 or more CAG copies in the coding repeat | Accurate through moderate sizes; very large alleles reported as out-of-range |
| Myotonic dystrophy type 1 | CTG | Commonly reported in the hundreds to thousands | Moderate expansions sized; larger ones flagged |
| Fragile X syndrome | CGG | Roughly 200 or more full-mutation copies | Poor coverage and no methylation; targeted assays preferred |
| ALS/FTD (C9orf72) | GGGGCC | Large expansions, not precisely countable by short reads | Detected as expanded beyond threshold |

*Table 1 — Ranges are drawn from the literature cited below and vary by study and method; short-read performance refers to sequence-graph WGS tools of the ExpansionHunter type.*

## When to reach for another assay

The practical rule reported across methods papers is that short-read whole-genome sequencing works well as a discovery and screening layer — for known loci within their validated size ranges, and for locating novel expansions genome-wide when paired with dedicated scanning tools. Confirmation at the precise thresholds used for clinical classification, methylation assessment, and GC-rich or very large alleles still relies on targeted PCR-based assays or long-read sequencing. As with other clinical pipelines, the usable thresholds are those a laboratory has validated on its own chemistry, within the limits its local regulation allows for reporting.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## Practice

The example streams GIAB HG002 alignments into IGV Web instead of downloading a BAM. Four BAM/BAI pairs are loaded together — Illumina 60×, MGI/BGI 100×, ONT ultralong and PacBio HiFi — and the page fetches only the index and the reads in the current view.

Clone the repository and start the local page:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/repeat-expansion-igv
pixi install
pixi run serve
```

Open `http://localhost:8000/?locus=chrX:147,911,950-147,912,160` for the FMR1 CGG repeat — the case where short reads do not cope well:

![IGV Web at the FMR1 CGG repeat: Illumina and MGI coverage dips, ONT and PacBio read across](./imgs/repeat-expansion-igv-fmr1.png)

*Figure 3 — FMR1 in IGV Web. The GC-rich CGG repeat produces a coverage dip in the Illumina and MGI tracks, while the ONT and PacBio reads cross the repeat. The HTT preset (`chr4:3,074,850-3,074,960`) is a normal CAG control for comparison.*

Switch to the BAT-25 mononucleotide repeat with `?locus=chr4:55,598,000-55,598,100`:

![IGV Web with four sequencing technologies at the BAT-25 MSI locus](./imgs/repeat-expansion-igv-bat25.png)

*Figure 4 — BAT-25 in the same four technologies. The T-tract is visible in the ruler; a tumour with microsatellite instability would show a shortened tract and a different read-length distribution.*

The same page works for DMPK, FMR1, C9orf72 or any other repeat or MSI marker: change the `locus` parameter, or replace the BAM/BAI URLs in `index.html` with the sample you want to inspect. The BAMs stay on the public server; the browser uses HTTP range requests, so no full copy is made.

Full example: [repeat-expansion-igv](https://github.com/vieomics/solutions/tree/main/repeat-expansion-igv).

## References

- Gatchel and Zoghbi (2005), *Nature Genetics* — [doi:10.1038/ng1591](https://doi.org/10.1038/ng1591)
- Mirkin (2007), *Nature* — [doi:10.1038/nature05987](https://doi.org/10.1038/nature05987)
- Majounie et al. (2012), *The Lancet Neurology* — [doi:10.1016/S1474-4422(12)70043-1](https://doi.org/10.1016/S1474-4422(12)70043-1)
- Dolzhenko et al. (2019), *Bioinformatics* — [doi:10.1093/bioinformatics/btz431](https://doi.org/10.1093/bioinformatics/btz431)
- Chintalaphani, S. R., Pineda, S. S., Houlden, H. et al. (2021). An update on the neurological short tandem repeat expansion disorders and the emergence of long-read sequencing diagnostics. *Acta Neuropathologica Communications*, 9, 98. [doi:10.1186/s40478-021-01201-x](https://doi.org/10.1186/s40478-021-01201-x)
