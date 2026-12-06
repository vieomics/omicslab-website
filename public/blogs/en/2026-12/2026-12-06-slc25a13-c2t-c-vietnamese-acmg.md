---
slug: slc25a13-c2t-c-vietnamese-acmg
title: "nf-variants ACMG/AMP v2026.1: SLC25A13 c.2T>C — Pathogenic or VUS?"
description: "SLC25A13 c.2T>C is classified as Pathogenic in one laboratory submission and as VUS by many international laboratories and by the in-house ACMG/AMP v2026.1 pipeline. This research note compares the two readings, examines the 5.45% KHV population frequency, and asks what a Vietnamese-specific specification would need to change."
tags: [product, clinical-genomics, variant-calling, article]
date: 2026-12-06T12:00:00+07:00
authors: [vieomics]
image: ./imgs/slc25a13-c2t-c-vietnamese-acmg-cover.png
citations:
  - https://doi.org/10.1038/gim.2015.30
  - https://doi.org/10.1371/journal.pone.0074544
  - https://doi.org/10.1007/s10545-012-9543-5
  - https://doi.org/10.1038/s10038-022-01112-2
  - https://doi.org/10.1002/humu.23626
  - https://www.ncbi.nlm.nih.gov/clinvar/variation/193371/
  - https://gnomad.broadinstitute.org/
  - https://doi.org/10.1038/nature15393
  - https://doi.org/10.1038/538161a
  - https://doi.org/10.1016/j.cell.2019.02.048
  - https://www.clinicalgenome.org/tools/clingen-variant-classification-guidance
---

:::info
**This is a research discussion, not an assessment of any laboratory's competence.** The same variant can be classified differently when the evidence base, the frequency source and the population of reference differ. The aim here is to make those differences visible, not to decide that one reading is right and another is wrong.

A variant is not classified in a vacuum. The same start-loss in **SLC25A13** — `c.2T>C (p.Met1_Phe34del)` — is called **Pathogenic** by Gene Solutions, but **VUS** by many international laboratories and by the in-house ACMG/AMP v2026.1 pipeline. The 1000 Genomes KHV population sample carries the alternate allele at **5.45% (11/202)**; if those individuals are healthy, that is a strong consideration against a fully penetrant Pathogenic model.

This article compares the two readings, explains the basis for the in-house VUS, and asks what a Vietnamese-specific specification would need to change — if the local data support it. It follows the general article [Beyond the ACMG/AMP framework](/en/blogs/acmg-amp-guideline-clinvar/), which describes the guideline itself.
:::

A Vietnamese infant presents with neonatal intrahepatic cholestasis. Sequencing finds `SLC25A13 c.2T>C`, a start-loss variant, together with the common `c.851_854del` on the other allele. The laboratory calls the variant **Pathogenic**. In ClinVar, 15 laboratories with criteria call the same variant **VUS**, one submission calls it Pathogenic and is flagged, and the aggregate is VUS. VarSome and Franklin return VUS; GeneBe returns Pathogenic; the in-house v2026.1 pipeline returns **VUS**.

The disagreement is not a simple error on one side. It is what happens when a **population-dependent** rule is applied with different population data. For a Vietnamese patient, that difference matters.

## 1. The evidence behind the Gene Solutions Pathogenic submission

### 1.1 The variant

`SLC25A13` causes citrin deficiency, an autosomal recessive disorder that includes neonatal intrahepatic cholestasis (NICCD) and adult-onset citrullinemia type II. `c.2T>C` changes the second base of the initiation codon. The predicted consequence is not a single amino-acid substitution: the transcript can use a downstream start codon, producing a protein that lacks the first 34 residues, `p.Met1_Phe34del` [Song et al., 2013](https://doi.org/10.1371/journal.pone.0074544).

This matters for the ACMG reading. A start-loss is a candidate for **PVS1** (loss of function), but PVS1 is not automatic: the ClinGen PVS1 decision tree asks whether a downstream in-frame start codon exists, whether the reading frame is preserved, and whether the truncated protein retains function [Abou Tayoun et al., 2018](https://doi.org/10.1002/humu.23626).

### 1.2 Functional evidence

Wongkittichote and colleagues tested the variant in a yeast AGC2 model. The `p.Met1?` mutant expressed the truncated `p.Met1_Phe34del` protein, and that protein was **not functional**: the truncation disrupted a calcium-binding EF-hand and the protein was mislocalised [Wongkittichote et al., 2013](https://doi.org/10.1007/s10545-012-9543-5). In ACMG terms, this is PS3-type evidence, with the caveat that it comes from a model organism.

### 1.3 Clinical and genetic evidence

In a cohort of 292 unrelated Vietnamese children with NICCD, `c.2T>C` was found in **4 patients**, all compound heterozygous with the common `c.851_854del` — that is, **in trans with a known pathogenic allele** — and all with a compatible NICCD phenotype [Nguyen et al., 2023](https://doi.org/10.1038/s10038-022-01112-2). The paper lists the variant among the 12 pathogenic SLC25A13 mutations, based on earlier reports.

The earlier report is Song et al. 2013, whose Table 3 lists `c.2T>C` as a **pathogenic SNP** with the protein effect `p.Met1_Phe34del`, citing the transcript work of Zhang et al. 2012 and the yeast assay of Wongkittichote et al.

### 1.4 What the ACMG/AMP rules say

If one accepts PVS1 (start-loss) and PS3 (functional), the 2015 combination rules lead directly to **Pathogenic**: one very strong criterion plus at least one strong criterion is sufficient for P [Richards et al., 2015](https://doi.org/10.1038/gim.2015.30). The in-trans observations (PM3) and the phenotype (PP4) add support but are not required for the P call once PVS1 and PS3 are accepted.

This is also what GeneBe reports: `PVS1, PS1_Moderate, PS3, BS2`, with a pathogenic score of 14 and a benign score of 4, net **10 → Pathogenic**.

The Pathogenic reading is therefore not an exotic interpretation. It is the expected output when the start-loss and the functional assay are accepted and the benign evidence is treated as a deduction rather than a veto. That makes the call understandable; it does not, by itself, settle whether the variant is fully penetrant in every population. The frequency question in section 2 is what keeps the classification open.

## 2. Why the pipeline and the international centers converge on VUS

### 2.1 The frequency changes the picture

The most notable observation is the 1000 Genomes data for the KHV population (Kinh, Ho Chi Minh City): 11 alternate alleles out of 202 examined, an allele frequency (AF) of 5.45%. This is a population sample of Kinh individuals in Ho Chi Minh City, not a patient cohort. Although the sample is limited (about 101 individuals), the result is still notable when compared with the East Asian frequency reported in gnomAD.

| Source | Allele frequency | Homozygotes |
| --- | --- | --- |
| gnomAD v4 exome, global | 0.020% (277/1,389,128) | 1 |
| gnomAD v4 genome, global | 0.058% (88/152,252) | 3 |
| gnomAD v4 exome, East Asian | 0.714% (244/34,170) | — |
| gnomAD v4 genome, East Asian | 1.63% (84/5,162) | — |
| 1000 Genomes, KHV (Kinh, HCMC) | 5.45% (11/202) | — |

For an autosomal recessive disease with a severe clinical presentation and high penetrance such as citrin deficiency, this allele frequency raises a substantial question about the variant's pathogenicity. In particular, the four homozygotes reported in gnomAD increase the need to reassess the hypothesis of complete loss of function. If the variant were truly a fully penetrant null, the presence of homozygotes in an unselected population would be difficult to explain. However, the absence of complete phenotype information does not allow these individuals to be assumed healthy.

Therefore, when population-specific allele-frequency thresholds are applied, the variant may meet the conditions for benign evidence such as BS1 or BS2, depending on the nature of the data and the criteria applied. This evidence conflicts with the existing pathogenic evidence, particularly PVS1 and PS3, leading to a possible classification of VUS rather than Pathogenic.

Results from independent sources show a similar trend: ClinVar records 15 submissions with criteria and a VUS conclusion, and one Pathogenic submission from Gene Solutions flagged by ClinGen with the comment "Outlier claim with insufficient supporting evidence". VarSome and Franklin also conclude VUS.

Overall, these data do not prove that the variant is benign, but they show a significant inconsistency between the pathogenic evidence and the population-frequency evidence. The VUS conclusion is therefore the more cautious interpretation until further functional, segregation and phenotype data resolve the conflict.

### 2.2 The international reading is defensible

It is important to say this plainly: the international VUS calls are not careless. They apply a conservative frequency threshold, they may discount a yeast functional assay, and they may treat the start-loss as a PVS1 strength that needs more support. Under a global frequency model, VUS is a reasonable output.

The disagreement is about **which population the frequency threshold describes**, and **whether a high local frequency can coexist with a pathogenic allele of reduced penetrance**. Those are empirical questions, not matters of guideline text.

The in-house v2026.1 pipeline returns **VUS**: it weighs the start-loss and functional data against the population frequency, and the two conflict. That is the pipeline’s single, consistent output, and it agrees with the ClinVar aggregate, VarSome and Franklin rather than with the Gene Solutions submission.

A Pathogenic output would require setting aside the population-frequency evidence and treating the start-loss as very strong on its own; the pipeline does not do that.

### 2.3 The same evidence, different classification rules

Variant-classification tools return different results for SLC25A13 c.2T>C:

| Tool / source | Call | Main basis |
| --- | --- | --- |
| ClinVar | VUS | 15 submissions with classification criteria |
| VarSome / Franklin | VUS | Integrated assessment of the evidence |
| GeneBe | Pathogenic | PVS1, PS1_Moderate, PS3 and BS2; net score |
| Omicslab v2026.1 | VUS | Pathogenic evidence and population frequency conflict |

The divergence does not necessarily arise because the tools use the same body of evidence and reach different conclusions. The data source, the input criteria and the rule for combining evidence can all affect the result.

In Omicslab, considering only PVS1, PS3, PM3, PM2 and PP4, the variant reaches 16 pathogenic points and is classified Pathogenic. When BS2 is added, the total benign evidence reaches the conflict threshold, and the result becomes VUS.

GeneBe, meanwhile, uses a net-scoring mechanism, so the result can still lean towards Pathogenic.

This suggests that variant classification depends not only on the amount of evidence but also on how it is interpreted and combined.

## 3. Why Vietnam needs ACMG/AMP criteria suited to the local population

### 3.1 Allele frequency depends on the population

The PM2, BS1 and BA1 criteria all use allele-frequency data, but they serve different purposes:

- **PM2:** supports pathogenicity when the variant is sufficiently rare.
- **BS1:** the frequency is higher than can be accepted for the disease under consideration.
- **BA1:** the frequency is high enough to provide strong evidence of benignity.

These thresholds need to be set from disease prevalence, inheritance mechanism, penetrance and clinical features. A global frequency should therefore not be assumed to represent a specific population accurately.

### 3.2 Vietnamese data remain limited

Although gnomAD has improved the diversity of genomic data, the imbalance in ancestral representation remains a recognised problem in genetics research (Popejoy & Fullerton, 2016; Sirugo et al., 2019).

For Vietnamese people, the KHV group in the 1000 Genomes Project is a notable reference source, but it covers only about 101 individuals.

The SLC25A13 c.2T>C case shows a substantial difference between data sources:

| Data source | Allele frequency |
| --- | ---: |
| gnomAD global | 0.02–0.06% |
| gnomAD East Asian | 0.7–1.6% |
| 1000 Genomes KHV | 5.45% (11/202) |

Using global frequency alone, the variant appears very rare. The East Asian and KHV data show that it is considerably more common.

This matters because a variant can be judged rarer than it is when the reference data do not represent the patient's population well.

### 3.3 Revisiting the SLC25A13 case

The c.2T>C variant has substantial evidence supporting pathogenicity: it lies at the translation start codon, has functional data, has been observed in trans with another pathogenic variant, and appears in NICCD patients.

However, the 5.45% frequency in the KHV group raises an important question about penetrance and disease mechanism.

gnomAD also reports 4 homozygotes. This is a signal that warrants further investigation, but these individuals cannot be assumed healthy, and this cannot automatically be treated as BS2 evidence without phenotype information.

One possibility to consider is that the variant only partially reduces protein function (a hypomorphic variant), or has lower penetrance than initially assumed.

Simply adjusting the frequency threshold to turn the result into Pathogenic or Benign is therefore not appropriate. The frequency data need to be compared with disease prevalence, phenotype and actual penetrance in the Vietnamese population.

With the current evidence, VUS is the cautious result from the Omicslab pipeline given the conflict between the evidence groups.

### 3.4 Directions for criteria suited to Vietnam

A variant-interpretation system suited to Vietnamese people should focus on several areas:

1. **Population data:** build an allele-frequency database from Vietnamese screening programmes and genomic studies.
2. **Classification thresholds:** define PM2, BS1 and BA1 thresholds from the epidemiological and genetic characteristics of each disease.
3. **Clinical data:** add phenotype, age of onset and penetrance information to assess variant significance more accurately.
4. **Interpretation rules:** standardise how evidence is combined and how conflicting pathogenic and benign evidence is handled.
5. **Expertise and data sharing:** build expert groups by disease or gene group, and contribute validated data to ClinVar and international databases.

The goal is not to replace ACMG/AMP but to make the international guideline specific using the genetic characteristics of Vietnamese people.

### 3.5 Not a claim that Vietnam is always right or the international reading always wrong

A local criteria set is only valuable when it is built on sufficiently large data with a transparent method. It cannot be assumed that a domestic result is more accurate than international tools.

At the same time, a classification label should not be treated as entirely independent of the reference population. When allele frequency is part of the evidence, the data source and ancestry can directly affect the result.

A variant report should therefore show the evidence, the frequency source and the remaining uncertainties, rather than only a final classification label.

## Conclusion

SLC25A13 c.2T>C has substantial evidence supporting pathogenicity, but the frequency data in East Asian populations and especially in KHV raise important questions about the variant's penetrance and functional impact.

Omicslab ACMG/AMP v2026.1 currently classifies this variant as VUS, consistent with ClinVar, VarSome and Franklin, but different from the Pathogenic results from GeneBe and the Gene Solutions submission.

VUS does not mean the variant is not pathogenic. It reflects that the current evidence is not sufficient to resolve the conflict between the possibility of pathogenicity and the population data.

This case shows that Vietnam needs more genomic and phenotype data from its own population in order to build more appropriate ACMG/AMP specifications.

**A good variant-classification system needs to understand not only how a variant affects the protein, but also how common it is and what it means in the patient population itself.**

:::info
**Data note.** Variant frequencies are from gnomAD v4 and the 1000 Genomes Project (accessed December 2026); ClinVar and tool outputs are a snapshot and change between releases. The Omicslab v2026.1 result is a snapshot and may change with updates. The functional assay is a yeast model; the KHV sample is small and is not a disease cohort; the gnomAD homozygotes have not been phenotyped. The current result is VUS, not a final classification; the article is not medical advice or a consensus classification.
:::
