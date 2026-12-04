---
slug: amplicon-otu-vs-asv
title: "OTUs and ASVs: what the difference means for a result"
description: "Operational taxonomic units and amplicon sequence variants define the unit of analysis differently. This post covers what clustering removed, what exact variants preserve, and why the choice changes some conclusions but not others."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/amplicon-otu-vs-asv-cover.jpg
---

:::info
Every amplicon study has to decide what counts as one taxon in its tables. For a long time the answer was an operational taxonomic unit: reads grouped at a similarity threshold, usually 97%. Amplicon sequence variants, produced by denoising rather than clustering, replaced that step in many current pipelines. The two choices produce different tables from the same reads, and this post describes what changes and what does not.
:::

## Two ways to define a unit

An OTU is defined by a threshold. Reads are compared with each other, grouped when they are similar enough, and the group is represented by a consensus or a chosen centroid sequence. An ASV is defined by the sequence itself: denoising estimates which distinct biological sequences are present and discards the rest as error. The first approach compresses variation deliberately; the second tries to resolve it.

Neither definition is a species. Both are operational units, and the word "taxon" in a results table is shorthand for one of them.

## What clustering did

Clustering at 97% was a reasonable response to sequencing error: at that time, most differences below 3% could not be distinguished from noise, and collapsing them made the table stable. The cost was resolution. Two distinct organisms differing by one or two nucleotides in the amplified region were merged, and the merged unit was often labelled with a genus name that neither organism necessarily belonged to. The threshold was also applied to a region, not to a genome, so the effective resolution varied with the region chosen.

## What exact variants change

Denoising, as implemented in DADA2 or Deblur, models the error process and retains sequences that are unlikely to be errors. The practical consequences are that ASVs are comparable across runs and studies without re-clustering, that the table is not dependent on a clustering threshold, and that rare variants remain visible. The cost is that the number of units rises, which affects diversity estimates and multiple-testing correction.

There is a less obvious consequence: intragenomic variation. A single genome can carry 16S copies that differ by a few nucleotides, and a method that resolves single nucleotides can split one organism into several ASVs. Schloss and colleagues described this effect and argued that it inflates richness in some datasets. The split is not an error in the denoising model; it reflects real sequence variation that the OTU approach had been hiding.

## The 97% threshold in context

Edgar re-examined the 97% figure and estimated that the threshold corresponding to a species-level grouping is closer to 99% for the regions commonly used. That analysis does not mean 99% clustering is correct; it means the original number was a compromise that has been repeated long after its justification changed. The useful lesson is that a threshold should be stated and justified for the region and the question, not inherited.

| Property | OTU at 97% | ASV |
|---|---|---|
| Unit defined by | Similarity threshold | Observed sequence after denoising |
| Resolution | Coarser; merges close variants | Single-nucleotide |
| Comparability across studies | Requires re-clustering | Table can be merged directly |
| Effect of sequencing error | Absorbed into the cluster | Removed by the error model |
| Known artefact | Merges distinct taxa | Can split one genome across copies |

*Table 1 — How the two unit definitions differ in practice.*

## Consequences for a comparison

The choice changes absolute richness, and it changes the identity of low-abundance units. It changes conclusions much less when the question is about dominant taxa, community-level structure, or a treatment effect carried by a well-resolved genus. It changes conclusions more when the signal sits in closely related organisms, or when a study compares its own table with a published one produced under a different convention.

One comparison on freshwater mussel gut, sediment and seston communities found that the choice of pipeline changed alpha and beta diversity and the ecological signal detected, most strongly for richness and other presence/absence indices, and that rarefaction narrowed the gap between the OTU and ASV outputs. In that dataset the OTU threshold (97% versus 99%) and rarefaction mattered less than the pipeline itself (Chiarello et al., 2022).

![Richness (number of units per sample) and Shannon diversity for mussel gut, sediment and seston communities analysed as ASVs, 97%-OTUs and 99%-OTUs at 1,000, 2,000 and 3,000 sequences per sample and without rarefaction; richness rises with the clustering threshold, while Shannon diversity differs less between the three definitions](./imgs/otu-asv-chiarello2022-fig2.jpg)

*Figure — The unit count moves more than the diversity pattern: boxplots of richness and Shannon diversity per sample for the same three community types processed as ASVs, 97%-OTUs and 99%-OTUs, at four rarefaction depths. In these data the 97%-OTU tables hold several times more units per sample than the ASV tables, and the gap narrows under rarefaction. From Chiarello M, McCauley M, Villéger S, Jackson CR, "Ranking the biases: the choice of OTUs vs. ASVs in 16S rRNA amplicon data analysis has stronger effects on diversity measures than rarefaction and OTU identity threshold", _PLoS ONE_ 17(2):e0264443, 2022, Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC8870492](https://pmc.ncbi.nlm.nih.gov/articles/PMC8870492/figure/pone.0264443.g002/); resized to 1,200 px wide, otherwise unchanged.*

For a meta-analysis, ASVs are easier to combine, but combining them across studies still requires the same primers and the same region. An ASV table from V4 data cannot be merged with a V3–V4 table, whatever the unit definition.

## Choosing and reporting

ASVs are used for new work, because the table is reproducible and comparable, and because the alternative requires a threshold that would have to be defended. The denoising parameters, the region and primers, and the number of reads retained after filtering are reported. When a result depends on the unit definition, this is stated, and where a published OTU table is reused its original units are kept rather than converted.

## Practice

Length statistics are the first check before any classification decision. The example writes 50 full-length amplicons and asks `seqkit stats` for the summary, which is the same command you would run on a real run.

![Workflow: amplicons through seqkit stats to length and N50](./imgs/16s-workflow.svg)

*Figure — N50 answers a narrower question than the classifier: did the run produce full-length amplicons at all?*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/seqkit-16s-stats
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/amplicons.fasta
seqkit stats -a data/amplicons.fasta
```

Expected summary (columns trimmed):

```text
num_seqs  sum_len  min_len  avg_len  max_len  N50
50        68,408   1,206    1,368.2  1,589    1,347
```

The synthetic sequences are random, so GC is near 50% and there are no gaps; on real data the same command exposes fragmentation, short reads and length distributions that a classification table hides.

Full example: [seqkit-16s-stats](https://github.com/vieomics/solutions/tree/main/seqkit-16s-stats).

## On the platform

Amplicon denoising and feature tables are produced by [nf-core/ampliseq](https://nf-co.re/ampliseq), which supports DADA2 and implements the filtering, denoising and chimera removal steps as configurable stages. On Omicslab the parameters and the resulting feature table are stored with the run, so the unit definition behind a figure can be checked later.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs microbiome analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Callahan BJ, McMurdie PJ, Holmes SP. Exact sequence variants should replace operational taxonomic units in marker-gene data analysis. *ISME J.* 2017;11(12):2639–2643. [doi:10.1038/ismej.2017.119](https://doi.org/10.1038/ismej.2017.119)
- Callahan BJ, McMurdie PJ, Rosen MJ, Han AW, Johnson AJA, Holmes SP. DADA2: high-resolution sample inference from Illumina amplicon data. *Nat Methods.* 2016;13(7):581–583. [doi:10.1038/nmeth.3869](https://doi.org/10.1038/nmeth.3869)
- Edgar RC. Updating the 97% identity threshold for 16S ribosomal RNA OTUs. *Bioinformatics.* 2018;34(14):2371–2375. [doi:10.1093/bioinformatics/bty113](https://doi.org/10.1093/bioinformatics/bty113)
- Schloss PD, et al. Amplicon sequence variants artificially split bacterial genomes into separate clusters. *mSphere.* 2021;6(4):e00191-21. [doi:10.1128/mSphere.00191-21](https://doi.org/10.1128/mSphere.00191-21)
- Amir A, McDonald D, Navas-Molina JA, Kopylova E, Morton JT, Zech Xu Z, Kightley EP, Thompson LR, Hyde ER, Gonzalez A, Knight R. Deblur rapidly resolves single-nucleotide community sequence patterns. *mSystems.* 2017;2(2):e00191-16. [doi:10.1128/mSystems.00191-16](https://doi.org/10.1128/mSystems.00191-16)
- Chiarello M, McCauley M, Villéger S, Jackson CR. Ranking the biases: the choice of OTUs vs. ASVs in 16S rRNA amplicon data analysis has stronger effects on diversity measures than rarefaction and OTU identity threshold. *PLoS ONE.* 2022;17(2):e0264443. [doi:10.1371/journal.pone.0264443](https://doi.org/10.1371/journal.pone.0264443)
