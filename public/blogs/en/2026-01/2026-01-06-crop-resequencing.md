---
slug: crop-resequencing
title: "Crop resequencing: from reads to variant tables"
description: "How crop resequencing projects turn raw reads into a population variant table: reference choice, per-sample calling, and the merge and filtering steps where quality is most often lost."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/crop-resequencing-cover.jpg
---

:::info
Resequencing a panel of crop lines produces variant calls per sample; the analyses that follow — GWAS, diversity, marker discovery — all need a single population-level table. The 3,000 rice genomes project and the soybean resequencing study of Lam et al. set the template for crop panels: align each sample to a reference, call variants per sample, then merge and filter. The quality problems observed most often are introduced at the merge step or earlier, in reference choice, rather than in the downstream analysis. This note walks through the decisions along that path.
:::

## Reference choice shapes the calls

Reads align to a reference, so the reference decides which variant states are even representable. A single accession — the internationally sequenced cultivar of the species — is the default, but panels routinely contain landraces and wild relatives diverged from it by millions of years in parts of the genome. Divergent insertions have nowhere to align and appear as mismatches or gaps; pan-genome references and graph alternatives reduce this bias but change the interpretation of coordinates. Whatever is chosen, using the same reference across the whole programme is what keeps variant tables comparable between batches.

## Alignment and per-sample calling

Alignment with BWA-MEM followed by duplicate marking and base-quality recalibration remains the standard route for Illumina data. Variant calling with the GATK HaplotypeCaller produces per-sample calls that respect local haplotypes, which matters in plant genomes where short indels are common. Two settings deserve attention in crops: heterozygosity is higher than in human data for many outcrossing species, and coverage varies widely between accessions, so thresholds tuned on other organisms rarely transfer without adjustment.

| Step | Output | Common failure |
|---|---|---|
| Alignment | Sorted, duplicate-marked BAMs | Divergent insertions scored as mismatches to a distant reference |
| Per-sample calling | Per-sample variant files | Default settings miss low-frequency alleles in heterozygous accessions |
| Joint genotyping | Population-level callset | Missingness concentrated in divergent accessions |
| Filtering | Analysis-ready variant table | Filters tuned for human data applied unchanged to a crop panel |

*Table 1 — The resequencing workflow, its outputs, and the failure modes observed most often at each step.*

## From per-sample calls to a population table

Merging per-sample calls into a joint callset is where most resequencing projects gain or lose their value. Sites present in only one sample's output must be reconciled, otherwise the table mixes genotyping failure with genuine rarity. A population variant table should carry, for every site and sample, a genotype call or an explicit missing value, plus the depth and quality used to make it — filters that drop a site silently cannot be audited later. In the 3,000 rice genomes analysis, per-sample depth and accession divergences were the main drivers of missingness in the merged table, a pattern that recurs in most crop panels.

National panels run the same route. A study of 672 Vietnamese rice accessions — 616 newly sequenced, mostly landraces from the Vietnamese national genebank, merged with the Vietnamese accessions of the 3,000 rice genomes project — produced a population variant table of this kind and used it to resolve five Indica and four Japonica subpopulations within Vietnam and to relate them to the subpopulations of the wider Asian panel (Higgins et al., 2021). A follow-up scan of the same genomes applied XP-CLR and FST to localise regions putatively selected during breeding in Vietnam (Higgins et al., 2022).

![PCA of Vietnamese rice subpopulations from a 672-accession resequencing panel](./imgs/vietnamese-rice-panel-pca.jpg)

*Figure 1 — What a merged variant table feeds: principal component analysis of a Vietnamese rice resequencing panel, 426 Indica accessions in (a) and 211 Japonica accessions in (b), resolving five Indica and four Japonica subpopulations; open circles mark accessions newly sequenced in the study, open squares the Vietnamese genotypes added from the 3,000 rice genomes project. The I5 subpopulation separates clearly from the other Indica subpopulations, which is part of why it is treated as a source of novel variation for breeding. From [Higgins, Santos, Khanh et al. (2021), *Rice* 14:52](https://doi.org/10.1186/s12284-021-00481-0), CC BY 4.0; figure file via [PMC8192651](https://pmc.ncbi.nlm.nih.gov/articles/PMC8192651/), used unchanged.*

## On the platform

Variant calling at this scale can be run with [nf-core/sarek](https://nf-co.re/sarek), which was written around human and mouse data but works with any species for which a reference genome can be provided, and distributes alignment and calling across a cluster. On Omicslab it runs as an analysis job next to the samples it processes, with per-sample outputs kept so that merge decisions remain inspectable.

:::info
**Have your own data?** Omicslab runs plant and agricultural genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- The 3,000 rice genomes project (2014), *GigaScience* — [doi:10.1186/2047-217X-3-7](https://doi.org/10.1186/2047-217X-3-7)
- Higgins et al. (2021), *Rice* — [doi:10.1186/s12284-021-00481-0](https://doi.org/10.1186/s12284-021-00481-0)
- Higgins et al. (2022), *Evolutionary Applications* — [doi:10.1111/eva.13433](https://doi.org/10.1111/eva.13433)
- Lam et al. (2010), *Nature Biotechnology* — [doi:10.1038/nbt.1709](https://doi.org/10.1038/nbt.1709)
- Li & Durbin (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp324](https://doi.org/10.1093/bioinformatics/btp324)
- McKenna et al. (2010), *Genome Research* — [doi:10.1101/gr.107524.110](https://doi.org/10.1101/gr.107524.110)
