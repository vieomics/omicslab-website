---
slug: variant-curation-workflow
title: "A variant curation workflow with review gates"
description: "Turning raw variant calls into a reportable classification involves annotation, evidence review and sign-off steps. This post describes a curation workflow with explicit review gates, and where that workflow tends to slow down."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/variant-curation-workflow-cover.jpg
---

:::info
Variant curation is the step between a list of called variants and a classification that can appear in a report. The work is structured but rarely linear: evidence comes from several databases at different update rates, some variants need functional literature, and a classification is a judgement that someone has to stand behind. This post describes a curation workflow with explicit review gates — points where a second person checks the evidence and the classification before it moves forward. The details vary between laboratories; the gates themselves are what keep the process auditable.
:::

## First pass: annotation and triage

A curation cycle usually starts with automated annotation: each variant is matched against population databases, disease-specific databases, in-silico predictors and any local observations. Tools assemble this into a summary, but the summary is only as current as the underlying sources, so recording which database versions were used and on what date is part of the annotation, not bookkeeping added later. Triage then decides which variants need full curation — the order of review differs between germline, somatic and pharmacogenomic contexts.

## Evidence assembly

For each candidate variant, evidence is collected into the ACMG/AMP categories: population data, computational and predictive data, functional data, and segregation or allelic data. Two habits reduce errors at this stage. The first is reading the primary source when a database entry disagrees with the literature — database entries are themselves curated by others and lag behind. The second is keeping conflict visible: if one source says deleterious and another says benign, the workflow should record both, with the reasoning for the eventual weight given to each.

## Review gates

A review gate is a defined checkpoint where a second curator verifies the evidence and the classification before it is used. In practice, gates tend to appear at three points: after evidence assembly (the first curator's proposed classification is checked against the framework), before a variant is reported (a sign-off by a qualified reviewer, often a laboratory director or designated reviewer), and when a classification changes on re-curation. For contentious variants — VUS, variants with conflicting submissions, or variants where the functional data is thin — some laboratories add an independent second review or route the case to a discussion. What the gate records is as important as the gate: who reviewed, what was checked, and what was changed.

![Variant curation workflow in the ClinGen Variant Curation Interface: variant selection, evidence collection in six categories, evidence evaluation against ACMG/AMP rules, classification selection, expert review and a recorded variant classification](./imgs/clingen-variant-curation-workflow.jpg)

*Figure 1 — A curation workflow with the checkpoints made explicit, as implemented in the ClinGen Variant Curation Interface: a variant enters through a ClinVar Variation ID or Allele Registry record, evidence is collected in six categories (population, predictive, experimental, segregation, case-level and gene-level), evaluated against ACMG/AMP rules, and the classification selection passes through an expert review step before it is recorded and returned to ClinVar. The expert-review box corresponds to the gate described above — the second person checks the evidence and the proposed label, and the classification travels with a record of where it came from. From [Preston et al. (2022), *Genome Medicine* 14:6](https://doi.org/10.1186/s13073-021-01004-8), CC BY 4.0; figure file via [PMC8764818](https://pmc.ncbi.nlm.nih.gov/articles/PMC8764818/), used unchanged.*

| Gate | What happens | Typical record |
|---|---|---|
| After evidence assembly | Second curator checks evidence and proposed classification | Review note, framework version |
| Before reporting | Qualified reviewer signs off the final classification | Sign-off, date, reviewer role |
| On re-curation | Changed classification is re-reviewed | Change log with reason |

*Table 1 — Review gates in the curation workflow and what each one produces.*

## Reclassification and record-keeping

Classifications are time-stamped judgements, not permanent facts. Population data grows, functional studies appear, and a variant classified uncertain today may be reclassified next year — this happens regularly enough that laboratories plan for it. The workflow therefore keeps, for every classification, the evidence, the source versions and access dates, the reviewer's identity and the decision date. When a reclassification occurs, the change is logged with the trigger for re-review, and affected reports are assessed for follow-up.

## Where the workflow slows down

In our experience the bottlenecks are predictable: variants whose evidence is spread across several small studies, family information that is incomplete, and database entries that conflict with each other. None of these is a tooling problem alone, and the review gates exist precisely so that slow cases are handled the same way each time rather than according to whoever is reviewing that week. The workflow described here is a common pattern rather than a requirement, and laboratories adapt it to their scope and staffing.

:::info
**Setting up a clinical pipeline?** Omicslab supports validation and reporting on private data. [Contact us](/contact) to discuss scope.
:::

## On the platform

`nf-variants` is the Omicslab production pipeline that combines calling with ACMG/AMP annotation and classification, across normal, tumour, tumour-only and FFPE samples. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- Richards S, Aziz N, Bale S, et al. Standards and guidelines for the interpretation of sequence variants: a joint consensus recommendation of the American College of Medical Genetics and Genomics and the Association for Molecular Pathology. *Genetics in Medicine.* 2015;17(5):405–424. [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- Rehm HL, Bale SJ, Bayrak-Toydemir P, et al. ACMG clinical laboratory standards for next-generation sequencing technologies and practices in the diagnostic laboratory environment. *Genetics in Medicine.* 2013;15(9):733–747. [doi:10.1038/gim.2013.92](https://doi.org/10.1038/gim.2013.92)
- Landrum MJ, Lee JM, Benson M, et al. ClinVar: public archive of relationships among sequence variation and human phenotype. *Nucleic Acids Research.* 2016;44(D1):D862–D868. [doi:10.1093/nar/gkv1222](https://doi.org/10.1093/nar/gkv1222)
- den Dunnen JT, Dalgleish R, Maglott DR, et al. HGVS recommendations for the description of sequence variants: 2016 update. *Human Mutation.* 2016;37(6):564–569. [doi:10.1002/humu.22981](https://doi.org/10.1002/humu.22981)
