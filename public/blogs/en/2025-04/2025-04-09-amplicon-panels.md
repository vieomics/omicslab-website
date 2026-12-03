---
slug: amplicon-panels
title: "Targeted amplicon panels: design and limits"
description: "Amplicon panels amplify a chosen set of loci with PCR and sequence only those regions. They are cheap per sample and easy to interpret, but the design decides most of what the panel can and cannot see."
authors: [vieomics]
tags: [sequencing, amplicon-sequencing, article]
image: ./imgs/amplicon-panels-cover.jpg
---

:::info
A targeted amplicon panel amplifies a defined list of genomic regions with primer pairs and sequences those PCR products directly. Compared with capture-based methods, it uses little input, produces almost no off-target data, and is simple to demultiplex. The costs are structural: what the panel covers, how it handles indels and repeats, and where PCR fails are all decided at the design stage. This post describes the design choices we weigh and the limits we check before interpreting panel results.
:::

## What an amplicon panel is

Each target region is amplified with one or two primer pairs, the products are pooled into a single library, and the run reports reads only from the amplified regions. Coverage is therefore concentrated: because amplification is not uniform, the design and the amplification condition — not the run depth — determine which bases receive enough data. Panels range from a few genes to several hundred kilobases, and the same panel can be applied to large sample numbers, which is where the approach earns its cost advantage over genome-wide methods.

## Design choices

Amplicon length is the first trade-off. Short amplicons (100–200 bp) tolerate fragmented input such as formalin-fixed tissue, but they fragment the readout of longer variants. Long amplicons preserve local phasing — several variants in one molecule can be read together — but need higher-quality input. Overlapping amplicons let a variant near a primer site be confirmed by a second product, since the first and last bases of a PCR product are usually under-reported. Repetitive or paralogous regions need primer placement checked against the reference, because an off-target product is sequenced as confidently as an on-target one (Harismendy et al. 2009).

| Design parameter | Consequence when chosen short | Consequence when chosen long |
|---|---|---|
| Amplicon size | works with degraded input; loses phasing | preserves phasing; needs intact DNA |
| Overlap between amplicons | more primers, higher dimer risk | fewer primers; primer-site variants less confirmed |
| Target choice | repetitive regions avoided | repeats and paralogs included but harder to verify |

*Table 1 — Three design parameters of an amplicon panel and the direction each trade-off runs.*

## What panels see poorly

Insertions, deletions and structural variants are the weak spot of most amplicon designs. A deletion larger than the amplicon breaks the product, and breakpoints between repeats are hard to place with short reads. Homopolymer-associated errors differ per platform and are worth checking against the raw data rather than the consensus (Quail et al. 2012). PCR artifacts — errors incorporated in early cycles — appear as consistent variant evidence in one sample; recombining templates during amplification can also create chimeric products, which has been quantified in PCR-heavy workflows (Kebschull and Zador 2015). Allele dropout, where a primer site itself carries a variant, can make a true carrier look homozygous or negative depending on the design.

## Limits we check

We compare the target list against the coordinates actually covered: the fraction of bases above a minimum depth, and the depth distribution across amplicons rather than averaged. Reads outside the expected amplicon boundaries, primer dimers, and inconsistent per-amplicon depth across samples are recorded, since they change what a low value means later. A panel result is strongest for the variant types the design was built to read — typically SNVs and short indels in unique sequence — and we state that scope in reporting rather than presenting the panel's gene list as an exhaustive check.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Harismendy O, Ng PC, Strausberg RL, et al. Evaluation of next generation sequencing platforms for population targeted sequencing studies. *Genome Biology.* 2009;10(3):R32. [doi:10.1186/gb-2009-10-3-r32](https://doi.org/10.1186/gb-2009-10-3-r32)
- Quail MA, Smith M, Coupland P, et al. A tale of three next generation sequencing platforms: comparison of Ion Torrent, Pacific Biosciences and Illumina MiSeq sequencers. *BMC Genomics.* 2012;13:341. [doi:10.1186/1471-2164-13-341](https://doi.org/10.1186/1471-2164-13-341)
- Kebschull JM, Zador AM. Sources of PCR-induced distortions in high-throughput sequencing data sets. *Nucleic Acids Research.* 2015;43(24):e143. [doi:10.1093/nar/gkv717](https://doi.org/10.1093/nar/gkv717)
