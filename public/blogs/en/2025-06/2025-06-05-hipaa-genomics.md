---
slug: hipaa-genomics
title: "HIPAA and genomic data: when the privacy rule applies"
description: "HIPAA's Privacy Rule protects health information held by covered entities, and genetic information falls inside that definition. This post explains which organisations the rule reaches, how sequencing data becomes protected health information, how de-identification works for genomic datasets, and where HIPAA's coverage stops."
tags: [data-governance, hipaa, article]
authors: [vieomics]
image: ./imgs/hipaa-genomics-cover.jpg
---

:::info
HIPAA is often invoked for anything medical, but the Privacy Rule has a specific shape: it protects individually identifiable health information when it is held by covered entities and their business associates. Genetic information sits inside that definition, and since the 2013 modifications it is treated as health information under the rule. This post reviews who the rule reaches, how it applies to sequencing data, what de-identification requires for genome-scale datasets, and — just as important — what HIPAA does not cover. It is a technical overview and not legal advice.
:::

## Who the rule reaches

The Privacy Rule applies to covered entities — health plans, health care clearinghouses and health care providers that transmit health information electronically in connection with covered transactions — and to business associates that handle protected health information on their behalf [1]. That scope decides a lot in genomics: a clinical laboratory reporting results to a hospital processes PHI; a research consortium at a university whose sequencing core works for the covered entity may act as a business associate; a direct-to-consumer sequencing company outside a covered-entity relationship generally is not regulated by the Privacy Rule, though other laws and contracts will apply. Knowing which role applies to a dataset is the first step, because it determines which obligations exist at all.

## Genetic information as health information

The Privacy Rule protects individually identifiable health information, and genetic information is included: the definition of health information explicitly covers genetic information about an individual and, in many respects, about family members, whose relatedness makes one person's data informative about relatives [1]. This family linkage matters in two directions — data about a proband reveals facts about relatives who did not provide a sample, and permission to use a dataset may not extend to re-contacting or re-analysing for purposes the consent did not cover.

For research uses, the rule provides recognised pathways: authorisation from the individual, an institutional review board or privacy board waiver, or use of de-identified data, which falls outside the rule [1]. Genome-scale data regularly needs all three in different parts of the same study.

## De-identification of genomic data

Two routes exist for de-identification: the Safe Harbor, which removes eighteen specified identifier types, and Expert Determination, in which a qualified statistician concludes that the risk of identification is very small given accepted scientific and technological methods [1,2]. Neither route was designed with genomes in mind. The Safe Harbor list addresses names, dates, geography, device and account identifiers — none of which removes the intrinsic identifiability of the sequence itself, as shown by studies in which an individual's presence in a genome-wide dataset was detected from summary statistics alone [3]. Expert Determination is therefore the route most often discussed for genomic data, and it is dataset-specific: the expert evaluates the data as released, including metadata, cohort size and access controls.

HIPAA's own guidance acknowledges the point: the de-identification methods address identifiers held in the record, and organisations are expected to consider re-identification risk in light of what is known about the data [2].

## Where HIPAA stops

| Question | Privacy Rule position | Practical note for genomics |
|---|---|---|
| Who is regulated? | Covered entities and business associates | DTC sequencing and research-only data without a covered entity usually lie outside the rule |
| Is genetic information PHI? | Yes, when individually identifiable health information held by covered entities | Sample-coded clinical sequencing data is PHI |
| Can research use proceed? | Authorisation, IRB/privacy board waiver, or de-identification | Genome studies often combine all three pathways |
| Does de-identification remove the sequence? | No — the 18 identifiers, or expert assessment, address the record | Sequence intrinsic identifiability is handled by expert determination, not Safe Harbor |
| What about discrimination? | HIPAA is not an anti-discrimination law | Employment and insurance discrimination are addressed separately by GINA [4] |

*Table 1 — How the HIPAA Privacy Rule maps onto genomic data, and the boundary cases that come up in sequencing projects.*

:::info
**Handling sensitive genomic data?** Omicslab supports private and self-hosted deployments. [Contact us](/contact) to discuss scope.
:::

## References

- US Department of Health and Human Services (2013). Standards for Privacy of Individually Identifiable Health Information, 45 CFR Parts 160 and 164. [eCFR](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)
- US Department of Health and Human Services (2012). Guidance Regarding Methods for De-identification of Protected Health Information in Accordance with the HIPAA Privacy Rule. [hhs.gov](https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html)
- Homer N, Szelinger S, Redman M, et al. (2008). Resolving individuals contributing trace amounts of DNA to highly complex mixtures of high-throughput sequencing data. *PLoS Genetics*, 4(3), e1000167. [doi:10.1371/journal.pgen.1000167](https://doi.org/10.1371/journal.pgen.1000167)
- US Congress (2008). Genetic Information Nondiscrimination Act of 2008, Public Law 110-233. [congress.gov](https://www.congress.gov/bill/110th-congress/house-bill/493)

- Cover image: [Staff review patient records at the 3rd Field Hospital](https://commons.wikimedia.org/wiki/File:Staff_review_patient_records_at_the_3rd_Field_Hospital.jpg) — SP4 A Hill, U.S. Army, Wikimedia Commons, Public domain
