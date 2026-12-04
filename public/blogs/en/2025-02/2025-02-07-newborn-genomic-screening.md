---
slug: newborn-genomic-screening
title: "Genomic newborn screening: promise and limits"
description: "Genome sequencing at birth could in principle extend newborn screening beyond the biochemical panels used today. Pilot studies report unexpected disease risks in a modest fraction of unselected newborns, while cost, actionability and consent questions keep population-level use limited. This post summarises what the trials found and where the field stands."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/newborn-genomic-screening-cover.jpg
---

:::info
Newborn screening is a population health activity: testing every newborn shortly after birth for conditions where early treatment changes the outcome. Today that is mostly done with biochemical markers. Sequencing the genome at birth is technically feasible, and pilot programmes in the United States and elsewhere have tested what it would add. The reported picture is consistent: sequencing finds actionable risks in a modest fraction of unselected newborns, and the obstacles to universal use are organisational and ethical as much as technical.
:::

## What newborn screening asks of a test

The logic of newborn screening is inherited from the biochemical era: screen at population scale, only for conditions that are reasonably common, that have a reliable test, and that benefit from detection before symptoms. A screening test is not a diagnosis — positives are followed by confirmatory testing — and the whole system depends on what happens after a result: referral, treatment, and counselling that families can act on quickly.

Genome sequencing satisfies the "reliable test" part for far more conditions than any biochemical panel can, which is exactly what makes it tempting and complicated at the same time. The American College of Medical Genetics maintains a list of secondary findings for clinical exome and genome sequencing, updated periodically, that reflects current judgements about which sequenced results warrant reporting when a genome is analysed (Miller et al., 2023).

## What the pilot studies found

The NC NEXUS project sequenced newborns, including both ill and apparently healthy babies, and reported that a notable fraction of unselected newborns carried genomic findings with potential health relevance, alongside a high rate of findings of uncertain significance (Roman et al., 2020). The BabySeq project, in unselected newborns, reported a similar order of magnitude: roughly one in ten apparently healthy newborns carried a pathogenic or likely pathogenic variant in a gene associated with a childhood-onset, actionable disease risk (Ceyhan-Birsoy et al., 2019).

Both studies also documented the burden side of the ledger: results of uncertain significance, findings that changed risk estimates without any clear clinical action, and the counselling work that each category requires. These yields come from research cohorts with particular recruitment patterns and sequencing panels; they are indicative rather than general, and they shift as gene–disease knowledge grows.

## Where genomic sequencing already fits

The clearest current role of genome sequencing around birth is not population screening but diagnosis of sick newborns in intensive care, where a rapid exome or genome can identify the cause of a critical illness and change management within days. Separately, sequencing-based screening programmes for early-actionable conditions are being evaluated as extensions of existing panels; a recent trial added genome sequencing to newborn screening and reported additional cases detected and treated through this route (Ziegler et al., 2025). Whether such an extension can reach whole populations — at acceptable cost, with enough genetic counselling capacity, and with equitable access — is the question the pilots were designed to probe.

| Dimension | Biochemical newborn screening | Genomic newborn screening |
|---|---|---|
| Conditions covered | A fixed panel of metabolic and endocrine conditions, by design | Potentially hundreds, expanding as knowledge grows |
| Test principle | Measures metabolite levels | Reads DNA sequence; not a functional or metabolic measurement |
| Uncertain results | Rare, mostly false positives and false negatives | Variants of uncertain significance are common |
| Incidental findings | Not applicable | Secondary findings require an explicit policy and consent process |
| Infrastructure | Centralised labs, long-standing referral networks | Sequencing, informatics and genetic counselling capacity at scale |
| Evidence base | Decades of operational data | Trials and pilots, growing |

*Table 1 — Biochemical and genomic approaches to newborn screening differ in scope, uncertainty and the infrastructure each requires.*

## A Vietnamese example: finding the diagnosis before the symptoms

Spinal muscular atrophy (SMA) shows the logic most clearly. An infant with SMA can look well at birth and pass the routine newborn examination; weakness appears over the following months as motor neurons are lost. The disease-modifying treatments in use in many health systems — nusinersen, risdiplam and onasemnogene abeparvovec — are considered most effective when started before symptoms appear (Aragon-Gawinska et al., 2023). In the SPR1NT trial, 14 infants with two copies of SMN2, treated at 6 weeks of age or earlier and expected to develop SMA type 1, all sat independently within the first 18 months, and all survived to 14 months without permanent ventilation (Strauss et al., 2022). The review by Aragon-Gawinska and colleagues, covering 41 infants with two SMN2 copies who were asymptomatic when treatment began, found that all achieved independent sitting and 31 were able to walk. These cohorts are small and their follow-up is short against a lifetime, and they describe treated children rather than untreated natural history; within those limits, they point the same way — treatment before symptoms, not after.

![Motor milestones against age for children with two copies of SMN2 treated within 42 days of life, split into presymptomatic trial, presymptomatic real-world and symptomatic groups](./imgs/newborn-screening-sma-milestones.jpg)

*Figure 1 — Motor milestones against age for children with two copies of SMN2 who began treatment within 42 days of life, from the systematic review summarised above. Orange points are presymptomatic children treated in trials, blue presymptomatic children treated in real-world use, grey children treated after symptoms had appeared. The presymptomatic groups reach sitting, standing and walking at younger ages, and the spread within them is why the review reports a good but not uniform outcome rather than a guarantee. From Aragon-Gawinska K, Mouraux C, Dangouloff T, Servais L., "Spinal Muscular Atrophy Treatment in Patients Identified by Newborn Screening — A Systematic Review", *Genes* 14(7):1377 (2023), Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC10379202](https://pmc.ncbi.nlm.nih.gov/articles/PMC10379202/figure/genes-14-01377-f002/); unchanged.*

Vietnam is testing that route. According to Bệnh viện Nhi Trung ương (National Children's Hospital, Hanoi), newborn screening has been running since the early 2000s; the hospital now screens about 24,000 infants a year by tandem mass spectrometry and about 16,000 a year for congenital hypothyroidism and congenital adrenal hyperplasia; national coverage for newborn screening overall is now above 60%, with congenital hypothyroidism and G6PD deficiency at about 55–58% (Bệnh viện Nhi Trung ương, 2026). In January 2026 the hospital reported that it is piloting newborn screening for SMA with Bệnh viện Phụ sản Hà Nội (Hanoi Obstetrics Hospital), at a scale of about 40,000 newborns a year, with early detection and timely intervention as the stated aim. This is a pilot at one maternity hospital, not a nationwide programme, and the hospital's own account locates the difficulty after the test — in case management, referral and long-term treatment.

A molecular result matters most where the clinical picture is least specific. A sick newborn often presents with poor feeding, hypotonia, lethargy or seizures that several conditions could explain, and a rapid genomic test can return a cause while the clinical team is still working through that differential. The diagnostic use of exome sequencing in intensive care follows the same logic, and the same route as the [rare-disease exome](/en/blogs/rare-disease-exome) workup: sequence early, interpret against the phenotype and the biochemical findings, and confirm. A result is not a diagnosis by itself — variants of uncertain significance are common, and each finding carries counselling work for the family — but it can arrive before the clinical diagnosis does, and that interval is when management can still change.

Whether the interval converts into benefit depends on access. Bệnh viện Nhi Trung ương names post-screening case management as one of the main challenges in Vietnam and notes that some metabolic conditions need emergency glucose immediately after birth, or the infant deteriorates quickly. Cost is the harder constraint: the hospital reports that enzyme replacement for some patients can reach about USD 200,000 (roughly VND 5.25 billion) per week, that many such courses are currently supported by donor organisations, and that it is asking the Government to widen health-insurance coverage for these medicines (Bệnh viện Nhi Trung ương, 2026). The SMA therapies used in the pilot raise the same question of cost and reimbursement, for which no published figure for Vietnam was identified. A programme that detects a condition it cannot treat changes what a family knows without necessarily changing what happens to the child; in this reading, that gap is a design question for screening, not only a budget line.

## The limits that decide the pace

Three limits recur across the trials. First, actionability: sequencing can reveal risks that no treatment currently changes, and each such result imposes a counselling and emotional cost that screening programmes must justify. Second, consent: newborn screening traditionally runs on a simple opt-out logic, while genomics raises choices — about secondary findings, data storage and reanalysis — that are harder to compress into a heel-prick consent form. Third, evidence: for population use, each added condition needs demonstrated benefit at population scale, and that demonstration exists for only a growing but still limited set.

Any implementation also has to meet regulatory and validation requirements locally: what may be screened, what may be reported, and who confirms and interprets results differ between jurisdictions. In this reading of the trials, sequencing at birth is best described as an expanding set of well-evidenced additions to newborn screening, rather than a replacement for it.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Ceyhan-Birsoy et al. (2019), *American Journal of Human Genetics* — [doi:10.1016/j.ajhg.2018.11.016](https://doi.org/10.1016/j.ajhg.2018.11.016)
- Roman et al. (2020), *American Journal of Human Genetics* — [doi:10.1016/j.ajhg.2020.08.001](https://doi.org/10.1016/j.ajhg.2020.08.001)
- Miller et al. (2023), *Genetics in Medicine* — [doi:10.1016/j.gim.2023.100866](https://doi.org/10.1016/j.gim.2023.100866)
- Ziegler et al. (2025), *JAMA* — [doi:10.1001/jama.2024.19662](https://doi.org/10.1001/jama.2024.19662)
- Strauss et al. (2022), *Nature Medicine* — [doi:10.1038/s41591-022-01866-4](https://doi.org/10.1038/s41591-022-01866-4)
- Aragon-Gawinska et al. (2023), *Genes* — [doi:10.3390/genes14071377](https://doi.org/10.3390/genes14071377)
- Bệnh viện Nhi Trung ương (2026), *hospital news, 27/01/2026* — [Sàng lọc sơ sinh, quản lý bệnh hiếm và rối loạn chuyển hóa ở trẻ em](https://benhviennhitrunguong.gov.vn/tiep-don-va-lam-viec-voi-doan-chuyen-gia-quoc-te-den-tu-nhieu-quoc-gia-ve-sang-loc-so-sinh-quan-ly-benh-hiem-va-roi-loan-chuyen-hoa-o-tre-em.html)
