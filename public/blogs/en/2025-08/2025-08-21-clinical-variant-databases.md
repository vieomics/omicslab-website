---
slug: clinical-variant-databases
title: "ClinVar, dbSNP, COSMIC, gnomAD: which variant database answers which question"
description: "Four databases, four different questions: clinical assertions, variant identity, somatic observations and population frequency. Using the wrong one is a common source of misinterpretation."
tags: [variant-calling, article]
authors: [vieomics]
image: ./imgs/clinical-variant-databases-cover.jpg
citations:
  - "https://doi.org/10.1093/nar/gkx1153"
  - "https://doi.org/10.1093/nar/gkaa1043"
  - "https://doi.org/10.1038/s41586-020-2308-7"
  - "https://doi.org/10.1038/gim.2015.30"
---

:::info
A variant database is not a verdict. ClinVar collects clinical assertions, dbSNP records that a variant exists, COSMIC collects somatic observations and gnomAD measures population frequency. Each answers a different question, and mixing them is how a benign polymorphism becomes an incident.
:::

## The four questions

| Database | Question it answers | What it does not tell you |
|---|---|---|
| dbSNP | Has this variant been observed and assigned an ID? | Whether it causes disease |
| ClinVar | Have laboratories submitted a clinical interpretation? | Whether that interpretation is correct or current for your patient |
| gnomAD | How common is the allele in large populations? | Whether it is pathogenic in a rare-disease context |
| COSMIC | Has it been seen in tumours? | Whether it is driver or passenger in your sample |

*Table 1 — What each variant database answers, and what it does not.*

## How to read them together

A germline interpretation usually starts with frequency: an allele that is common in the population is unlikely to explain a rare Mendelian disease. Frequency is then combined with consequence, segregation and clinical assertions. ACMG/AMP defines the evidence categories and the combination rules [4]; the databases supply evidence for a few of those categories, not the classification itself.

For somatic work the order changes. Tumour-only data cannot distinguish germline from somatic without a matched normal, and COSMIC provides context rather than proof. A variant absent from a population database is not automatically somatic.

## Practical rules

- **Pin versions.** "ClinVar says" without a release date is not reproducible. Record the version, the date and the query.
- **Keep the assertion and its review status.** A one-star submission and an expert-panel review are not equivalent evidence.
- **Do not turn absence into evidence.** No record in a database often means "not reported", not "not pathogenic".
- **Separate the annotation from the decision.** Annotate with a pipeline, then classify with a documented process and a named reviewer.
- **Report the reference build.** A coordinate without a genome build is ambiguous.

Databases change weekly. A pipeline that annotates once and never re-annotates will drift from current evidence, which is why annotation is usually rerun when a report is reissued.

## On the platform

Annotation against these databases is routinely run through `nf-core/sarek` with VEP or snpEff, keeping the database versions in the run manifest ([nf-co.re/sarek](https://nf-co.re/sarek)).

:::info
**Building an interpretation workflow?** Omicslab runs annotation and review-ready reporting on private cohorts. [Contact us](/contact) to discuss the process.
:::

`nf-variants` is the Omicslab production pipeline that combines calling with ACMG/AMP annotation and classification, across normal, tumour, tumour-only and FFPE samples. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

1. Landrum MJ, Lee JM, Benson M, et al. (2018). ClinVar: improving access to variant interpretations and supporting evidence. *Nucleic Acids Research* 46:D1062–D1067. [doi:10.1093/nar/gkx1153](https://doi.org/10.1093/nar/gkx1153)
2. Tate JG, Bamford S, Jubb HC, et al. (2019). COSMIC: the Catalogue Of Somatic Mutations In Cancer. *Nucleic Acids Research* 47:D941–D947. [doi:10.1093/nar/gky1015](https://doi.org/10.1093/nar/gky1015)
3. Karczewski KJ, Francioli LC, Tiao G, et al. (2020). The mutational constraint spectrum quantified from variation in 141,456 humans. *Nature* 581:434–443. [doi:10.1038/s41586-020-2308-7](https://doi.org/10.1038/s41586-020-2308-7)
4. Richards S, Aziz N, Bale S, et al. (2015). Standards and guidelines for the interpretation of sequence variants. *Genetics in Medicine* 17:405–424. [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
