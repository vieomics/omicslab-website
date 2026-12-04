---
slug: bisulfite-vs-emseq
title: "Bisulfite sequencing and EM-seq: what changes in the data"
description: "How whole-genome bisulfite and enzymatic methyl sequencing convert methylation into a sequence difference, and where the two library preparations diverge in coverage, damage and bias."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/bisulfite-vs-emseq-cover.jpg
---

:::info
Bisulfite sequencing and enzymatic methyl sequencing (EM-seq) both convert a chemical difference — a methyl group on cytosine — into a sequence difference that a standard sequencing run can count. After conversion, a position that carried 5-methylcytosine is expected to appear as C in the reads, while an unmethylated cytosine is expected to appear as T, and the methylation level of a CpG is estimated from the fraction of reads that retained C. The chemistry used to achieve this differs, and the difference propagates into fragment sizes, coverage balance, input requirements and a set of characteristic artefacts. In most published comparisons the methylation estimates from the two preparations agree at the majority of CpGs, but the sites where they disagree tend to be predictable from the chemistry rather than random.
:::

## One question, two chemistries

Bisulfite treatment deaminates unmodified cytosine to uracil under controlled temperature and salt, while 5-methylcytosine and 5-hydroxymethylcytosine resist the reaction. After PCR, the uracil reads as T, so the original methylation state survives as a C-to-T contrast. The reaction is chemical and relatively harsh: it requires heat and acidic conditions, and it degrades DNA substantially in the process.

EM-seq replaces the chemistry with enzymes. In the NEB workflow, TET2 oxidises 5mC and 5hmC so that they no longer read as C, and APOBEC then deaminates the remaining unmodified cytosines. The conversion is performed at mild temperatures without the acid and heat of bisulfite treatment, which is the main reason the libraries carry less damage (Vaisvila et al., 2021).

![Schematic comparing bisulfite and EM-seq conversion: unmethylated cytosines are converted to uracil and read as T, while methylated and hydroxymethylated cytosines remain C](./imgs/bisulfite-emseq-conversion.png)

*Figure — The two conversions side by side. In the bisulfite route (left) an unmethylated cytosine is deaminated to uracil during conversion and appears as T in the reads, while 5mC and 5hmC (m, hm) resist the reaction and remain C. In the EM-seq route (right) TET2 first oxidises 5mC and 5hmC to products (ca/g) that are no longer read as C, and APOBEC deaminates the unmodified cytosines that remain. Both routes end in the same readout: the methylated positions stay C and the unmethylated ones become T. Diagram by Vivek Rai, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:EM-seq.png), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), adapted from material published by NEB; unchanged.*

One property the two methods share is worth stating explicitly: neither distinguishes 5mC from 5hmC on its own. Both report the sum of modified cytosines. Resolving the two requires an additional step, such as oxidative bisulfite or TET-assisted conversion, in either workflow.

## What the harsher chemistry costs

Bisulfite-induced fragmentation shortens the molecules that survive into the library. In whole-genome bisulfite preparations the insert sizes are typically reported well below those of standard DNA-seq libraries, often in the range of 100–200 bp, while EM-seq libraries prepared from the same input can retain substantially longer inserts. Shorter fragments mean less phasing information, weaker signals for fragment-size-based analyses, and a harder time in repetitive regions.

The damage also reduces library complexity. Degraded templates end at random positions, duplicated start sites accumulate during PCR, and a larger fraction of reads can be lost to duplicates even when sequencing depth is high. Reported input requirements differ as well: whole-genome bisulfite protocols commonly ask for tens to hundreds of nanograms of DNA, whereas EM-seq has been reported to produce usable libraries from low-nanogram inputs. These numbers depend on the kit version and the tissue, so the package insert should be treated as the source of truth for a specific preparation.

Conversion efficiency has to be monitored in both methods. Unconverted cytosines inflate apparent methylation, and both workflows estimate it from spike-in controls or from non-CpG cytosines, which are expected to be largely unmethylated in mammalian DNA.

## Bias that survives both methods

Some artefacts are common to the whole assay design rather than to one chemistry. End-repair and adapter ligation introduce methylated or unconvertible bases at the fragment ends, and reads that start inside those regions show artificially high methylation at their first cycles — the M-bias pattern described for bisulfite data. Trimming or masking those cycle positions is a standard precaution.

Each chemistry adds its own preferences. Bisulfite coverage is skewed by local sequence composition, with reported under-coverage of GC-rich regions, while EM-seq depends on the sequence preferences of TET2 and APOBEC, which act on the bases around the target. Neither bias is uniform across the genome, which matters when comparing coverage between samples or calling differentially methylated regions.

| Property | Bisulfite | EM-seq |
|---|---|---|
| Conversion chemistry | Chemical deamination (heat, salt) | TET2 oxidation followed by APOBEC |
| DNA damage during conversion | Substantial fragmentation | Lower, mild-temperature enzymatic steps |
| Insert sizes reported | Shorter, often ~100–200 bp | Longer, closer to standard DNA-seq libraries |
| Reported DNA input | Tens to hundreds of ng | Lower nanogram range in published protocols |
| Distinguishes 5mC from 5hmC | No | No |
| Characteristic bias | GC-related coverage skew, incomplete conversion | Enzyme sequence preference around the target |

*Table 1 — Differences between the two library preparations as commonly reported in head-to-head comparisons.*

## Reading the calls

For both methods, the per-CpG methylation estimate is the fraction of C over C plus T at that site, and its precision is bounded by coverage. Per-site estimates at 10–20× are noisy enough that analyses usually aggregate CpGs into regions, which also smooths the coverage biases described above. When two preparations disagree at a subset of CpGs, those sites are enriched for regions of low coverage, low complexity, or strong sequence-context effects — checks that are worth running before the disagreement is attributed to biology.

## On the platform

`nf-core/methylseq` runs the conversion-aware alignment and methylation extraction for bisulfite data (Bismark and bwa-meth) and for EM-seq libraries, from one samplesheet. The pipeline, its parameters and its containers are documented at [nf-co.re/methylseq](https://nf-co.re/methylseq). On Omicslab it runs as an Analysis job, and the aligner and conversion mode follow from the library-preparation column in the samplesheet.

:::info
**Have your own data?** Omicslab runs epigenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Lister et al. (2009), *Nature* — [doi:10.1038/nature08514](https://doi.org/10.1038/nature08514)
- Hansen et al. (2012), *Genome Biology* — [doi:10.1186/gb-2012-13-10-r83](https://doi.org/10.1186/gb-2012-13-10-r83)
- Olova et al. (2018), *Genome Biology* — [doi:10.1186/s13059-018-1408-2](https://doi.org/10.1186/s13059-018-1408-2)
- Vaisvila et al. (2021), *Genome Research* — [doi:10.1101/gr.266551.120](https://doi.org/10.1101/gr.266551.120)
