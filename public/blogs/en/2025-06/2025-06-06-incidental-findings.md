---
slug: incidental-findings
title: "Incidental findings in genomic testing: what sequencing can reveal without asking"
description: "Genome and exome sequencing can uncover pathogenic variants in genes the test never targeted. This post explains what incidental and secondary findings are, how the ACMG recommendations treat the subset returned to patients, and which questions a laboratory or study has to answer before sequencing starts."
tags: [data-governance, incidental-findings, article]
authors: [vieomics]
image: ./imgs/incidental-findings-cover.jpg
---

:::info
A sequencing test ordered to answer one question does not only answer that question. Whole-exome and whole-genome sequencing cover thousands of genes, and in a minority of analyses they reveal pathogenic variants in genes unrelated to the indication — a risk of breast cancer in a child sequenced for a metabolic disorder, an aortopathy gene in a cardiology panel. These results arrive whether or not anyone asked for them, which is what makes them a governance question as much as a clinical one. This post reviews the terminology, the ACMG recommendations for secondary findings, and the decisions a laboratory or research team has to make up front. Nothing here is legal or clinical advice for a specific case.
:::

## Terminology: incidental versus secondary

The literature uses two overlapping terms. "Incidental finding" describes a result outside the original intent of the test; the term was carried over from radiology and keeps its descriptive sense. "Secondary finding" is the narrower term adopted by the American College of Medical Genetics and Genomics (ACMG) for variants deliberately looked for and reported from a defined gene list, independent of the indication that prompted sequencing [1]. The distinction is practical: incidental findings are found while looking at something else, secondary findings are sought on purpose — and the second is far easier to standardise.

## The ACMG list and its history

The ACMG recommendations began in 2013 with a list of 56 genes whose pathogenic variants were considered sufficiently actionable to warrant offering return to patients undergoing clinical exome or genome sequencing [1]. The list has been revised periodically: version 2.0 in 2017 grew to 59 genes, version 3.0 in 2021 to 81 genes, and the current version 3.2 (2023) retains 81 genes with updated variant interpretation and phenotypic specifications [2,3]. The framework's central choice has stayed stable across revisions: return of pathogenic and expected pathogenic variants in this gene subset is recommended for adult patients, regardless of the initial reason for sequencing, while genes whose findings have onset only in childhood are excluded from routine reporting in minors.

That is a recommendation about what a clinical laboratory may offer, not a mandate: implementation differs across laboratories, countries and health systems, and the recommendations themselves state that patient choice is part of the process. Several professional bodies, including the European Society of Human Genetics, have taken more restrictive positions on searching for secondary findings, which is worth noting when results are produced for studies that span jurisdictions.

## What this means for a sequencing project

| Version (year) | Genes | Notable change |
|---|---|---|
| v1.0 (2013) | 56 | Original list; return recommended for pathogenic variants, opt-in at ordering |
| v2.0 (2017) | 59 | Added genes; clarified reporting of pharmacogenomic results |
| v3.0 (2021) | 81 | Expanded list; clarified pediatric applicability |
| v3.2 (2023) | 81 | Updated interpretations; refines evidence criteria per gene |

*Table 1 — Revisions of the ACMG secondary findings gene list [1,2,3]. Laboratory policies differ in whether they follow the list, and the list applies to clinical sequencing; research settings usually handle secondary findings through consent and governance instead.*

For a study or clinical laboratory, the consequential decisions come before the first sample is sequenced: whether variants outside the targeted genes will be analysed at all, which gene set applies, whether participants or patients can opt out, who validates and confirms the finding, and how a reportable result reaches the right person. In research the answers usually live in the consent form and the data-management plan; in the clinic, in the ordering form and the laboratory's reporting policy. Where either is silent, incidental findings surface anyway, and the absence of a policy becomes the policy.

:::info
**Handling sensitive genomic data?** Omicslab supports private and self-hosted deployments. [Contact us](/contact) to discuss scope.
:::

## References

- Green RC, Berg JS, Grody WW, et al. (2013). ACMG recommendations for reporting of incidental findings in clinical exome and genome sequencing. *Genetics in Medicine*, 15(7), 565–574. [doi:10.1038/gim.2013.73](https://doi.org/10.1038/gim.2013.73)
- Kalia SS, Adelman L, Bale SJ, et al. (2017). Recommendations for reporting of secondary findings in clinical exome and genome sequencing, 2016 update (ACMG SF v2.0): a policy statement of the American College of Medical Genetics and Genomics. *Genetics in Medicine*, 19(2), 249–255. [doi:10.1038/gim.2016.190](https://doi.org/10.1038/gim.2016.190)
- Miller DT, Lee K, Abul-Husn NS, et al. (2023). ACMG SF v3.2 update: recommendations for reporting secondary findings in clinical exome and genome sequencing. *Genetics in Medicine*, 25(8), 100866. [doi:10.1016/j.gim.2023.100866](https://doi.org/10.1016/j.gim.2023.100866)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Cover image: [NHGRI human male karyotype](https://commons.wikimedia.org/wiki/File:NHGRI_human_male_karyotype.png) — National Human Genome Research Institute, Wikimedia Commons, Public domain
