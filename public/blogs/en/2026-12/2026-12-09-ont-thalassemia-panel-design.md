---
slug: ont-thalassemia-panel-design
title: "Omicslab provides nf-variants locally on OMX-1 for thalassemia screening: design and application"
description: "Two 2026 long-read thalassemia panels differ less in sequencer than in primer design. A 63-sample proof of concept reads six short in-gene amplicons and does not report a compound α deletion in sample No09; a 507-sample indexed design places primers outside the breakpoints and pools up to 1,152 samples per flow cell. What a Vietnamese panel needs, and where nf-variants fits."
tags: [variant, clinical-genomics, sequencing, product]
authors: [vieomics]
image: ./imgs/thalassemia-xiang-2026-fig3.png
updated: 2026-12-09
citations:
  - https://doi.org/10.7717/peerj.21605
  - https://doi.org/10.1186/s40246-026-01019-5
  - https://doi.org/10.1080/03630269.2022.2096461
  - https://doi.org/10.4084/mjhid.2026.002
  - https://doi.org/10.3389/fgene.2026.1960838
---

:::info
Long-read sequencing now makes it practical to read *HBA1*, *HBA2* and *HBB* in one assay: the deletion, the point variant and the phase can come from the same molecule. The sequencer is no longer the limiting step. The primer design and the pooling scheme decide what the assay can see, how many samples one flow cell can carry, and what the report is allowed to say.

This post compares two 2026 designs — Rujirachaivej et al. (*PeerJ*) and Xiang et al. (*Human Genomics*) — at the α-globin and *HBB* loci, then sets out what a Vietnamese panel needs and where [`nf-variants`](/en/blogs/nf-variants) fits.
:::

## 1. What ONT has to deliver in thalassemia screening

Thalassemia is a strong case for a single targeted assay. Carrier frequency is high, a small number of deletions and point variants explain most carriers, and the same loci are relevant to carrier screening, prenatal diagnosis and preimplantation testing (PGT). In a Vietnamese cohort of 5,880 pregnant women, 13.13% were carriers: 7.82% with α-thalassemia and 5.31% with β-thalassemia (Lam et al., 2022). Most of the α-thalassemia burden was deletional, and `--SEA`, `-α3.7` and `-α4.2` accounted for most of it. On the β side, Hb E explained 67.6% of carriers, followed by codons 17, 41/42 and 71/72.

A screening assay therefore has to answer four questions in one pass:

- **Which deletion?** The breakpoint, not only the loss of coverage, because `--SEA`, `-α3.7` and `-α4.2` have different clinical weights.
- **Which point variant, and in which gene?** *HBA1* and *HBA2* are near-identical, and *HBB* carries pathogenic variants deep in introns.
- **What is the phase?** A carrier with two variants in the same gene can be in *cis* or *trans*; the difference changes counselling and PGT design.
- **Is the result reportable?** Zygosity, breakpoint, ACMG class and the evidence behind it, in a format the clinician can act on.

Long reads answer these questions well when the primers let them. The two 2026 papers show how much of the answer is decided before sequencing starts.

### What the Rujirachaivej panel establishes

The Thai study (Rujirachaivej et al., 2026) is a useful proof of concept. It put 63 previously genotyped samples through multiplex long-amplicon PCR for *HBA1*, *HBA2*, *HBB* and *G6PD*, sequenced on a MinION, called variants with Clair3, annotated with VEP and classified with Franklin. It reported 39 distinct variants, resolved co-inherited genotypes, and stated 100% concordance with gap-PCR, allele-specific PCR and Sanger sequencing.

That is a real result: one assay covered four genes that normally need several sequential tests, and it recovered the α-globin deletions that short reads handle badly. It also showed that the homologous *HBA1*/*HBA2* region can be resolved with long reads.

The design, however, is inherited from the assays it was meant to replace. Six amplicons are produced from eleven primers borrowed from gap-PCR and Sanger workflows: 873 bp for *HBA2*, 1,110 bp for *HBA1*, 2,490 bp for *HBB*, and three products of 1,376–2,354 bp for *G6PD*. Each product sits inside a gene. That is convenient for sequencing a point variant, and it is the wrong geometry for typing a deletion.

### Sample No09: the deletion the amplicons could not report

The sample distributed as No09 was previously genotyped as `-α3.7/--SEA` with Hb C (`HBB:c.19G>A`). In the paper's Table 1, that row carries the α genotype in the conventional column and `HBB:c.19G>A` in the ONT column, while the *HBA1*/*HBA2* ONT column has no call. The aggregate concordance statement and that row are difficult to reconcile.

Re-running the public No09 data with `nf-variants` gives the same picture. The *HBB* variant is called at 42.4% VAF (236/595 reads) and the second *HBB* variant at 50.5%; the α-globin CNV table is empty. The depth explains why:

| Target | Mean depth | Bases ≥ 100× |
| --- | ---: | ---: |
| *HBB* | 485.6× | 1,888 / 2,490 |
| *HBA2* | 27.5× | 0 / 834 |
| *HBA1* | 5,866.8× | 842 / 842 |
| *G6PD* | 636.2× | 5,949 / 16,181 |

*Table 1 — Per-target depth in the No09 run (`nf-variants`, GRCh38). HBA2 has 834/842 bases at ≥1× but none at ≥100×; HBA1 has every base at ≥100×.*

Two things are happening. The `--SEA` breakpoints are at chr16:165,396 and chr16:184,700, both far outside the two *HBA* amplicons (chr16:172,792–173,685 and 176,596–177,719). The `-α3.7` breakpoint falls inside the genes and removes the *HBA2* primer site. No amplicon crosses either junction, so the reads contain no junction to sequence. What remains is a depth anomaly: *HBA2* collapses, the remaining hybrid gene aligns to *HBA1* and over-amplifies, and the depth ratio looks more like an amplification than a deletion.

This is a design limit, not a caller limit. A CNV caller cannot recover a junction the primers never produced. It also shows why depth alone is a weak genotype: in the same run, *HBA1* reached 12× the *HBB* depth while carrying one copy, because amplicon length and primer competition dominate the read count. Reporting depth as copy number without an efficiency model would be misleading.

![IGV view of the α-globin locus: Rujirachaivej (Thai) primers and amplicons inside HBA2/HBA1, Xiang (BGI) primers flanking the --SEA deletion, and the deletion BED track](./imgs/thalassemia-alpha-rujirachaivej-thai-vs-xiang-bgi-2026.png)

*Figure 1 — IGV view of the α-globin locus (hg38) with BED tracks built from the primers in each supplement. **A,** 31 kb view: Rujirachaivej primers (A17F, α-2R, 3.7/20.5R) and their 873/1,110 bp products sit inside the genes; Xiang primers A-3 and A-4 sit outside the `--SEA` breakpoints, 20.7 kb apart in the reference and 1.4 kb apart on the deleted allele. **B, C,** 1.4–1.8 kb zooms of the two *HBA* products. `-α3.7` and `-α4.2` spans are approximate; `--SEA` uses the reported breakpoints.*

## 2. What makes the Xiang design more comprehensive

The second study (Xiang et al., 2026) starts from the opposite end. Instead of asking one amplicon to read one gene, it asks each primer pair to read an allele. Thirteen primers generate long products — 1.4–16.8 kb across *HBA* and 3.1–13.4 kb across *HBB* — and the pairs are placed so that a deletion changes the product length rather than removing the product.

The α design is the clearest example:

- **A-3 and A-4** flank the `--SEA` breakpoints. In the reference they are 20,727 bp apart; on a `--SEA` allele the product is 1.4 kb, and the junction is inside the read.
- **A-1 and A-2** give a 9.6 kb product on a normal αα allele and a 5.8 kb product on `-α3.7`, which places the 3.7 kb deletion inside a single molecule.
- **A-5 and A-4** give a 6.0 kb product on `--THAI`, covering the larger Thai deletion with a different left primer.

The *HBB* design follows the same logic across the β-cluster. B-1/B-2 reads a 9.1 kb normal product and a 5.6 kb product on the 3.5 kb deletion; B-3/B-4 gives 8.0 kb on SEA-HPFH; B-3/B-5 gives 4.9 kb on the Filipino deletion; B-6/B-7 gives 8.2 kb on Chinese Gγ(Aγδβ)⁰; B-6/B-8 gives 6.7 kb on the Sirirai deletion. The same thirteen primers cover 37 α deletions, 37 β deletions, three α multi-copy alleles and two fusion alleles.

![IGV view of the HBB locus comparing the Rujirachaivej 2,490 bp in-gene product with the Xiang B-1/B-2 9.1 kb product](./imgs/thalassemia-hbb-rujirachaivej-vs-xiang-bgi-2026.png)

*Figure 2 — *HBB* on hg38. The Rujirachaivej F13/L6A product (2,490 bp) covers the gene and its immediate flanks; the Xiang B-1/B-2 product (9.1 kb) covers *HBB*, *HBD* and the intergenic region. The B-3 primer on the right is shared with the long-range pairs used for β-cluster deletions.*

A longer product is not automatically better. It is harder to amplify, costs more reads and needs a polymerase that can extend through GC-rich sequence. The argument for it is that the product, not the depth plot, carries the genotype: the junction is sequenced, the allele is named, and phase comes from the same read.

### Index in the primer, barcode on the pool

The second design decision is economic. In the Rujirachaivej workflow, samples are barcoded at library preparation with the Native Barcoding kit, so the number of samples per flow cell is capped by the number of barcodes — 24 in that kit.

Xiang et al. move one index into the PCR primer. Forty-eight indexed primer sets are used in separate reactions, the products are pooled, and 24 barcodes are then ligated to the pool. The theoretical capacity becomes 48 × 24 = 1,152 samples per flow cell; the paper reports 75 Mb per sample and about 33 h for 48 samples, including DNA extraction, PCR, library preparation, sequencing and analysis.

![Diagram comparing 24 barcodes at library preparation with 48 indexed primers plus 24 barcodes on a pooled library](./imgs/thalassemia-indexed-pooling.png)

*Figure 3 — Two pooling schemes. Barcoding at library preparation caps a run at 24 samples. Indexing the primer, then barcoding the pool, multiplies capacity by 48 and moves the per-sample cost from library preparation to a shared reaction.*

The index has a second effect: carry-over between runs is filtered by index rather than by washing alone, which matters when a laboratory runs the same flow cell several times per week.

The analysis has to match the design. The Xiang workflow uses Minimap2, Sniffles and cuteSV for structural variants, FreeBayes for SNVs, longphase for phasing, and custom virtual references for multi-copy and fusion alleles such as `HKαα`, `αααanti3.7`, `αααanti4.2` and `αααα`. Calling those alleles against the linear reference alone is not reliable; the reference has to represent the possible arrangements.

| | Rujirachaivej et al. 2026 | Xiang et al. 2026 |
| --- | --- | --- |
| Samples | 63 | 507 |
| Genes | *HBA1*, *HBA2*, *HBB*, *G6PD* | *HBA*, *HBB*, *HBD*, *HBG* |
| Primers | 11, six short products (0.9–2.5 kb) | 13, long products (1.4–16.8 kb α; 3.1–13.4 kb β) |
| Deletion strategy | read depth + junction if present | primers outside the breakpoints; junction in the product |
| Pooling | 24 barcodes at library prep | 48 primer indices × 24 barcodes |
| SV/CNV analysis | IGV inspection; no SV caller in the methods | Sniffles + cuteSV, custom references, phasing |
| Stated performance | 100% concordance on 63 known samples | 100% sensitivity and specificity on 507 samples |
| Main limitation | no large β-cluster deletions, no HS-40 (acknowledged) | long amplicons are harder to multiplex and need more optimisation |

*Table 2 — The two designs side by side. The comparison is about what each assay can report, not about the quality of the science.*

### The primer inventory

The positions below are the ones used in Figures 1 and 2. Rujirachaivej primers were mapped from the sequences in Table 1 of that paper; Xiang primers and coordinates are from Supplementary Table 1.

| Design | Locus | Primer | Position (hg38) | Product |
| --- | --- | --- | --- | --- |
| Rujirachaivej | *HBA2* | A17F | 172,792–172,812 | 873 bp with α-2R |
| Rujirachaivej | *HBA2* | α-2R | 173,666–173,685 | 873 bp with A17F |
| Rujirachaivej | *HBA1* | A17F | 176,596–176,616 | 1,110 bp with 3.7/20.5R |
| Rujirachaivej | *HBA1* | 3.7/20.5R | 177,698–177,719 | 1,110 bp with A17F |
| Rujirachaivej | *HBB* | F13 | 5,225,401–5,225,421 | 2,490 bp with L6A |
| Rujirachaivej | *HBB* | L6A | 5,227,891–5,227,911 | 2,490 bp with F13 |
| Xiang | *HBA* | A-1 | 169,269–169,291 | 9.6 kb (5.8 kb on `-α3.7`) with A-2 |
| Xiang | *HBA* | A-2 | 178,806–178,830 | with A-1 |
| Xiang | *HBA* | A-3 | 165,245–165,277 | 1.4 kb on `--SEA` with A-4 |
| Xiang | *HBA* | A-4 | 185,947–185,972 | with A-3 or A-5 |
| Xiang | *HBA* | A-5 | 146,487–146,509 | 6.0 kb on `--THAI` with A-4 |
| Xiang | *HBB* | B-1 | 5,228,685–5,228,709 | 9.1 kb with B-2 |
| Xiang | *HBB* | B-2 | 5,237,748–5,237,772 | with B-1 |
| Xiang | *HBB* | B-3 | 5,236,060–5,236,084 | 8.0 kb on SEA-HPFH with B-4 |
| Xiang | *HBB* | B-4 | 5,200,658–5,200,682 | with B-3 |
| Xiang | *HBB* | B-5 | 5,112,671–5,112,695 | 4.9 kb on Filipino with B-3 |
| Xiang | *HBB* | B-6 | 5,255,756–5,255,778 | 8.2 kb with B-7 |
| Xiang | *HBB* | B-7 | 5,168,742–5,168,766 | with B-6 |
| Xiang | *HBB* | B-8 | 5,131,111–5,131,135 | 6.7 kb on Sirirai with B-6 |

*Table 3 — Primers for HBA1, HBA2 and HBB. The G6PD primers of the Rujirachaivej panel are outside the scope of this post.*

## 3. What a Vietnamese panel needs, and how OMX-1 runs it

The Vietnamese allele spectrum is not identical to the Thai or Chinese cohorts, and the panel should be built from local data rather than copied. The published numbers already suggest the main constraints:

- **α deletions:** `--SEA` accounts for 55.0% of α-thalassemia carriers, `-α3.7` for 14.0% and `-α4.2` for 9.8% in the 5,880-woman cohort (Lam et al., 2022). In 1,240 children in Hanoi, `--SEA` was 49.83% of α⁰ alleles and Hb Constant Spring 31.53% of α⁺ variants (Nguyen et al., 2026).
- **β variants:** Hb E is 67.6% of β carriers, with codons 17, 41/42 and 71/72 next (Lam et al., 2022). Two non-coding variants are frequent enough to matter: `HBB:c.-78A>G` was 2.56% and `HBB:c.316-197C>T` 0.81% of alleles in the paediatric cohort (Nguyen et al., 2026).
- **Fusion alleles:** the Hong Kong αα allele (`HKαα`) was found in 15 of 3,534 people (0.42%) in a prospective long-read screen (Lin et al., 2026), and it is read as an ordinary `-α3.7` by conventional assays. The Vietnamese frequency is not established in the data we reviewed.

That has three design consequences. *HBB* must be covered as a whole gene, not as exons, because the frequent non-coding variants sit in the promoter and intron 2. The α design must place primers outside the `--SEA`, `-α3.7` and `-α4.2` breakpoints, and should include the HS-40 region, which the Rujirachaivej panel explicitly does not cover. And the analysis must be able to type a fusion allele against a custom reference, not only against the linear genome.

The `HKαα` case is the precedent. It is a fusion between *HBA2* and *HBA1* that a linear reference cannot represent cleanly; it needs a custom reference and a caller that can use it. We have already built that customisation for the Hong Kong αα fusion allele, and the same construction carries over to the alleles that a Vietnamese cohort defines. The allele list should come first, from local genotype data, and the reference should follow it.

### The dry lab is already end to end

This is where [`nf-variants`](/en/blogs/nf-variants) fits. The pipeline starts from POD5 or FASTQ, basecalls with Dorado, aligns with Minimap2, calls small variants with Clair3, calls structural variants with Sniffles, annotates with VEP/FASTVEP, applies ACMG/AMP 2026.1 and writes a Vietnamese report. The No09 analysis in this post was produced by that pipeline, not by a separate script.

The workflow runs locally on OMX-1, the on-site server connected to the sequencer and the NAS. Reads never leave the laboratory network, the report is generated in the laboratory's own format, and the same machine can host other assays. For a panel programme, the practical division of labour is:

- **Wet lab:** DNA extraction, multiplex PCR, library preparation, loading the flow cell.
- **Platform:** from POD5 onward — basecalling, alignment, variant and SV calling, annotation, classification and report.

That boundary is the point of the design. Once the wet lab produces POD5, the analysis is not a separate project with its own compute and its own bioinformatician; it is a job on the local platform.

### What is still missing

The dry lab is ready; the assay is not. A Vietnamese panel needs synthesised primers, a multiplex that amplifies evenly, a validation set and a report template that the clinicians accept. We are looking for a wet-lab partner to build that half with us. A defensible validation would start with 50–100 samples of known genotype, deliberately including HbH and Hb Bart's hydrops, deletional and non-deletional α-thalassemia, the common β variants, and the discordant cases that conventional assays read ambiguously. Concordance against gap-PCR, MLPA and Sanger sequencing, plus a repeatability run, would come before any prospective use.

:::info
**Build the panel with us.** If your laboratory is set up for long-read library preparation and wants a thalassemia panel designed around Vietnamese alleles, [contact us](/en/contact). We can start from your genotype data, design the primer set, and run the validation on `nf-variants` and OMX-1.
:::

## References

- Rujirachaivej P, Phermthong P, Rattanakoch P, Treeravatananon L, Saelee N, Chaweewattanaskul S, et al. Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing: genetic complexity and heterogeneity in Thailand. *PeerJ.* 2026;14:e21605. [doi:10.7717/peerj.21605](https://doi.org/10.7717/peerj.21605)
- Xiang J, Peng J, Sun X, Jiang C, Zhao H, Guo Y, et al. The comprehensive detection of hemoglobinopathy variants via long-read sequencing. *Human Genomics.* 2026;20:158. [doi:10.1186/s40246-026-01019-5](https://doi.org/10.1186/s40246-026-01019-5)
- Lam TT, Nguyen DT, Le QT, Nguyen DA, Hoang DTT, Nguyen HD, et al. Combined gap-polymerase chain reaction and targeted next-generation sequencing improve α- and β-thalassemia carrier screening in pregnant women in Vietnam. *Hemoglobin.* 2022;46(4):233–239. [doi:10.1080/03630269.2022.2096461](https://doi.org/10.1080/03630269.2022.2096461)
- Nguyen ND, Nguyen HT, Nguyen TC, Phi TNA, Nguyen TTH, Le TTH, et al. Subtype distribution and mutation spectrum of thalassemia in children under 10 years in Northern Vietnam. *Mediterranean Journal of Hematology and Infectious Diseases.* 2026;18(1):e2026002. [doi:10.4084/mjhid.2026.002](https://doi.org/10.4084/mjhid.2026.002)
- Lin R, Yu W, Wu Y, Wu A, Du Q, Lu Y, et al. Accurate genetic diagnosis of HKαα by using long read sequencing facilitates effective thalassemia carrier screening. *Frontiers in Genetics.* 2026;17:1960838. [doi:10.3389/fgene.2026.1960838](https://doi.org/10.3389/fgene.2026.1960838)

For the amplicon-panel background — gap-PCR, NIPT and the limits of short reads — see [Amplicon panels for thalassemia](/en/blogs/amplicon-panels). For the pipeline itself, see [nf-variants](/en/blogs/nf-variants).

*Cover image: Figure 3 from Xiang et al. (2026), CC BY 4.0.*
