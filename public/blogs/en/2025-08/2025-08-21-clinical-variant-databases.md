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

![How ClinVar records are organised: submitted records (SCV accessions) from different laboratories are aggregated by variation into a VCV record, and into RCV records per variation–disease combination](./imgs/clinvar-scv-rcv-aggregation.jpg)

*Figure 1 — What sits behind one row of Table 1: several submitted records (SCV accessions) from different laboratories about the same variation are aggregated into a VCV record, and joined with a condition into RCV records. Submissions for the same variant can disagree, which is why a "ClinVar says" that can be relied on carries the review status and a release date, not only the final label. From [Landrum et al. (2018), *Nucleic Acids Research* 46:D1062–D1067](https://doi.org/10.1093/nar/gkx1153); work of US Government employees, in the public domain; figure file via [PMC5753237](https://pmc.ncbi.nlm.nih.gov/articles/PMC5753237/), used unchanged.*

## How to read them together

A germline interpretation usually starts with frequency: an allele that is common in the population is unlikely to explain a rare Mendelian disease. Frequency is then combined with consequence, segregation and clinical assertions. ACMG/AMP defines the evidence categories and the combination rules [4]; the databases supply evidence for a few of those categories, not the classification itself.

For somatic work the order changes. Tumour-only data cannot distinguish germline from somatic without a matched normal, and COSMIC provides context rather than proof. A variant absent from a population database is not automatically somatic.

![COSMIC gene histogram for TP53: counts of substitutions along the coding sequence, insertions and deletions, copy-number gain and loss, and over- and under-expression observed in tumours](./imgs/cosmic-tp53-histogram.jpg)

*Figure 2 — The somatic counterpart: COSMIC compiles observations of tumour mutations, shown here as the gene histogram for TP53 — substitution counts along the coding sequence, indels, copy-number and expression changes, each counted from published tumour studies. It records what has been seen in tumours; what that means for one sample — driver or passenger, germline or somatic — is read elsewhere. From [Tate et al. (2019), *Nucleic Acids Research* 47:D941–D947](https://doi.org/10.1093/nar/gky1015), CC BY 4.0; figure file via [PMC6323903](https://pmc.ncbi.nlm.nih.gov/articles/PMC6323903/), used unchanged.*

## Practical rules

- **Pin versions.** "ClinVar says" without a release date is not reproducible. Record the version, the date and the query.
- **Keep the assertion and its review status.** A one-star submission and an expert-panel review are not equivalent evidence.
- **Do not turn absence into evidence.** No record in a database often means "not reported", not "not pathogenic".
- **Separate the annotation from the decision.** Annotate with a pipeline, then classify with a documented process and a named reviewer.
- **Report the reference build.** A coordinate without a genome build is ambiguous.

Databases change weekly. A pipeline that annotates once and never re-annotates will drift from current evidence, which is why annotation is usually rerun when a report is reissued.

## Practice

The example reads a seven-row evidence table with ClinVar significance and review stars, gnomAD frequency and a COSMIC count, and derives one verdict per variant from those columns alone.

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run evidence
```

Expected output — one row per variant:

| VARIANT | GENE | GNOMAD | POPULATION | CLINVAR | COSMIC | VERDICT |
|---|---|---|---|---|---|---|
| chr1:100124A>G | GENE1 | 4.2e-06 | rare | Pathogenic (3 stars) | not seen | candidate: rare + ClinVar pathogenic |
| chr1:124500AT>A | GENE2 | 1.1e-05 | rare | Likely pathogenic (2 stars) | not seen | candidate: rare + ClinVar pathogenic |
| chr2:305112T>C | GENE3 | 0.183 | common | Benign (4 stars) | not seen | likely benign by frequency/ClinVar |
| chr2:411800G>T | GENE4 | 0.0004 | rare | Uncertain significance (1 star) | 2 | VUS: no discriminating evidence |
| chr3:620099A>G | GENE5 | 0.007 | rare | not listed | not seen | no evidence yet: keep for phenotype matching |
| chr4:701233C>T | GENE6 | 8e-06 | rare | Pathogenic (2 stars) | 45 | candidate: rare + ClinVar pathogenic |
| chr4:812456T>A | GENE7 | 0.0009 | rare | Conflicting (2 stars) | 1 | conflicting: manual review needed |

*Expected output of `pixi run evidence` — `7 variants; thresholds: AF <= 0.01 = rare`.*

- No single column decides anything: GENE4 is rare but only a one-star VUS, while GENE6 is rare, pathogenic and also seen in 45 COSMIC samples — each database answers a different question.
- Review stars carry the evidence weight: the three-star ClinVar entry and the two-star conflicting entry are both "ClinVar says something", but not the same kind of statement.
- `not listed` for GENE5 means no record, not benign — absence of evidence is the trap the practical rules above warn about.
- The verdict column is a set of illustrative rules, not an ACMG/AMP classification: the real framework weighs evidence in a documented order with a named reviewer.

Full example: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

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
