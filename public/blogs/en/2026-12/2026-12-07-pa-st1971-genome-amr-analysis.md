---
slug: pa-st1971-genome-amr-analysis
title: "Decoding the Pseudomonas aeruginosa ST1971 genome: a practical walkthrough of antimicrobial resistance analysis"
description: "An XDR Pseudomonas aeruginosa isolated from the urine of a patient in Hanoi: a 6.59 Mb genome, 18 resistance genes, and the tmexCD2–toprJ2 cluster sitting between two prophage regions. A walk through how a complete genome is rebuilt by hybrid sequencing, how to read the data to see why this isolate is high risk, and how to run the workflow across thousands of samples."
authors: [vieomics]
tags: [genomics, platform, article, custom-solutions, sequencing]
image: ./imgs/pa-st1971-genome-amr-cover.jpg
citations:
  - "https://doi.org/10.1016/j.jgar.2026.03.007"
  - "https://doi.org/10.1038/s41598-021-91456-0"
  - "https://doi.org/10.1093/nar/gkac920"
  - "https://doi.org/10.1093/infdis/jiab398"
---

:::info
**An antibiogram with almost no options left, an XDR isolate in Hanoi, and a question a disc of antibiotic cannot answer: what is this organism, and how far could it go?** This article follows how a complete genome was rebuilt and read, in order to answer those two questions.

This is a methods discussion, not a clinical conclusion.
:::

## An extensively drug-resistant isolate in Hanoi

Antimicrobial resistance is one of the defining challenges of modern medicine. When a single organism resists several drug classes at once, the treatment options narrow very quickly — and each such infection is usually the end point of a transmission chain far longer than anything the laboratory records.

In 2026, a study in the *Journal of Global Antimicrobial Resistance* described an extensively drug-resistant (XDR) *Pseudomonas aeruginosa* ST1971 isolated from the urine of a patient in Hanoi ([Nguyen et al., 2026](https://doi.org/10.1016/j.jgar.2026.03.007)). ST1971 had previously been known as a high-risk clone mainly in China; according to the authors, this was the first record of the lineage in Vietnam. From that point, the question is not only what this organism resists, but also how it emerged and by which route it arrived.

The published genome is a single complete circular chromosome of 6.59 Mb with 66.17% GC. Several notable features converge inside it:

- **18 acquired resistance genes**, typically `blaPDC-142`, `blaPME-1` and `blaOXA-395`.
- **Point mutations** associated with resistance to colistin, carbapenem and fluoroquinolone.
- The **`tmexCD2–toprJ2` cluster**, an efflux system that pumps antibiotics out of the cell.

![Circular chromosome map of strain 71, with the tmexCD2–toprJ2 region between mobile elements and prophage remnants](./imgs/pa-st1971-paper-fig2.jpg)

*Figure 1 — Circular map of the 6.59 Mb chromosome of strain 71 and the `tmexCD2–toprJ2` region, with mobile elements and prophage remnants on either side. Source: Nguyen et al. (2026), Fig. 2.*

The most striking detail is the position of the `tmexCD2–toprJ2` cluster: it sits between two prophage regions on the chromosome — Bacteriophage Lily (`NC_028841`) on one side and Escherichia phage `vB_EcoM-ep3` (`NC_025439`) on the other.

That arrangement opens an interesting hypothesis: when resistance genes sit next to genetic elements capable of moving, bacteriophage may act as a route of spread, alongside the more familiar agents such as plasmids and transposons. Even so, this remains a hypothesis rather than a conclusion. From a single genome, it cannot be established whether the resistance gene was actually carried by phage or merely happens to lie next to their remnants; likewise, one isolate is not enough to conclude anything about cross-border transmission between two countries.

## From raw reads to a genome, and the epidemiology story

The study combined two sequencing platforms: Illumina NovaSeq supplied short reads with high accuracy, while Oxford Nanopore MinION produced long reads able to cross repeat regions and complex structure. The two datasets were combined by hybrid assembly with Unicycler to build one complete circular chromosome. The analyses that followed included:

- **Quality control** — removing adapters and low-quality reads.
- **Genome assessment** — CheckM and QUAST.
- **Gene annotation** — Bakta, followed by functional classification with COGclassifier.
- **Antimicrobial resistance** — CARD-RGI and AMRFinderPlus.
- **Virulence factors** — searched against the VFDB database.
- **Mobile genetic elements** — MobileElementFinder and PHASTER.
- **Genome comparison** — ANI similarity and core-genome single nucleotide polymorphism analysis.

That is the whole workflow in theory. One detail, however, decides how much of the study can be reproduced: what was deposited is the finished assembled chromosome, not the raw reads. Queries against ENA and SRA for BioProject PRJNA1285411 on 18 November 2026 returned no runs at all. The absence of public FASTQ files means the hybrid assembly cannot be repeated from the beginning. In exchange, the resistance, typing (MLST) and virulence analyses can be rerun perfectly well on the published genome sequence, because those tools need only nucleotide or protein sequences as input.

This is also the most direct way to check the result of a scientific publication: download the public chromosome, run the same toolset with the corresponding database versions, and compare every parameter.

| Item | Original report | Rerun on the public genome |
| --- | --- | --- |
| Genome size | 6,589,538 bp | 6,589,538 bp |
| Sequence type | ST1971 | ST1971 |
| Named acquired genes | `blaPDC-142`, `blaPME-1`, `blaOXA-395` | all three genes matched |
| Resistance gene count | 18 acquired genes | 23 symbols (including 4 point calls; 19 counting genes only) |
| `tmexCD2–toprJ2` cluster | present | `tmexC`, `tmexD2`, `toprJ` |
| Colistin-associated variants | 10 variants | `pmrB_V15I` (non-wildtype) |
| CARD AROs | not reported | 62 |
| VFDB virulence factors | 213 | 265 genes |

*Table 1 — One genome, two counting conventions. Source: `pa-st1971-amr-reanalysis/manifests/paper_comparison.tsv`.*

The difference between 18 and 19 is not actually a contradiction. Among the 19 gene symbols recorded, `blaKBL` appears with the label `PARTIALP` — meaning only a partial sequence match. Remove this partial match and the number returns to exactly 18, as in the original report. Both results are correct under their own filtering rules; what matters for transparency is the counting rule, not only the final number. Deliberately lowering a threshold just to force the number 18 is the fastest way to distort data that already agrees.

The other three differences in the table also need to be placed in context:

- **The `PARTIALP` label** shows that the sequence covers only part of the gene — either because the assembly contig was interrupted or because it is a pseudogene. Establishing which requires going back to the raw reads, similar to the three `blaNDM` genes that looked truncated in an assembly while the raw reads showed an IS26-family element inserted immediately upstream ([the blaNDM analysis](/en/blogs/bla-ndm-on-omicslab)).
- **CARD's 62** is far higher than 18 because the CARD database also counts the intrinsic efflux systems characteristic of the species, not only resistance genes acquired from outside.
- **The 265 versus 213 difference in VFDB** comes largely from using a newer VFDB database release, combined with how ABRicate counts total hit positions rather than merging by unique gene count; how to read these result groups is explained in more detail in [Detecting antimicrobial resistance genes from an assembled genome](/en/blogs/amr-gene-detection).

Beyond the comparison, it is equally important to state what cannot be reproduced — this is an objective limit of the shared data, not a limitation of the analysis tools:

| Analysis group | Reproducible | Reason |
| --- | --- | --- |
| Illumina + Nanopore hybrid assembly | No | Raw reads are not public |
| Read QC, CheckM, QUAST | No | Requires raw read input |
| Bakta and COGclassifier | Optional | The authors' GenBank annotation is used by default |
| AMRFinderPlus, CARD-RGI, MLST, VFDB | Yes | Need only assembled nucleotide or protein sequences |
| MobileElementFinder, PHASTER | No | Outside the single-genome scope here |
| ANI, core-genome SNP | No | Needs many genomes and raw reads (for the 12 SRR-only strains) |

*Table 2 — What can be reproduced from public data.*

The epidemiological view sits in the last analysis group. The original authors compared 25 ST1971 genomes, identified six clusters with ANI of 99.90–99.99%, and core-genome SNP analysis showed the Vietnamese isolate is only about 34–57 SNPs away from the Chinese strains. These indices reflect how genetically close the isolates are, but they do not by themselves indicate a direction of spread — and the original paper does not conclude one either. A 34–57 SNP distance supports the hypothesis that these isolates share a recent common ancestor, but to answer "where did the transmission come from", the field needs additional sampling data across time series and a more detailed geographic distribution.

The paper's Fig 1 has two panels: 1A is the ANI of 25 genomes and 1B is the resistance gene heatmap of 25 genomes; Fig 2 is the circular map shown above. Fig 1B has all 25 rows, 12 of which are published only as raw reads.

![The paper's Fig. 1: ANI heatmap (left) and resistance gene heatmap (right) of 25 ST1971 genomes](./imgs/pa-st1971-paper-fig1.jpg)

*Figure 2 — The paper's Fig. 1: ANI (left) and resistance genes (right) across 25 genomes. Source: Nguyen et al. (2026), Fig. 1.*

Across the 13 genomes with public assemblies, the picture narrows but keeps the same shape.

The number of resistance gene copies per genome ranges from 12 to 28; six genomes stop at 12, while the Hanoi isolate carries as many as 21. Ten genes are present in all 13 genomes, forming the core resistome of this lineage group. The `tmexCD–toprJ` cluster — the centre of attention around the Hanoi isolate — appears in only 2 of 13 genomes, and in two different allele combinations: the Hanoi isolate carries `tmexC`, `tmexD2`, `toprJ`, while one genome from China carries `tmexC3`, `tmexD3`, `toprJ1`. Judged strictly by the exact allele name (`tmexCD2–toprJ2`), the figure is only 1 of 13. The resistance gene heatmap for the 13 genomes — the rebuild of the Fig 1B form — is in the Practice section.

Clearly, even within the same species and the same sequence type, the genetic features of isolates differ considerably. The presence of a resistance gene is not a fixed property of the whole species, but a distinct signature of each specific genome — tied to the ecosystem of mobile genetic elements it carries.

Reading this far, what stands out is not only the gene list. A bacterial genome is a text written over many times: some passages left by ancestors, some imported from other species, some the remains of phages lying silent in the chromosome. Seen that way, an infection in Hanoi and a lineage 34–57 SNPs away are not two separate stories, but two pages of the same book; and bioinformatics is how that book is read through data.

**Twelve genomes are still waiting to be assembled.** Fig 1B of the paper has 25 genomes; 12 of them are published only as raw reads, with no FASTA, so they cannot yet appear on the heatmap:

```text
SRR19860581  SRR19860580  SRR18959489  SRR19860452
SRR18959485  SRR18959490  SRR19860462  SRR19859522
SRR19860415  SRR18959434  SRR18959386  SRR18959387
```

Assembling those 12 read sets is what remains to bring the heatmap to 25 rows and compare it directly with Fig 1B. On the platform, that is a 12-line samplesheet run through `nf-core/bacass`; once the FASTAs exist, adding 12 rows to `results/heatmap/genomes.tsv` and rerunning `plot_heatmap.py` is enough, because the workflow is already written as a manifest loop. It is also the clearest example of public data falling short: a paper can publish its conclusions without publishing the raw data, and the remaining work becomes an assembly problem.

## Practice

The entire reanalysis has been packaged as a solution that runs directly: `pixi` manages six separate environments with tightly pinned software versions, every processing step is an explicit Bash or Python script, and all comparison tables are stored neatly in the `manifests/` directory.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/pa-st1971-amr-reanalysis
pixi install --all
bash bin/run_all.sh
```

**Inputs**

- The public genome `CP196749.1` (6.4 MB FASTA, with a 16 MB GenBank record) — `bin/01_download_genome.sh` downloads it and verifies the MD5.
- AMRFinderPlus 2025-07-16.1 and CARD 4.0.2 databases, taken from the public Omicslab workspace; without `omx`, the script falls back to the upstream download commands.
- A machine with 8 CPUs, or a workspace on the platform if you prefer to run without installing anything.

**Steps**

1. `pixi install --all` — build the six separate environments, each pinning exact tool versions.
2. `bash bin/00_stage_databases.sh` — stage AMRFinderPlus and CARD from the workspace into `db/` and record the versions used.
3. `bash bin/01_download_genome.sh` — download the chromosome and the GenBank record, verifying the MD5 before analysis.
4. `bash bin/run_all.sh` — run QC, annotation, MLST, AMRFinderPlus, CARD-RGI, VFDB, and then summarise results and draw figures.
5. Read `results/summary.md` for the summary tables, then compare `manifests/paper_comparison.tsv` with the original report.

**Expected output**

```text
results/
├── qc/seqkit_stats.tsv          size, GC, gaps
├── mlst/mlst.tsv                sequence type
├── amrfinder/amrfinder.tsv      resistance genes and point mutations
├── rgi/strain71.txt             CARD cross-check
├── virulence/vfdb.tsv           virulence factors
├── figures/amr_gene_map.png     resistance gene map on the chromosome
└── summary.md                   summary tables
manifests/paper_comparison.tsv   parameter-by-parameter comparison with the report
```

The three figures below are committed outputs of the solution, built from the data of this run.

![Map of acquired resistance genes on the 6.59 Mb chromosome](./imgs/pa-st1971-amr-gene-map.png)

*Figure 3 — Positions of the acquired resistance genes and four point mutations on the 6.59 Mb chromosome; the `tmexC`–`tmexD2`–`toprJ` cluster sits around 1.47 Mb. Source: `results/figures/amr_gene_map.png`.*

![Resistance gene copies in strain 71, split by antibiotic class](./imgs/pa-st1971-amr-classes.png)

*Figure 4 — Resistance gene copies in strain 71, split by antibiotic class. Source: `results/figures/amr_classes.png`.*

![Resistance gene heatmap of the 13 ST1971 genomes, rows ordered by gene profile, columns grouped by antibiotic class](./imgs/pa-st1971-arg-heatmap.png)

*Figure 5 — Acquired resistance genes across the 13 ST1971 genomes: the Fig 1B form rebuilt for the 13 genomes with public assemblies. Rows are ordered by gene profile, columns are grouped by antibiotic class, and the colour scale is copy number (0–3, capped at 3). Source: `results/heatmap/arg_heatmap.png`, AMRFinderPlus 4.0.19, database 2025-07-16.1.*

On an 8-CPU system, once the environments and databases are in place, the whole run takes only a few minutes. Databases such as AMRFinderPlus and CARD are extracted directly from the public Omicslab workspace, so there is no need to download them from their original sources again; when run independently on a personal machine, the code automatically switches to downloading from the original servers. A detailed step-by-step guide is provided in the repository's `README.md`.

For a single isolate, the compute cost is almost negligible. For example, an equivalent task running the `nf-core/bacass` workflow (with the `test_full` profile) on 16 CPU, 32 GB RAM and 100 GB storage took 19 minutes at a total cost of only **3,184 VND** — comprising 2,841 VND of compute and 343 VND of platform fee ([details in the run write-up](/en/blogs/bacass-test-full-19-minutes)). This is the actual figure for one specific run, not a fixed price list, but it reflects an important reality about cost scale: compute capacity is not the most expensive barrier. The largest fixed cost actually lies in data collection, database maintenance and the time of research staff.

However, when scaled up to epidemiological surveillance — thousands of individual genomes, or thousands of metagenome samples if the goal is to survey a whole microbial community — the hard problem shifts from specialist analysis to system operations: keeping tool versions in sync, managing databases, allocating resources per batch and keeping full records to guarantee reproducibility. This is precisely the work the public platform takes over; meanwhile, framing the scientific question, interpreting results and biological validation remain with the research group.

To ensure a large dataset (cohort) can fully reproduce its results at any time, the operational workflow needs to converge on three core elements:

1. **Batch management and the LIMS/Cohort system.** Samples are grouped by cohort, the samplesheet is generated automatically, and the analysis workflow is triggered automatically from a saved configuration. For example, 1,200 samples are 1,200 batches of one sample each, all using one standard configuration (manifest) and running in parallel as capacity allows. The number 1,200 here is a scaling multiplication from a single run, not a rigid commitment about completion time.
2. **A standard configuration file (manifest) for each batch.** The manifest stores all information about the pipeline version, run parameters, resource configuration and data paths — this is precisely the technical evidence a reviewer needs to reproduce that result exactly.
3. **One agreed counting rule for the whole cohort.** If the first batch records 19 genes but a later batch reports only 18 simply because a partial match (`PARTIALP`) was dropped, that difference has no biological meaning. Therefore the counting rule, database version and filtering thresholds must be locked into the manifest file, rather than depending on the operator's actions or memory.

![Diagram: each sample is one batch, batches run at the same time on GreenNode, and the ellipsis stands for the remaining queued jobs](./imgs/pa-st1971-platform-job.png)

*Figure 6 — Each sample is one batch, with batch size 1. Batches run at the same time on GreenNode (samples 01, 02 … 11, 12); the ellipsis stands for the remaining ones, started as capacity frees. Each batch reads its sample from the bucket and writes results back. A launch form and manifest instead of a command line, a bucket instead of a local disk. Diagram: Omicslab.*

Read the diagram in three steps: the form chooses the pipeline, tag and resources; the bucket holds inputs and results; each sample goes into its own batch, and the batches run in parallel on GreenNode, each writing to `analysis/<sample>/`. There is no queue to manage, no mount path to keep in sync, and no container to install.

On the Omicslab platform, the `nf-core/bacass` workflow handles genome assembly and annotation, while `nf-core/funcscan` performs resistance gene and virulence factor screening. All databases and packaged environments (containers) carry fixed version tags, ensuring that rerunning the same tag always calls the same original toolset. If you are not yet familiar with the nf-core and Nextflow ecosystem, you can consult [How to run nf-core pipelines on the Omicslab platform](/en/blogs/how-to-run-nf-core-pipelines-on-omicslab) to grasp the underlying concepts before starting the hands-on steps.

:::note
**Data security note.** Human genetic data and clinical medical records are outside the processing scope of the public platform. For these sensitive data types, the appropriate solution is to deploy a self-operated system on the research organisation's own infrastructure (see [Custom solutions](/en/solutions/custom-solutions) for details).
:::

:::note
**Need a consultation?** A study like this still requires substantial custom analysis work: assembling the 12 missing read sets, re-choosing thresholds and database versions for each question, comparing against clinical data, and turning the results into a conclusion that can be used. Omicslab can advise on that work and take it on. Send the sample count, data type and research question to [contact@omicslab.io](mailto:contact@omicslab.io) or through the [contact page](/en/contact) to discuss the scope before starting.
:::

## References

- Nguyen et al. (2026), *Journal of Global Antimicrobial Resistance* 48:127–130 — [doi:10.1016/j.jgar.2026.03.007](https://doi.org/10.1016/j.jgar.2026.03.007)
- Feldgarden et al. (2021), *Scientific Reports* 11(1):12728 — [doi:10.1038/s41598-021-91456-0](https://doi.org/10.1038/s41598-021-91456-0)
- Alcock et al. (2023), *Nucleic Acids Research* 51(D1):D690–D699 — [doi:10.1093/nar/gkac920](https://doi.org/10.1093/nar/gkac920)
- Pereira-Dias et al. (2021), *The Journal of Infectious Diseases* 224(Suppl 7):S840–S847 — [doi:10.1093/infdis/jiab398](https://doi.org/10.1093/infdis/jiab398)
- `pa-st1971-amr-reanalysis` — [github.com/vieomics/solutions/tree/main/pa-st1971-amr-reanalysis](https://github.com/vieomics/solutions/tree/main/pa-st1971-amr-reanalysis)
- `nf-core/bacass` — [nf-co.re/bacass](https://nf-co.re/bacass); `nf-core/funcscan` — [nf-co.re/funcscan](https://nf-co.re/funcscan)
- Cover image: [Scientist with a Petri dish](https://commons.wikimedia.org/wiki/File:Scientist_with_a_Petri_dish_(Unsplash).jpg) — Drew Hays, Wikimedia Commons, CC0
