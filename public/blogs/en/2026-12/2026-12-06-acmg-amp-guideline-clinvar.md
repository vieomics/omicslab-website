---
slug: acmg-amp-guideline-clinvar
title: "ACMG/AMP is a guideline, not a fixed framework: reading ClinVar in clinical practice"
description: "ACMG/AMP provides 28 criteria and five classification tiers, but it is not a deterministic algorithm. This article reviews how the guideline supports clinicians, where it stops, and what Gene Solutions' ClinVar submissions show in practice."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/acmg-amp-guideline-cover.png
citations:
  - https://doi.org/10.1038/gim.2015.30
  - https://doi.org/10.1016/j.ajhg.2016.03.024
  - https://doi.org/10.1038/gim.2017.14
  - https://doi.org/10.1002/humu.23645
  - https://doi.org/10.1002/humu.24152
  - https://doi.org/10.1155/2024/3043736
  - https://doi.org/10.1016/j.ajhg.2024.07.013
  - https://doi.org/10.1002/humu.23626
  - https://doi.org/10.1038/s10038-022-01112-2
  - https://www.ncbi.nlm.nih.gov/clinvar/variation/193371/
  - https://www.ncbi.nlm.nih.gov/clinvar/docs/review_status/
  - https://www.ncbi.nlm.nih.gov/clinvar/docs/review_guidelines/
  - https://www.ncbi.nlm.nih.gov/clinvar/submitters/508641
  - https://www.clinicalgenome.org/curation-activities/clingen-curation-of-clinvar
  - https://www.clinicalgenome.org/site/assets/files/3635/clingen_vcep_protocol_v12.pdf
  - https://www.clinicalgenome.org/tools/clingen-variant-classification-guidance
  - https://ftp.ncbi.nlm.nih.gov/pub/clinvar/tab_delimited/submission_summary.txt.gz
---

:::info
A gene report shows that the patient carries a variant — a difference from the reference genome. Carrying a variant does not mean the variant causes disease. To decide whether a variant can explain the patient's condition, the report compares it with databases (ClinVar and others), integrates prediction tools, and weighs the evidence under a common guideline. This article looks at two inputs in that process that are often read too strongly: the ACMG/AMP guideline and the ClinVar record.
:::

A clinician receives a report for a child with early-onset epilepsy. The conclusion reads `KCNQ2 c.1741C>T (p.Arg581Ter)`, classified as a *variant of uncertain significance* (VUS) under ACMG/AMP. The clinician opens ClinVar and finds the same variant with eight submissions calling it pathogenic, two submissions with no classification, and one calling it VUS — the VUS submission is the report's own laboratory.

So is the laboratory wrong, or is ClinVar right? The short answer is that the data are not sufficient to decide. Both are interpreting the same evidence under the same guideline, with different evidence and different weights. Understanding why that happens matters more than picking a side.

## 1. What ACMG/AMP is — and what it is not

### 1.1 A consensus document, not a body of law

In 2015, the American College of Medical Genetics and Genomics (ACMG) and the Association for Molecular Pathology (AMP) published a joint consensus recommendation for the interpretation of germline sequence variants [Richards et al., 2015](https://doi.org/10.1038/gim.2015.30). ACMG and AMP are professional societies, not degree-granting colleges: "College" in the ACMG name is used in the sense of a learned society.

It defines five classification tiers, 28 evidence criteria, and rules for combining criteria. It is the most widely used framework in the field, but it is a **consensus guideline**, not a legal standard or an algorithm that returns the same answer in every laboratory.

The five tiers:

| Tier | Practical meaning |
| --- | --- |
| Pathogenic (P) | Strong evidence for a causal role |
| Likely pathogenic (LP) | Evidence leans strongly toward pathogenicity, but is not sufficient for P |
| Uncertain significance (VUS) | Evidence is insufficient or conflicting |
| Likely benign (LB) | Evidence leans toward a benign role |
| Benign (B) | Strong evidence for a benign role |

![ACMG/AMP five-tier classification: from benign (green) to pathogenic (red)](./imgs/acmg-five-tier-bar.png)

*Figure 2 — The five ACMG/AMP tiers form a spectrum from benign (green) to pathogenic (red). VUS sits in the middle because the evidence is insufficient or conflicting; this is an evidence axis, not a measure of how ill the patient is.*

The 28 criteria are grouped for the pathogenic direction — PVS1 (very strong), PS1–PS4 (strong), PM1–PM6 (moderate), PP1–PP5 (supporting) — and for the benign direction: BA1 (stand-alone), BS1–BS4 (strong), BP1–BP7 (supporting). Each criterion describes a type of evidence: a nonsense variant in a gene where loss of function is the disease mechanism (PVS1), family segregation (PP1), population frequency (BA1/BS1/PM2), or in silico prediction (PP3/BP4), among others.

The combining rules in the original paper can be summarised as:

- **Pathogenic**: one PVS plus at least one PS; or at least two PS; or one PS plus at least three PM; or one PS plus two PM plus at least two PP; or one PS plus at least four PP.
- **Likely pathogenic**: one PVS plus one PM; or one PS plus one or two PM; or one PS plus at least two PP; or at least three PM; or two PM plus at least two PP; or one PM plus at least four PP.
- **Benign**: BA1 alone, or at least two BS.
- **Likely benign**: one BS plus one BP, or at least two BP.

These rules are the part most often read as fixed. They are a framework for weighing evidence, not a formula that guarantees correctness. The same criterion can be applied with different confidence depending on the gene, the disease, the population, and the available data.

### 1.2 Why the guideline needs gene-specific specification

The 2015 document was written to apply across all genes, so its criteria had to remain general. That is precisely why ClinGen, a resource funded by the U.S. National Institutes of Health (NIH), convened Variant Curation Expert Panels (VCEPs) to write specifications for individual genes or disease groups.

The adjustments are substantial:

- For **TP53**, the VCEP excluded 9 of the 28 criteria as inapplicable or redundant and modified the remaining 19. In pilot testing, the proportion of VUS fell from 28% to 12% [Fortuno et al., 2021](https://doi.org/10.1002/humu.24152).
- For **ENG** and **ACVRL1** (hereditary haemorrhagic telangiectasia), the VCEP found 8 criteria inapplicable or already recommended for removal, left 2 unchanged, modified 18, and added two new combining rules [DeMille et al., 2024](https://doi.org/10.1155/2024/3043736).
- For **BRCA1/BRCA2**, the ENIGMA panel found 13 criteria inapplicable or overlapping, extended or repurposed 8, and calibrated the weight of every remaining code. In a pilot, this resolved 11 of 13 VUS or conflicting variants [ENIGMA VCEP, 2024](https://doi.org/10.1016/j.ajhg.2024.07.013).

At the general level, ClinGen has also revised recommendations: PM2 was downgraded from moderate to supporting (PM2_Supporting), and PP5 and BP6 — two criteria based on "reputable sources" — are recommended for disuse. Splicing, PS3/BS3 and PP3/BP4 have their own calibration guidance. An update to the 2015 guideline is in progress under a joint ACMG/AMP/CAP/ClinGen working group, as noted in version 12 of the VCEP protocol [ClinGen, 2025](https://www.clinicalgenome.org/site/assets/files/3635/clingen_vcep_protocol_v12.pdf).

These numbers make a simple point: if the 2015 guideline were a fixed mould, dozens of VCEPs would not need to revise dozens of criteria for individual genes. Specification is a normal part of the method, not an exception.

:::info
For Vietnam, developing local specifications for gene–disease pairs — based on Vietnamese population data and local clinical practice — is worth considering. International guidelines such as ACMG/AMP are designed for general use; when applied unchanged to a population with a different genetic architecture, disease spectrum and data availability, some criteria may need adjustment. This does not diminish the original guideline, but it could make reports more relevant to Vietnamese patients, reduce the number of VUS and better support clinical decisions. It is a methodological proposal, not a claim that the current guideline is unusable.
:::

### 1.3 "Anyone can define it" — but where does trust come from?

Any laboratory can build its own standard operating procedure on top of ACMG/AMP, choose how to apply the criteria, and submit results to ClinVar. That is how the system is designed to work: a shared language, many users, shared data.

But "uses ACMG/AMP" does not mean "equally reliable". The community has two mechanisms to distinguish:

1. **Review status** in ClinVar, expressed as stars for each submission and for the aggregate record.
2. **Expert panels** and **practice guidelines**, which take precedence over a single submission.

In other words, ACMG/AMP provides vocabulary and an evidence framework; it does not certify the user. Whether a submission deserves trust depends on the evidence, the level of review, and community agreement — not on whether the submission mentions ACMG/AMP.

### 1.4 Same variant, same guideline, different conclusions

This is not hypothetical. In a study across nine laboratories in the CSER consortium, the same set of variants was classified independently. Initial cross-laboratory concordance was about 34%; after discussion and detailed review of the ACMG/AMP criteria, it rose to about 71% [Amendola et al., 2016](https://doi.org/10.1016/j.ajhg.2016.03.024). Notably, applying the guideline did not by itself produce agreement; comparing differences and having a common framework for discussion did.

A second study analysed 6,169 variants submitted by at least two of four large laboratories to ClinVar: 88.3% were initially concordant. Of 724 discordant variants, 242 were reassessed; 87.2% of those were resolved after sharing internal data and reapplying the criteria. About 12.8% remained discordant, and the recorded cause was differences in applying the ACMG/AMP guideline itself [Harrison et al., 2017](https://doi.org/10.1038/gim.2017.14).

These studies do not show that ACMG/AMP is "bad". They show something else: the guideline is a language for resolving disagreement, not a machine that eliminates it. When evidence is incomplete or weights differ, disagreement is an expected outcome.

![ACMG/AMP is a guideline; ClinVar is a repository of submissions with confidence levels](./imgs/acmg-amp-guideline-cover.png)

*Figure 1 — ACMG/AMP provides the evidence framework and five tiers; ClinVar adds a review status to each submission. The two are complementary, but they do not replace clinical assessment.*

## 2. How it supports clinical decisions — and where it stops

### 2.1 The practical value: a shared language for reports

In practice, the greatest value of ACMG/AMP is not the P/LP/VUS label. It is that the framework forces a report to answer specific questions:

- Which variant, on which transcript, with which nucleotide and protein change?
- What is the zygosity (heterozygous, homozygous, compound heterozygous)?
- Does the gene and associated disease fit the patient's phenotype?
- Which criteria were applied, with which evidence?
- What data are missing, and could the conclusion change with more evidence?
- What is the recommended next step: additional testing, family screening, surveillance, or no action?

A report that answers these six questions is more useful than one that says only "Pathogenic" or "VUS". ACMG/AMP gives clinicians, laboratories and expert panels a shared vocabulary for discussing evidence.

### 2.2 A variant classification is not a patient diagnosis

This is the most important stopping point. ACMG/AMP classifies **variants**, not **patients**. Many factors that shape a clinical decision sit outside the 28 criteria:

- Penetrance and expressivity of the disease.
- Age of onset and the patient's detailed phenotype.
- Family history and segregation.
- Other variants in the same gene, variants in other genes, or copy-number variants.
- Polygenic, environmental and lifestyle factors.
- Available surveillance, intervention and treatment.

Therefore:

- **VUS does not mean no pathogenic variant is present.** It means the current evidence is insufficient to place the variant in P/LP or B/LB.
- **P/LP does not mean the patient will certainly develop the disease.** It is a conclusion about the variant's role in a gene–disease context, and it must be read alongside phenotype and history.
- **B/LB does not mean no risk.** It is a conclusion about benign evidence for that variant in a specific disease context.

One common confusion: the ACMG secondary findings list (for example the SF v3.x updates) is a separate document about which genes to report incidentally during sequencing. It is not the 2015 variant interpretation guideline. The two documents answer different questions.

### 2.3 Reading ClinVar correctly: an archive, not an oracle

:::info
**Who are NIH and NCBI?** The NIH (National Institutes of Health) is the U.S. federal biomedical research agency; ClinGen is an NIH-funded programme. The NCBI (National Center for Biotechnology Information) is part of the U.S. National Library of Medicine (NLM), which sits within the NIH; NCBI builds and runs public databases such as ClinVar, PubMed and GenBank. These are public data infrastructures, not clinical adjudicators: a record being in ClinVar does not mean the NIH or NCBI endorses its classification.
:::

ClinVar is a public archive of submissions about the relationship between variants and disease. NCBI does not read the entire literature to build the content, and it does not issue clinical conclusions on behalf of the clinician. Each record is an opinion with supporting evidence, submitted by an organisation.

ClinVar assigns a **review status** to each submission and to the aggregate record:

| Stars | Status | Practical meaning |
| --- | --- | --- |
| ★★★★ | Practice guideline | A submission from a practice guideline |
| ★★★ | Reviewed by expert panel | A submission from an expert panel |
| ★★ | Multiple submitters, no conflicts | Multiple submissions with criteria that agree (aggregate only) |
| ★ | Single submitter, criteria provided | One submission with criteria, or an aggregate with conflicts |
| ☆ | No assertion criteria provided | A classification without criteria |
| ☆ | Flagged submission | A submission that is flagged and does not contribute to the aggregate |

A one-star "criteria provided, single submitter" record is not equivalent to a three-star expert-panel record, even if both display "Pathogenic". When a submission is **flagged**, it remains visible so readers can see the evidence, but it does not count toward the aggregate classification. ClinGen lists common reasons: older submissions missing recent evidence, an outlier conclusion that conflicts with most others without supporting evidence, a record that appears to have been superseded by a newer submission, or a classification made for a condition that is not the gene's primary disease [ClinGen](https://www.clinicalgenome.org/curation-activities/clingen-curation-of-clinvar).

A practical checklist for reading a ClinVar record:

1. **Review status** and the number of independent submissions.
2. The **condition** being classified: does it match the patient?
3. The **last evaluated date** and the history of reclassification.
4. The **criteria and evidence**, when provided.
5. Whether an **expert panel or practice guideline** exists for that gene–disease pair.
6. The **conflicting submissions** below the summary, and why they disagree.

These six steps do not replace professional judgement, but they prevent a single record from becoming a firm conclusion.

### 2.4 A note on the Vietnamese context

Factors such as consanguinity, founder variants in some populations, and phenotype fit can change how evidence is interpreted. However, it is unwise to generalise from a few local observations to an entire population without adequate frequency data. For rare variants, the lack of Vietnamese population data can increase the number of VUS; that is a data limitation, not evidence that the variant is benign.

## 3. Gene Solutions in ClinVar — a case study

### 3.1 The submitter and the scope of the data

In ClinVar, the submitter **"Genesolutions, Medical Genetics Institutes, Ho Chi Minh City, Vietnam"** (GS-MGI, organisation ID 508641) is one of the Vietnamese submitters with the largest number of submissions in the group observed here. The submitter page records "ACMG Guidelines, 2015" as the assertion criteria and "clinical testing" as the collection method [ClinVar submitter 508641](https://www.ncbi.nlm.nih.gov/clinvar/submitters/508641).

We compiled the figures from ClinVar's `submission_summary.txt` (release dated 29 November 2026) and cross-checked them against the VCV summaries. At that point, GS-MGI had **437 submissions**, corresponding to 437 variant records:

| Group | Count |
| --- | --- |
| Total submissions | 437 |
| Pathogenic | 168 |
| Likely pathogenic | 113 |
| Uncertain significance | 155 |
| Drug response | 1 |
| Criteria provided, single submitter | 428 |
| Flagged submissions | 6 |
| No assertion criteria | 3 |
| Not contributing to the aggregate | 17 |
| In records with conflicting classifications | 86 |

The absence of Benign/Likely benign submissions may reflect the clinical testing context: a laboratory usually reports variants observed in patients, so pathogenic or uncertain variants are over-represented relative to a population screening study. That is a reasonable hypothesis, not a judgement about quality.

For a rough comparison: when submitter names containing "Vietnam", "Việt Nam" or the names of several Vietnamese institutions were filtered in the same file, the largest count was 437 for GS-MGI; the other names in that filtered sample had 17, 1 and 1 submissions. This filter does not cover every Vietnamese laboratory, because submitter names do not always contain a place name, so it is a signal of presence — not a ranking.

### 3.2 Mostly concordant, with a meaningful minority of conflicts

Comparing GS-MGI's classifications with ClinVar's aggregate, most submissions match: 92 P submissions match P, 55 LP match LP, and 115 VUS match VUS; a further 53 P and 25 LP fall into the P/LP aggregate. That is a substantial level of agreement.

The notable part is the conflict group: **86 variants** (about 20% of submissions) sit in records that ClinVar aggregates as "Conflicting classifications of pathogenicity". This includes 33 LP submissions, 30 VUS, 19 P, and 4 mixed cases. In other words, a non-trivial share of the submissions from a high-volume laboratory still falls in the community's area of disagreement.

In the 11 records with an expert panel, eight GS-MGI submissions were in the same direction as the panel (P or LP); three differed.

### 3.3 One example: SLC25A13 c.2T>C (p.Met1Thr)

There are cases where a laboratory's internal conclusion differs from ClinVar's aggregate. One example is `SLC25A13 c.2T>C (p.Met1Thr)`, a start-codon variant in the gene for citrin deficiency (autosomal recessive).

| Variant | Gene | GS-MGI | Other submissions | ClinVar aggregate |
| --- | --- | --- | --- | --- |
| `c.2T>C (p.Met1Thr)` | SLC25A13 | Pathogenic (flagged, `SCV002546531.3`) | 16 VUS submissions (15 with criteria) | VUS |

GS-MGI calls this variant **Pathogenic** in submission `SCV002546531.3`, co-submitted with the Hepatology Department, National Children's Hospital. The conclusion cites a Vietnamese paediatric cohort study in which c.2T>C (p.M1T) was found in 4 of 292 infants with neonatal intrahepatic cholestasis, all compound heterozygous with the common c.851_854del; the paper lists it among 12 pathogenic SLC25A13 mutations, based on previous reports [Nguyen et al., 2023](https://doi.org/10.1038/s10038-022-01112-2). The paper does not state ACMG criteria codes for c.2T>C and provides no functional or RNA assay for this variant. The reasoning is understandable: it is a start-loss variant, and loss of function is the mechanism of citrin deficiency, so PVS1 is the first criterion to consider. In addition, the variant is rare in the population (PM2), may be in trans with another SLC25A13 variant (PM3), and in silico tools may support a damaging effect (PP3). Depending on the accompanying evidence, a laboratory could reach P or LP.

But the other 16 submissions — 15 of them with criteria, from large laboratories — all call it **VUS**. The missing piece may be functional evidence: the paper shows the variant in trans with a pathogenic allele and a compatible phenotype, but does not demonstrate that the start-loss actually abolishes citrin function. Why? PVS1 for a start-loss variant is not an automatic rule [Abou Tayoun et al., 2018](https://doi.org/10.1002/humu.23626). One has to check whether a downstream in-frame start codon exists, whether the reading frame is preserved, and whether the truncated protein retains function. If the transcript can still produce a partial protein, or if phase (in trans with a pathogenic variant) is not established, the evidence may not be sufficient to move past VUS. This is where a general guideline needs gene–disease specification, and why laboratories can reach different conclusions from the same criteria set.

In ClinVar, submission `SCV002546531.3` is **flagged** and does not contribute to the aggregate. The reason recorded by ClinGen on the record is **"Outlier claim with insufficient supporting evidence"**. On the VCV page, flagged submissions sit outside the main table, under "not contributing to aggregate classification" (or behind a "Show all submissions" filter); search for `SCV002546531.3` to find it. The aggregate is therefore VUS — not because the 15 other laboratories are certainly right, but because that is the level of evidence the community accepts at this point.

This illustrates the article's argument directly: a Pathogenic conclusion in an internal report may have a technical rationale, but it does not automatically become a community-accepted conclusion. When reading ClinVar, look at the review status, the number of independent submissions and the nature of the evidence, not only the classification label. The reverse also occurs: some variants GS-MGI calls VUS are called Pathogenic by an expert panel; the common point is that the conclusion depends on the evidence and the level of review, not merely on whether ACMG/AMP was applied.

### 3.4 The lesson: volume does not replace confidence

A total of 437 submissions shows a significant investment and presence in the public database. But submission volume is not a measure of correctness. In ClinVar, the closest available proxy for confidence is the **review status**: a single submission with criteria gets one star; multiple concordant submissions get two; an expert panel gets three; a practice guideline gets four.

This is not unique to Gene Solutions. Many laboratories worldwide also submit one-star records; conflict is a structural feature of a field where evidence is incomplete and interpretation varies. The article uses GS-MGI's data because it is one of the Vietnamese submitters with the most records, and because the public data are sufficient to illustrate the mechanism — not to single out one company.

To reduce VUS and conflict, the community's established directions include: gene–disease-specific criteria, sharing internal evidence between laboratories, bringing important genes to expert panels, updating submissions when new data appear, and — on the reader's side — always checking the review status rather than reading only the classification label.

## A short conclusion

ACMG/AMP is a consensus guideline, not a fixed framework. It provides five tiers, 28 criteria and a shared language for discussing evidence; it does not guarantee that two laboratories reach the same conclusion, and it does not replace clinical assessment.

ClinVar is an archive of submissions with confidence labels, not an adjudicating authority. A one-star "Pathogenic" record and a three-star "Pathogenic" record are not the same level of confidence. Reading ClinVar without the review status, the condition and the conflicting submissions is reading only half of the information.

For a clinician, the useful question is not "What does ClinVar say?" but "What evidence does this record rest on, who reviewed it, does it fit this patient, and what could change the conclusion?". For a laboratory, the same question applies to its own report. A classification is an argument about evidence, not a verdict about a patient.

:::info
**Data note.** The figures in this article were compiled from ClinVar's `submission_summary.txt` (release dated 29 November 2026) and submitter page 508641. Counts change between releases. Filtering submitters by name is illustrative only and is not a complete ranking. This article is not medical advice.
:::
