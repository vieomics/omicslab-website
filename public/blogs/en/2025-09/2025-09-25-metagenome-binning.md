---
slug: metagenome-binning
title: "Binning a metagenome assembly into MAGs"
description: "Binning uses sequence composition and coverage to group contigs into population genomes. This post covers the signals, the tools, the refinement steps, and the populations that binning tends to miss."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenome-binning-cover.jpg
---

:::info
A metagenome assembly is a mixture of contigs from many organisms, and binning is the step that groups them into draft genomes, usually called metagenome-assembled genomes or MAGs. The grouping relies on two signals: the composition of the sequence and its coverage across samples. A bin is a hypothesis about a population, not a finished genome, and its quality has to be judged before it is used.
:::

## Assembly before binning

Binning can only work with what the assembler produced. metaSPAdes is a common choice for short reads; MEGAHIT is faster on large or complex datasets. Reads can be assembled per sample or co-assembled across samples, and the choice changes what binning can see. Co-assembly can improve coverage-based separation and connect low-abundance populations across samples, but it also increases complexity and memory use. Long reads, where available, give longer contigs and better resolution of repeats, at a higher cost per base.

## The signals binning uses

Two properties distinguish contigs from different genomes. The first is composition, usually summarised as k-mer frequencies, which reflect the genome's G+C content and codon usage. The second is coverage: a genome tends to have similar coverage across its contigs, and that coverage changes coherently between samples.

![The binning concept: contigs from a metagenome assembly are separated by domain, reduced by k-mer frequency analysis to points that cluster by composition, and iteratively clustered into genome bins, with each contig's final assignment checked against composition, coverage and homology](./imgs/binning-signals-autometa.jpg)

*Figure 1 — Composition-driven binning in one picture: assembly contigs are reduced by k-mer frequency analysis and clustered, and each contig's assignment is finally judged against composition, coverage and homology. From Miller IJ, Rees ER, Ross J, et al., "Autometa: automated extraction of microbial genomes from individual shotgun metagenomes", *Nucleic Acids Research* 47(10):e57 (2019), Figure 1, CC BY 4.0, [PMC6547426](https://pmc.ncbi.nlm.nih.gov/articles/PMC6547426/figure/F1/); unchanged.*

MetaBAT2 combines composition and coverage in a probabilistic model and is fast on large assemblies. CONCOCT clusters contigs on composition and coverage with a Gaussian mixture model. MaxBin2 adds marker-gene information to composition and coverage. Because the methods make different assumptions, an ensemble such as DAS Tool is often used to select and merge the best bins from several runs.

## From bins to genomes

Bins are refined before they are reported. Contigs with aberrant coverage or composition are removed, and bins that overlap are checked for shared marker genes. Redundant bins across samples are dereplicated, commonly with dRep, so that one representative stands for a set of near-identical genomes. Taxonomy is assigned with GTDB-Tk, and abundance is estimated by mapping reads back to each MAG.

![The metaWRAP workflow: read QC, assembly, binning with three binners, bin refinement, reassembly, and taxonomy, abundance and functional annotation steps](./imgs/binning-refinement-metawrap.jpg)

*Figure 2 — Where refinement sits in the pipeline: bins from several binners are merged, refined and reassembled before taxonomy, abundance and annotation are estimated. From Uritskiy GV, DiRuggiero J and Taylor J, "MetaWRAP—a flexible pipeline for genome-resolved metagenomic data analysis", *Microbiome* 6 (2018), Figure 1, CC BY 4.0, [PMC6138922](https://pmc.ncbi.nlm.nih.gov/articles/PMC6138922/figure/Fig1/); unchanged.*

## What binning cannot separate

Binning recovers the dominant strain of a population, not every strain. Microdiversity within a bin is collapsed, and two closely related organisms with similar composition and coverage may end up in one bin. Populations below roughly one percent of the community are difficult to assemble and bin with short reads. Repeats, mobile elements and horizontally transferred regions can pull contigs into the wrong bin, and eukaryotic and viral genomes need different handling. These are limits of the data, not only of the software.

| Signal | Example method | Assumption and limitation |
|---|---|---|
| K-mer composition | MetaBAT2, CONCOCT | Stable within a genome; weak between closely related strains |
| Coverage across samples | MetaBAT2, CONCOCT | Genomes have coherent coverage; fails with one sample |
| Marker genes | MaxBin2, DAS Tool | Conserved genes are present once; incomplete in novel lineages |
| Ensemble selection | DAS Tool | Depends on the quality of the input bins |

*Table 1 — The signals used for binning and the assumption behind each one.*

## Practice

Binning is composition plus coverage, and sixteen toy contigs are enough to watch both signals work. The example reduces each contig to GC, three tetranucleotide frequencies and coverage in three samples, then merges contigs under a distance cutoff.

![Workflow: contigs through features, binning and MAG quality check to draft population genomes](./imgs/metagenome-binning-workflow.svg)

*Figure — The step the example skips is the assembly; everything from features onwards is what the script shows.*

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run binning
```

Expected output:

```text
bin	n_contigs	total_length	mean_gc	cov_s1/s2/s3	contigs
bin_1	6	215500	0.350	9.2/9.3/9.2	B1,B2,B3,B4,B5,X1
bin_2	5	153000	0.644	20.4/20.6/20.2	A1,A2,A3,A4,A5
bin_3	4	145000	0.501	3.0/3.0/3.0	C1,C2,C3,C4

unassigned	M1	no contig within cutoff	2.2
```

- Each bin has coherent coverage across the three samples — the signature the post describes for a real population, and the first thing to check in a bin's favour.
- X1 shares bin 1's composition but runs at roughly twice its coverage (15.1–15.8 versus ~8): composition pulled it in, and it is exactly the contig a coverage check should flag before the bin is used.
- M1 matches no bin. Plasmids and mobile elements often end up unassigned or in the wrong bin, and a list of unassigned contigs is part of the result, not an error.
- Bin 3 sits at ~3× coverage and 145 kb: small, low-abundance bins are where short-read binning loses populations, and where completeness and contamination become unstable.

Full example: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## On the platform

Assembly, binning, refinement and quality assessment run together in [nf-core/mag](https://nf-co.re/mag), which includes metaSPAdes, MEGAHIT, MetaBAT2, DAS Tool, CheckM and GTDB-Tk. On Omicslab the workflow runs as an analysis job, and the bins, quality reports and parameters are kept with the run so that a MAG can be traced back to the sample and settings that produced it.

:::info
**Have your own data?** Omicslab runs metagenomic analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Parks DH, Rinke C, Chuvochina M, et al. Recovery of nearly 8,000 metagenome-assembled genomes substantially expands the tree of life. *Nat Microbiol.* 2017;2(11):1533–1542. [doi:10.1038/s41564-017-0012-7](https://doi.org/10.1038/s41564-017-0012-7)
- Kang DD, Li F, Kirton E, et al. MetaBAT 2: an adaptive binning algorithm for robust and efficient genome reconstruction from metagenome assemblies. *PeerJ.* 2019;7:e7359. [doi:10.7717/peerj.7359](https://doi.org/10.7717/peerj.7359)
- Alneberg J, Bjarnason BS, de Bruijn I, et al. Binning metagenomic contigs by coverage and composition. *Nat Methods.* 2014;11(11):1144–1146. [doi:10.1038/nmeth.3103](https://doi.org/10.1038/nmeth.3103)
- Sieber CMK, Probst AJ, Sharrar A, et al. Recovery of genomes from metagenomes via a dereplication, aggregation and scoring strategy. *Nat Microbiol.* 2018;3(7):836–843. [doi:10.1038/s41564-018-0171-1](https://doi.org/10.1038/s41564-018-0171-1)
- Nurk S, Meleshko D, Korobeynikov A, Pevzner PA. metaSPAdes: a new versatile metagenomic assembler. *Genome Res.* 2017;27(5):824–834. [doi:10.1101/gr.213959.116](https://doi.org/10.1101/gr.213959.116)
