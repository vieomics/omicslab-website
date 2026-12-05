---
slug: amplicon-panels
title: "Amplicon panels for thalassemia: gap-PCR, NIPT and the edge of short reads"
description: "Thalassemia is one of the strongest cases for a targeted panel: a few deletions and point variants explain most carriers, and the same loci can be read from blood DNA or from the cell-free DNA already collected for NIPT. This post follows a Vietnamese screening programme, the variants short reads handle badly, and where long reads earn their higher cost."
authors: [vieomics]
tags: [sequencing, clinical-genomics, article]
image: ./imgs/amplicon-panels-cover.jpg
---

:::info
A targeted amplicon panel amplifies a defined set of loci and sequences only those products. For thalassemia the design is unusually favourable: a handful of deletions and point variants account for most carriers, carrier frequency is high enough to justify population screening, and the same loci can be read from blood DNA or from the cell-free DNA already drawn for NIPT. The design also shows where short reads stop — near-identical globin genes, atypical breakpoints, hybrid genes — and where long-read sequencing resolves what the panel cannot, at a higher cost per sample.
:::

## Why thalassemia fits a targeted panel

In a study of 5,880 pregnant Vietnamese women, 13.13% were thalassemia carriers: 7.82% with α-thalassemia, 5.31% with β-thalassemia and 0.63% with both (Lam et al., 2022). Most of the α-thalassemia burden was deletional — 80% of α-thalassemia carriers — and two deletions, --SEA (55.0% of α-thalassemia carriers) and -α3.7 (14.0%), accounted for most of it, with -α4.2 at 9.8%. On the β side, Hb E explained 67.6% of carriers, followed by variants at codon 17, codons 41/42 and codon 71/72. The same variants dominate in affected children: in 1,240 children under 10 treated in Hanoi, --SEA accounted for 49.83% of α0 alleles and Hb CS for 31.53% of α+ variants, with -α3.7 at 8.47% (Nguyen et al., 2026). A panel that covers these loci reaches most carriers in this population, which is what makes a targeted design affordable at scale.

## Gap-PCR, multiplexing and the sequencing step

Gap-PCR types deletions by their breakpoints. Primers sit on either side of the junction: the deletion changes the distance between them, so the product size identifies the allele, and when the normal interval is too long to amplify, only the deleted allele yields a product. Several primer pairs can be multiplexed in one reaction, so the common deletions are read from a single gel. The limitation is built into the design: the assay recognises the junctions it was built for, and a deletion with a different breakpoint gives no product rather than a different one.

Point variants need sequence. The Vietnamese programme combined gap-PCR with targeted next-generation sequencing: the gel typed the deletions, and reads over the globin genes typed Hb Westmead, Hb Constant Spring and the β-globin mutations (Lam et al., 2022). Neither half covers the other. Gap-PCR does not read β-globin point variants, and a short-read panel does not reliably type a deletion that removes a primer site. In the paediatric cohort, samples that were negative or carried only one heterozygous variant after PCR were reflexed to Sanger sequencing — the targeted panel was a first pass, not a complete genotype (Nguyen et al., 2026).

![The α-globin cluster on chromosome 16, with the approximate extents of the --THAI, --SEA, -α4.2 and -α3.7 deletions and the 66 bins used by a cfDNA model](./imgs/thalassemia-alpha-cluster-deletions.jpg)

*Figure 1 — The α-globin cluster and the deletions a thalassemia panel has to type. The bars mark the approximate extents of --THAI, --SEA, -α4.2 and -α3.7, with allele frequencies from the Vietnamese cohort; the blue segments below are the 66 bins used by the cfDNA model in the same study. Because the deletions overlap but differ in their breakpoints, the junction is what identifies each one. From Doan et al. (2022), Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC9363435](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363435/figure/Fig2/); unchanged.*

## Reusing the NIPT sample

NIPT already isolates cell-free DNA from maternal plasma. That DNA contains the mother's globin loci, so a targeted assay over the α-globin cluster can ask whether she carries one of the common deletions — not whether the fetus inherited it. In 68,885 pregnant Vietnamese women, 7.76% carried an α-thalassemia deletion by gap-PCR; a two-stage model trained on targeted sequencing of the HBA cluster in cfDNA reached F1 scores of 97.14–99.55% for the three common genotypes and 94.74% for the rarer ones (Doan et al., 2022). The practical gain is that carrier status comes from a sample already being drawn for aneuploidy screening. Both studies come from the same Vietnamese group (Gene Solutions), so the second extends the first rather than independently replicating it.

That is maternal carrier detection, not fetal genotyping, and the difference matters. Inferring the fetal genotype from cfDNA requires relative haplotype dosage or another way of separating fetal from maternal molecules, and it remains a research assay that needs invasive confirmation. A report that presents an NIPT-based thalassemia result as a fetal diagnosis would overstate what the data support.

![Workflow of a cfDNA assay: genomic DNA for gap-PCR and cell-free DNA for targeted sequencing, with a model trained on 6,417 samples](./imgs/thalassemia-nipt-workflow.jpg)

*Figure 2 — The workflow behind that assay: genomic DNA from blood is screened by gap-PCR, cell-free DNA from the same sample is sequenced over the α-globin cluster, and the two results feed a model trained on 6,417 samples. The output is the maternal genotype, which is why the result is a carrier screen rather than a fetal diagnosis. From Doan et al. (2022), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC9363435](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363435/figure/Fig1/); unchanged.*

## Where short reads stop

Three situations defeat the short-read design. The first is the α-globin cluster itself: HBA1 and HBA2 are almost identical, so short reads map ambiguously between them, and a variant or a hybrid gene can be assigned to the wrong copy. The HKαα allele, a complex rearrangement carrying both -α3.7 and αααanti4.2 junctions, is read as an ordinary -α3.7 by conventional assays; a 2026 reanalysis of 58 cases previously called -α3.7/αα found one HKαα allele, and a prospective long-read screen of 3,534 people found 15 (0.42%) (Lin et al., 2026). The second is an atypical breakpoint: gap-PCR primers match the common junctions, and a novel deletion produces no product, which is read as "not that deletion" rather than "something else". A 2026 prenatal case report identified a novel 3.4-kb HBB deletion by nanopore sequencing — a deletion that no gap-PCR panel has a primer pair for, and that a short-read panel can only infer from depth if it covers the region (Zhong et al., 2026). The third is phase and the β-globin cluster: a panel reads variants but not which chromosome they sit on, and large β-cluster deletions or HPFH rearrangements can remove primer sites or fall outside the amplicons.

## What long reads add

A 2026 Thai study put 63 samples with known genotypes through multiplex long-amplicon PCR and nanopore sequencing of HBA1, HBA2, HBB and G6PD. It reported 100% concordance with conventional PCR and Sanger sequencing, 39 distinct variants, and correct resolution of the homologous HBA1/HBA2 regions and multilocus co-inheritance (Rujirachaivej et al., 2026). A long read spans the repeat and the breakpoint, so the deletion, the hybrid gene and the phase of a variant are read from one molecule rather than inferred from depth or from a junction assay.

![Long-read alignments across the α-globin cluster: deletions appear as gaps, and point variants in HBA1 and HBA2 are read directly](./imgs/thalassemia-longread-igv.jpg)

*Figure 3 — Long reads across the α-globin cluster. In panel A, the deletions appear as gaps in the aligned reads (--SEA, -α3.7, -α4.2, --THAI, --FIL), and the extent of each gap shows which sequences are missing; panels B and C show point variants in HBA1 and HBA2 read directly from the same molecules. This is the resolution a short-read panel cannot give at the homologous locus. From Rujirachaivej et al. (2026), Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC13475388](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475388/); unchanged.*

## Cost, and where each test belongs

The trade-off is not close at population scale. Gap-PCR and a small targeted NGS panel are cheap per sample, run in multiplex and return the variants that explain most carriers; long-read sequencing costs more per sample and has lower throughput. That makes long reads a reflex rather than a first-line test. In this reading, the defensible pathway is gap-PCR plus targeted NGS for carrier screening and for the NIPT sample, and long-read sequencing for the cases the first line cannot resolve: a suspected hybrid gene, an atypical breakpoint, a complex rearrangement, or a prenatal case where phase changes the interpretation. The Thai validation supports that second-line use; it is not an argument for replacing the first.

> **Update (December 2026).** A variant-first long-read design is now practical to evaluate for the coding-exon gap discussed above; the amplicon long-read workflow is described in [nf-variants](/en/blogs/nf-variants). The cost argument in this section still applies to population-scale gap-PCR plus a small NGS panel.

## On the platform

Targeted panels are handled as analysis jobs: per-amplicon depth, primer-site variants and deletion calls are kept alongside the sample metadata. For targeted panels, `nf-variants` covers SNV/indel, CNV and structural-variant calling with ACMG/AMP annotation on Illumina, ONT and MGI data; see [nf-variants](/en/blogs/nf-variants) for the amplicon long-read workflow and its application in thalassemia screening.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Lam TT, Nguyen DT, Le QT, Nguyen DA, Hoang DTT, Nguyen HD, et al. Combined gap-polymerase chain reaction and targeted next-generation sequencing improve α- and β-thalassemia carrier screening in pregnant women in Vietnam. *Hemoglobin.* 2022;46(4):233–239. [doi:10.1080/03630269.2022.2096461](https://doi.org/10.1080/03630269.2022.2096461)
- Doan PL, Nguyen DA, Le QT, Hoang DTT, Nguyen HD, Nguyen CC, et al. Detection of maternal carriers of common α-thalassemia deletions from cell-free DNA. *Scientific Reports.* 2022;12:13581. [doi:10.1038/s41598-022-17718-7](https://doi.org/10.1038/s41598-022-17718-7)
- Rujirachaivej P, Phermthong P, Rattanakoch P, Treeravatananon L, Saelee N, Chaweewattanaskul S, et al. Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing: genetic complexity and heterogeneity in Thailand. *PeerJ.* 2026;14:e21605. [doi:10.7717/peerj.21605](https://doi.org/10.7717/peerj.21605)
- Lin R, Yu W, Wu Y, Wu A, Du Q, Lu Y, et al. Accurate genetic diagnosis of HKαα by using long read sequencing facilitates effective thalassemia carrier screening. *Frontiers in Genetics.* 2026;17:1960838. [doi:10.3389/fgene.2026.1960838](https://doi.org/10.3389/fgene.2026.1960838)
- Nguyen ND, Nguyen HT, Nguyen TC, Phi TNA, Nguyen TTH, Le TTH, et al. Subtype distribution and mutation spectrum of thalassemia in children under 10 years in Northern Vietnam. *Mediterranean Journal of Hematology and Infectious Diseases.* 2026;18(1):e2026002. [doi:10.4084/mjhid.2026.002](https://doi.org/10.4084/mjhid.2026.002)
- Zhong L, Huang X, Li Y, Zhang R. Nanopore long-read sequencing reveals a novel 3.4-kb HBB deletion causing β-thalassemia in prenatal diagnosis: a case report. *QJM.* 2026;119(5):428–429. [doi:10.1093/qjmed/hcag016](https://doi.org/10.1093/qjmed/hcag016)
