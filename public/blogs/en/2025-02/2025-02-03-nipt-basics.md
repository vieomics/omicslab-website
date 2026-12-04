---
slug: nipt-basics
title: "Cell-free DNA prenatal testing: what a blood sample can and cannot show"
description: "Non-invasive prenatal testing reads placental cell-free DNA fragments in maternal plasma to screen for common trisomies. This post describes how the test works, what reported performance looks like, and why a screen does not replace a diagnostic test."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/nipt-basics-cover.jpg
---

:::info
Non-invasive prenatal testing (NIPT) analyses small fragments of cell-free DNA circulating in maternal plasma, most of which come from the placenta. Sequencing these fragments allows a screening estimate for common chromosome conditions such as trisomy 21. In the studies reviewed here, the test performed well as a screen for the common trisomies, but it is not a diagnostic test, and reported accuracy depends on the population studied.
:::

## What the test measures

During pregnancy, placental trophoblast cells release DNA fragments into the maternal bloodstream. This cell-free DNA (cfDNA) is short, mostly under 200 base pairs, and is cleared within hours. A fraction of it — commonly reported around 10% of the cfDNA in maternal plasma, though the value varies between pregnancies — comes from the placenta and therefore mirrors the fetal genome. NIPT sequences thousands to millions of these fragments and compares the representation of chromosomes against the pattern expected for the maternal background.

![Chorionic villi with fetal vessels sit in the intervillous space filled with maternal blood; apoptotic trophoblasts release DNA fragments into the maternal circulation](./imgs/cffdna-placental-shedding.png)

*Figure 1 — The placental origin of the cfDNA measured by the test: chorionic villi (carrying fetal vessels) are bathed in maternal blood in the intervillous space, and apoptotic trophoblasts shed DNA fragments into the maternal circulation. The image was rendered from the original PDF at 150 dpi; no other changes were made. Source: Wikimedia Commons, [File:Cell free fetal DNA shedding into maternal bloodstream.pdf](https://commons.wikimedia.org/wiki/File:Cell_free_fetal_DNA_shedding_into_maternal_bloodstream.pdf); author Swils6, CC BY-SA 3.0.*

Early proof-of-principle studies in 2008 showed that massively parallel sequencing of maternal plasma could distinguish fetal trisomy 21 from euploid pregnancies (Fan et al., 2008). The fragment mixture also contains the mother's own DNA, so any maternal chromosomal abnormality, maternal copy-number variant, or cancer-related mosaicism can complicate the interpretation.

![Overview of a cfDNA prenatal test: the sample mixes fetal and maternal DNA; targets include chromosomal abnormalities, CNVs, microdeletions and SNPs; methods include massively parallel sequencing, selective sequencing and SNP analysis; the analysis is counting or genotyping](./imgs/nipt-samples-methods-analysis.png)

*Figure 2 — The steps of a cfDNA prenatal test as summarised by Carbone et al. (2021): the sample is a mixture of placental and maternal DNA, the targets range from whole-chromosome abnormalities to SNPs, massively parallel sequencing is one of several possible methods, and the data analysis reduces to counting or genotyping. Source: Wikimedia Commons, [File:Genes-12-00015-g001-550 (1).webp](https://commons.wikimedia.org/wiki/File:Genes-12-00015-g001-550_%281%29.webp); Carbone et al., *Genes* 2021 (MDPI), CC BY 4.0.*

## What it screens reasonably well

Sequencing-based screening has its strongest reported performance for trisomy 21 (Down syndrome), followed by trisomy 18 and trisomy 13. A large-scale validity study in China reported detection rates above 99% for trisomy 21 with a small false-positive rate (Chiu et al., 2011). In the FIRST TRIAL, a blinded comparison in the general pregnancy population, sequencing had higher sensitivity for trisomy 21 than standard first-trimester screening, but several sequencing-positive results were not confirmed by diagnostic testing (Bianchi et al., 2014).

Screening for sex chromosome aneuploidies and for placental copy-number variants is reported with lower positive predictive values than trisomy 21. Professional guidance accordingly describes cfDNA screening as an option for the common trisomies while noting the lower evidence base for the other targets (Gregg et al., 2016).

## Why a positive screen is not a diagnosis

Two properties of the test explain most discrepancies between screening and diagnostic results. First, the sequenced DNA is placental, not fetal, so confined placental mosaicism — a placenta with a chromosome mix that differs from the fetus — can produce a positive screen for a fetus that does not have the condition. Second, the positive predictive value depends on how common the condition is in the screened population; a screen with a very low false-positive rate still yields a moderate positive predictive value when the condition is rare.

For these reasons, a positive cfDNA screen is conventionally followed by a diagnostic procedure such as chorionic villus sampling or amniocentesis, which tests fetal cells directly. A negative screen does not exclude every chromosomal or genetic condition.

## Practical factors that affect the result

The placental cfDNA fraction influences how much information the test can extract. Reported low-fraction situations include early gestational age, high maternal body mass index, and some multiple pregnancies. Laboratories handle low fractions differently: some issue a no-call result, which is itself information worth discussing with a clinician. Test performance also depends on laboratory-specific validation, and what may be offered — and who may order and interpret the test — is governed by local regulation.

| Target | What cfDNA screening reports | Notes from the literature |
|---|---|---|
| Trisomy 21 | Highest reported sensitivity among the screened trisomies | Most evaluated target; positive screens still require diagnostic confirmation |
| Trisomy 18 | High reported sensitivity, lower than trisomy 21 | Rarer condition, so positive predictive value is lower |
| Trisomy 13 | High reported sensitivity in pooled analyses | Positive predictive value limited by low prevalence |
| Sex chromosome aneuploidies | Reported performance lower and more variable | Placental mosaicism and maternal findings can interfere |
| Other copy-number changes | Screening reported, evidence base thinner | Clinical use varies between laboratories and countries |

*Table 1 — Reported performance of cfDNA prenatal screening varies by target, and positive results in all rows require diagnostic confirmation.*

## Choosing what to use it for

cfDNA screening answers a population-level question: which pregnancies carry a higher probability of one of a small set of chromosome conditions. It does not read the fetal genome in full, and it does not replace diagnostic testing where a definite answer is needed. The advice that recurs across professional guidance is to discuss screening choices before testing, to treat a positive screen as a reason for diagnostic follow-up rather than a verdict, and to check that the laboratory's claims trace back to validation studies in a population similar to the one being screened.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Fan et al. (2008), *PNAS* — [doi:10.1073/pnas.0808319105](https://doi.org/10.1073/pnas.0808319105)
- Chiu et al. (2011), *BMJ* — [doi:10.1136/bmj.c7401](https://doi.org/10.1136/bmj.c7401)
- Bianchi et al. (2014), *New England Journal of Medicine* — [doi:10.1056/NEJMoa1311037](https://doi.org/10.1056/NEJMoa1311037)
- Gregg et al. (2016), *Genetics in Medicine* — [doi:10.1038/gim.2016.97](https://doi.org/10.1038/gim.2016.97)
