---
slug: variant-allele-frequency
title: "Variant allele frequency: what a VAF of 20% does and does not mean"
description: "VAF is the fraction of reads carrying an allele at one position. Why a germline heterozygote sits near 50%, why a somatic variant can sit far lower, and what purity, copy number and depth do to the number."
authors: [vieomics]
tags: [fundamental, variant-calling]
image: ./imgs/variant-allele-frequency-cover.jpg
---

:::info
Variant allele frequency (VAF) is the number of reads supporting an alternate allele divided by the total number of reads covering that position. It describes the reads in one sample, not the fraction of cells in a tissue. Purity, local copy number, subclonality and sequencing depth all change how a VAF should be read.
:::

## The arithmetic

At a position with 40 reads supporting the reference allele and 10 supporting the alternate allele, VAF = 10 / (40 + 10) = 0.20, or 20%. The denominator is the reads that passed the caller's filters at that position, so VAF inherits every decision made about mapping, base quality and read filtering.

For a germline variant in a diploid region, a heterozygous site is expected near 50% and a homozygous alternate site near 100%. Real values scatter around those expectations because of sampling, mapping bias and copy-number variation, but a germline heterozygous call at 5% would be unusual and worth investigating.

## Why somatic VAF is lower and more variable

In a tumour sample, reads come from a mixture of tumour and normal cells. If the tumour content is 40% and the variant is heterozygous in the tumour, the expected VAF in a diploid region is roughly 40% / 2 = 20%. The same 20% would correspond to a different tumour content if the variant sits in a region with copy-number gain or loss, or if it is present in only a subclone.

A simplified expression for a diploid region is:

```text
VAF ≈ purity / (purity × local copy number + 2 × (1 − purity))
```

For a heterozygous variant in a copy-neutral region this reduces to purity / 2. For a variant in a region of loss of heterozygosity, where the alternate allele is the only copy present, VAF can approach purity itself. The same observed VAF therefore supports different interpretations depending on the copy-number context, which is why purity and ploidy estimates are reported alongside somatic calls (Van Loo et al., 2010; Cibulskis et al., 2013).

## What limits a low VAF

Detecting a variant at 5% requires enough reads at the position and a low enough error background. At 100× depth, 5% is about five alternate reads; at 20× it is one read, which is indistinguishable from a sequencing error or a mis-mapped read. Base quality, strand bias, duplicate reads and local mapping difficulty all affect the effective limit.

This is why somatic callers model the error rate rather than applying a single VAF cutoff, and why a validated assay states its limit of detection with the depth and purity conditions under which it was measured (Koboldt et al., 2012; Strom, 2016). A VAF threshold copied from another assay is not a validation.

## Reading a VAF in a report

A few questions make a VAF easier to interpret:

- **What is the denominator?** Reads at the locus after filtering, not all reads in the sample.
- **What is the tumour content?** A low VAF may reflect low purity rather than a small clone.
- **What is the local copy number?** Gains and losses shift the expected VAF.
- **Is the variant subclonal?** A VAF below the purity-adjusted expectation can suggest a subclone, but sampling noise can produce the same pattern.
- **Was the call confirmed?** Orthogonal validation changes confidence, not the VAF itself.

VAF is a useful number and a weak standalone one. It becomes informative when read with purity, copy number, depth and the assay's validated limits.

## Practice

Four embedded sites carry depth and allele-count fields, and the script divides the alternate count by depth the way a report does:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/vaf.py
```

Expected output:

```text
site          DP   AD (ref,alt)  VAF
chr1:100 A>T  50   40,10         0.200 (20.0%)
chr1:200 C>G  30   15,15         0.500 (50.0%)
chr1:300 G>A  20   19,1          0.050 (5.0%)
chr1:400 T>C  100  95,5          0.050 (5.0%)
```

What to look for:

- The first site is the arithmetic from the text: 10 alternate reads out of 50 is 0.200.
- The 0.500 site sits where a germline heterozygote is expected in a diploid region.
- The last two sites share a VAF of 0.050 at DP 20 and DP 100: at DP 20 that is a single alternate read.
- The denominator is the depth left at the site after filtering, so VAF inherits every mapping and base-quality decision.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Cibulskis, K., Lawrence, M. S., Carter, S. L. et al. (2013). Sensitive detection of somatic point mutations in impure and heterogeneous cancer samples. *Nature Biotechnology*, 31, 213–219. [doi:10.1038/nbt.2514](https://doi.org/10.1038/nbt.2514)
- Koboldt, D. C., Zhang, Q., Larson, D. E. et al. (2012). VarScan 2: somatic mutation and copy number alteration discovery in cancer by exome sequencing. *Genome Research*, 22, 568–576. [doi:10.1101/gr.129684.111](https://doi.org/10.1101/gr.129684.111)
- Van Loo, P., Nordgard, S. H., Lingjærde, O. C. et al. (2010). Allele-specific copy number analysis of tumors. *PNAS*, 107, 16910–16915. [doi:10.1073/pnas.1009843107](https://doi.org/10.1073/pnas.1009843107)
- Strom, S. P. (2016). Current practices and guidelines for clinical next-generation sequencing oncology testing. *Cancer Biology & Medicine*, 13, 3–11. [doi:10.20892/j.issn.2095-3941.2016.0004](https://doi.org/10.20892/j.issn.2095-3941.2016.0004)

- Cover image: [Clonal evolution and development of tumor heterogeneity](https://commons.wikimedia.org/wiki/File:Clonal_evolution_and_development_of_tumor_heterogeneity.png) — El-Sayes, N., Vito, A. & Mossman, K., Wikimedia Commons, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0), cropped and resized
