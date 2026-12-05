---
slug: nf-variants
title: "nf-variants: amplicon long-read variant calling for thalassemia screening"
description: "A targeted amplicon workflow that turns ONT long reads into small-variant and copy-number calls, ACMG/AMP annotation and a carrier report — and why a whole-gene design matters in thalassemia screening."
tags: [variant, product, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-hbb-panel-gap.png
updated: 2026-12-05
citations:
  - https://doi.org/10.7717/peerj.21605
  - https://doi.org/10.4084/mjhid.2026.002
  - https://doi.org/10.1007/s11033-021-07062-w
  - https://doi.org/10.1080/03630269.2022.2096461
  - https://doi.org/10.34297/AJBSR.2021.13.001842
---

:::info
`nf-variants` is a one-stop pipeline for targeted variant analysis. It works across sample types and sequencing designs, from short-read panels to long-read amplicons, and takes the analysis from variant calling to ACMG/AMP classification and a report.

In this post, we introduce its application in thalassemia screening, focusing on the gap that long reads can fill: intronic variants, indels and deletions in regions that short reads resolve poorly or not at all.
:::

## nf-variants is an end-to-end solution for variant calling with OMX-1

In a typical laboratory, the workflow is simple: the technician prepares the samples, loads them onto the sequencing machine, and the raw data are processed automatically by the closed analysis package supplied with the instrument to produce the final report. This closed workflow is familiar and works well when the assay, the report format and the unit's actual needs match what the vendor designed.

When the lab needs to add an assay or a new analysis, the vendor's software often shows two bottlenecks:

- **Software costs outside consumables:** licence fees, pipelines or analysis packages can add separately and are not covered by the usual consumable budget.
- **Closed source, slow updates and difficult customization for the Vietnam market:** the vendor's software is hard to modify deeply and updates slowly, which gets in the way when the lab wants to add a new analysis or meet Vietnam-specific needs such as Vietnamese-language reports and optimization for Vietnamese clinical contexts.

OMX-1 addresses these two bottlenecks directly:

- **An open, multi-application platform with software cost control:** as an on-site server connected directly to the sequencing machine and NAS, OMX-1 runs the full open analysis platform inside the local network — supporting a range of workflows from variant analysis (`nf-variants`) to other specialized tasks. The lab can add new assays without being locked in or paying per-test vendor software licences.
- **Close clinical customization for Vietnam and on-site support:** the system integrates local variant databases and exports Vietnamese reports in each unit's format. With Omicslab's technical team in Vietnam, OMX-1 receives periodic database updates and configuration tuning directly when the lab deploys a new application (Figure 1).

![nf-variants runs locally on OMX-1](./imgs/nf-variants-omx1.png)

*Figure 1 — `nf-variants` runs locally on OMX-1. Reads go from the sequencing machine to the local NAS, `nf-variants` produces the report on OMX-1, and the user opens the report in the platform interface from a laptop or desktop on the lab's local network.*

## Applying variant calling in clinical practice in Vietnam

A variant report is truly valuable only when it serves a clinical decision. A typical case is a couple who are both healthy and undergoing IVF for infertility, but have a relative with a genetic disease; they need recessive carrier screening for both partners to assess the risk to their child, and if both carry the disease gene, they can proactively choose PGT to select a healthy embryo.

Thalassemia is inherited in an autosomal recessive pattern. If both parents are carriers (heterozygous), each has one disease allele and one normal allele. For each pregnancy, the child has a 25% chance of inheriting both disease alleles (affected), a 50% chance of inheriting one disease allele (a carrier like the parents), and a 25% chance of inheriting both normal alleles. When both partners are carriers, PGT can help select an embryo that does not carry both disease alleles for transfer.

![Autosomal recessive inheritance](./imgs/autosomal-recessive-inheritance-niddk.jpg)

*Figure 2 — Autosomal recessive inheritance. When both parents are carriers, each pregnancy has a 25% chance of an affected child, a 50% chance of a carrier child, and a 25% chance of an unaffected non-carrier child. Source: National Institute of Diabetes and Digestive and Kidney Diseases, National Institutes of Health.*

In practice, variant calling starts with alignment: the patient's reads are mapped to the reference genome, and the bases at each position are compared. A single base that differs from the reference is a candidate SNP; if that change is known to cause disease, it becomes a pathogenic variant in the report.

![Reads aligned to the reference genome](./imgs/nf-variants-hbb-panel-gap.png)

*Figure 3 — How a variant is called from reads. The patient's reads (blue) are aligned to the reference genome; the grey track is a long-read set across the same region. A position where the reads differ from the reference is a candidate variant. The same view also shows where the coding-exon panel has no coverage.*

The PGT example also shows why an accurate variant call matters. For a couple at risk of a severe thalassemia pregnancy, the PGT laboratory needs the exact parental variants to design the embryo test. If one partner carries βIVS2-654 (HBB:c.316-197C>T), an intron 2 variant, a coding-exon panel may not read the position; the variant may be absent from the report, and the couple's risk may be underestimated. With whole-gene long-read HBB, the variant is called directly, and the report can provide the variant, zygosity and phase to the PGT laboratory.

The same applies to α-globin deletions: the PGT laboratory needs to know which deletion, the zygosity and the breakpoint to design the assay. The variant report brings this information together, in Vietnamese, so the clinician and the PGT laboratory read the same result.

The roles are distinct: the variant report is an input to the clinical decision; PGT is a separate IVF/PGT laboratory process that needs its own validation and genetic counselling. A variant report does not replace PGT, but if it misses the variant, the decision downstream is missing information too.

## nf-variants: thalassemia screening with long-read ONT

The report shows the variant, not just a coverage plot. In the example, HBB:c.316-197C>T (βIVS2-654) is reported as heterozygous and pathogenic.

A short-read coding-exon panel covers only the exons; at this intronic position, coverage is 0×. The long-read whole-gene HBB track covers the same position at 300× and reads the A allele directly. That is the difference the report captures: the short-read assay cannot cover the intron, while the long-read assay does.

| Metric | Short-read coding-exon panel | Long-read whole-gene HBB |
| --- | ---: | ---: |
| Coverage at HBB:c.316-197C>T | 0× | 300× |
| Allele | not read | A |

![Zoom at HBB c.316-197C>T: short reads stop before the variant](./imgs/nf-variants-hbb-ivs2-654.png)

*Figure 4 — Zoom at HBB:c.316-197C>T (βIVS2-654). The short-read coverage ends at the exon 3 boundary and is 0× at the variant; the long-read track spans intron 2.*

Noncoding HBB variants are not rare in Vietnam: HBB:c.-78A>G accounted for 57 alleles (2.56%) and HBB:c.316-197C>T for 18 alleles (0.81%) in 1,240 children in northern Vietnam (Nguyen et al., 2026). A 63-sample ONT cohort across HBA1, HBA2, HBB and G6PD reported 100% concordance with gap-PCR, allele-specific PCR and Sanger sequencing (Rujirachaivej et al., 2026). We have validated this workflow on the Thailand dataset, with results similar to the published cohort.

Classification is the next step. `nf-variants` uses the ACMG/AMP v2026.1 criteria, implemented in-house. The implementation is built to be comparable with Varsome, Franklin and Genebe; [the next post](/en/blogs) (coming soon) will present the classification workflow and the comparison. The clinical decision assistant keeps the Omicslab ACMG/AMP class and the ClinVar pathogenic level side by side, so when the two differ the clinician sees both and the evidence behind them rather than a single merged label.

:::info
**Evaluate nf-variants on your panel.** `nf-variants` is available for evaluation and deployment. [Contact us](/en/contact) to discuss the panel target, reference genome and validation set.
:::

## References

- Rujirachaivej P, Phermthong P, Rattanakoch P, Treeravatananon L, Saelee N, Chaweewattanaskul S, et al. Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing: genetic complexity and heterogeneity in Thailand. *PeerJ.* 2026;14:e21605. [doi:10.7717/peerj.21605](https://doi.org/10.7717/peerj.21605)
- Nguyen ND, Nguyen HT, Nguyen TC, Phi TNA, Nguyen TTH, Le TTH, et al. Subtype distribution and mutation spectrum of thalassemia in children under 10 years in Northern Vietnam. *Mediterranean Journal of Hematology and Infectious Diseases.* 2026;18(1):e2026002. [doi:10.4084/mjhid.2026.002](https://doi.org/10.4084/mjhid.2026.002)
- Xinh PT, Chuong HQ, Ha NTT, Tram HDB, Dong CV, Thanh LVH, et al. Spectrum of *HBB* gene mutations among 696 β-thalassemia patients and carriers in Southern Vietnam. *Molecular Biology Reports.* 2022;49(4):2601–2606. [doi:10.1007/s11033-021-07062-w](https://doi.org/10.1007/s11033-021-07062-w)
- Lam TT, Nguyen DT, Le QT, Nguyen DA, Hoang DTT, Nguyen HD, et al. Combined gap-polymerase chain reaction and targeted next-generation sequencing improve α- and β-thalassemia carrier screening in pregnant women in Vietnam. *Hemoglobin.* 2022;46(4):233–239. [doi:10.1080/03630269.2022.2096461](https://doi.org/10.1080/03630269.2022.2096461)
- Ngo TA, Ly TTH, Nguyen VH, Ngo DN, Nguyen TPM, Ngo TTN. A compound heterozygous *HBB*: c.79G>A associated with *HBB*: c.-78A>G mutation of the *HBB* gene leading to β-thalassemia intermedia in a Vietnamese patient: a case study. *American Journal of Biomedical Science & Research.* 2021;13(2):124–128. [doi:10.34297/AJBSR.2021.13.001842](https://doi.org/10.34297/AJBSR.2021.13.001842)

For the broader context on gap-PCR, NIPT and the limits of short-read thalassemia panels, see [Amplicon panels for thalassemia](/en/blogs/amplicon-panels).
