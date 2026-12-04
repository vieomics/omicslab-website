---
slug: silva-database-16s
title: "SILVA and reference databases for 16S assignment"
description: "SILVA supplies the reference sequences and taxonomy behind most 16S assignments. This post covers how the database is built, how a classifier uses it, and how to report an assignment without overstating it."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/silva-database-16s-cover.jpg
---

:::info
A 16S study usually ends with a table of names, and most of those names were produced by comparing short reads against a reference database. SILVA is one of the frameworks most often used for that step. This post describes what the database contributes, how its taxonomy relates to other frameworks, and which parts of an assignment are worth reporting. A name produced this way is an inference from a model, not a direct observation of the organism.
:::

## What the database decides

A classifier does not read a species name off a sequence. It compares the amplicon with labelled reference sequences and returns the closest label that the model supports, together with a confidence value. The database therefore fixes the vocabulary of the study: which taxa exist in the output, at which ranks, and how much of the known diversity is represented at all. Two studies that used different releases can describe the same community with different names, and that difference is sometimes taxonomic rather than biological.

## How SILVA is assembled

SILVA collects small- and large-subunit rRNA sequences from the public nucleotide archives, aligns them, and maintains a taxonomy over the alignment. The alignment is the durable part: it places a query in a common coordinate system, which is what makes a comparison between distant sequences possible at all. Releases are versioned, and each release changes both the sequences and the labels. For that reason the release number belongs in the methods section and in the figure legends.

Reproducibility of the download matters as much as the choice of release. Tools such as RESCRIPt record how sequences were filtered, how the taxonomy was reformatted and how a classifier was trained, so that the same database can be rebuilt later. In practice, the most common source of irreproducibility in this step is not the database release but an undocumented custom formatting step applied after download.

A published implementation shows the shape of that record: the SILVA release is downloaded, its taxonomy parsed into a QIIME 2 taxonomy type, then filtered, dereplicated and evaluated against a trained classifier before use (Robeson et al., 2021).

![Schematic of reference-database curation in RESCRIPt: source data enters through get-silva-data or get-ncbi-data, is formatted with degap-seqs, reverse-transcribe and parse-silva-taxonomy, stored as QIIME 2 sequence and taxonomy types, then filtered, dereplicated and evaluated](./imgs/silva-rescript-robeson2021-fig1.jpg)

*Figure — The database is a workflow before it is a file: RESCRIPt groups the acquisition, formatting, filtering and evaluation actions that turn a SILVA download into the sequence and taxonomy pair from which a classifier is trained. The SILVA-specific entry points are get-silva-data and parse-silva-taxonomy; evaluate-taxonomy, evaluate-seqs and evaluate-fit-classifier test the label set and the trained classifier, not the sequences alone. From Robeson MS, O'Rourke DR, Kaehler BD, Ziemski M, Dillon MR, Foster JT, Bokulich NA, "RESCRIPt: reproducible sequence taxonomy reference database management", _PLoS Computational Biology_ 17(11):e1009581, 2021, Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC8601625](https://pmc.ncbi.nlm.nih.gov/articles/PMC8601625/figure/pcbi.1009581.g001/); resized to 1,400 px wide, otherwise unchanged.*

## Taxonomy is a guide, not a tree

SILVA maintains its taxonomy separately from GTDB and NCBI, so the names differ at most ranks. GTDB places the same organisms in Pseudomonadota where SILVA writes Proteobacteria; the rank boundaries also differ. Neither framework is simply wrong, but mixing names from two of them in one discussion tends to produce confusion. Some SILVA lineages are polyphyletic by construction, and the taxonomy is best read as a navigation aid rather than a phylogenetic hypothesis.

For cross-study comparison, names are usually mapped at family or genus level, after checking that the two frameworks agree there. Above genus, the frameworks are close enough for most ecological statements; below genus, the label often depends on which reference genomes happened to be included.

## Choosing a region and a classifier

The V3–V4 and V4 regions are the most common targets, and the choice constrains what can be recovered. A naive Bayes classifier trained on the same region, such as the q2-feature-classifier implementation, is the usual approach; a classifier trained on full-length sequences and applied to short reads performs less well. Confidence thresholds trade sensitivity against specificity, and a threshold that is reasonable for one environment may leave a large fraction of soil or marine reads unassigned.

Copy number is a further limit. The 16S gene is present in one to fifteen copies per genome depending on the taxon, so read counts reflect both abundance and gene copy number. Assignment gives a composition, not a census of cells.

## Where assignments fail

Assignment fails in predictable places: lineages with no close relative in the database, groups that are poorly amplified by the chosen primers, and reads that span a region where the reference alignment is sparse. A genus-level call from a family-level match is a common overreach. An unassigned fraction is treated as a result in its own right and reported per rank, because a study that leaves 40% of reads unassigned at genus level is describing a different community from one that leaves 5%.

| Database | Scope | Taxonomic framework | Typical use |
|---|---|---|---|
| SILVA | SSU and LSU rRNA, all three domains | Curated separately from GTDB and NCBI | 16S and 18S amplicon assignment |
| Greengenes2 | 16S and metagenomic references | Aligned with GTDB labels | Studies that also use GTDB tools |
| GTDB (16S) | Genome-derived 16S | Rank-normalised, genome-based | Consistency with MAG-based work |

*Table 1 — Three reference frameworks commonly used for 16S assignment.*

## Reporting an assignment

A defensible methods paragraph names the database and release, the amplified region and primers, the classifier and its confidence threshold, and the fraction of reads left unassigned at each rank. Results should stay at the rank the classifier actually supports: a family-level match should not be written as a genus in the text. Keeping the reference database, the trained classifier and the assignment table together makes the analysis checkable by someone else, which is the point of reporting it in detail.

## Practice

Assignment is a comparison against a reference, and a tiny reference table makes the mechanics visible. The example keeps six SILVA-like references of one toy region and six amplicons, reports the closest reference for each, and truncates the label to the rank the identity supports.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run assign
```

Expected output:

```text
asv	reads	best_ref	identity	assigned_at	taxonomy_assigned
ASV1	1200	REF01	1.000	species	Bacteria;Pseudomonadota;Gammaproteobacteria;Enterobacterales;Enterobacteriaceae;Escherichia;Escherichia coli
ASV2	800	REF02	0.988	genus	Bacteria;Pseudomonadota;Gammaproteobacteria;Enterobacterales;Enterobacteriaceae;Salmonella
ASV3	400	REF03	0.988	genus	Bacteria;Pseudomonadota;Gammaproteobacteria;Enterobacterales;Enterobacteriaceae;Enterobacter
ASV4	150	REF04	0.800	unassigned	Unassigned
ASV5	900	REF05	1.000	species	Bacteria;Bacteroidota;Bacteroidia;Bacteroidales;Bacteroidaceae;Bacteroides;Bacteroides fragilis
ASV6	300	REF06	0.988	genus	Bacteria;Bacillota;Bacilli;Lactobacillales;Lactobacillaceae;Lactobacillus

reads assigned	3600	150	unassigned	96.0%
```

- An exact match reports the full label including species; a single mismatch stays at genus (0.988), and the identity threshold decides the rank, not the wish.
- ASV4 finds no reference within any threshold and stays unassigned, even though its best hit is still reported. The unassigned fraction is part of the result, as the post argues.
- The label is only as good as the reference set: with a different release, an unassigned query can acquire a name with no change in the community. The release belongs in the methods.
- The toy classifier is a sequence comparison; real ones use alignments and confidence models — but the reporting logic, database, rank, threshold and unassigned fraction, is the same.

Full example: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## On the platform

Amplicon assignment runs through [nf-core/ampliseq](https://nf-co.re/ampliseq), which exposes the reference database, the classifier and the confidence threshold as parameters. On Omicslab the pipeline runs as an analysis job, and the database release is recorded with the results so that a later re-run can reproduce it.

:::info
**Have your own data?** Omicslab runs microbiome analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Quast C, Pruesse E, Yilmaz P, Gerken J, Schweer T, Yarza P, Peplies J, Glöckner FO. The SILVA ribosomal RNA gene database project: improved data processing and web-based tools. *Nucleic Acids Res.* 2013;41(D1):D590–D596. [doi:10.1093/nar/gks1219](https://doi.org/10.1093/nar/gks1219)
- Glöckner FO, Yilmaz P, Quast C, Gerken J, Beccati A, Ciuprina A, Bruns G, Yarza P, Peplies J, Westram R, Ludwig W. 25 years of serving the community with ribosomal RNA gene reference databases and tools. *J Biotechnol.* 2017;261:169–176. [doi:10.1016/j.jbiotec.2017.06.1198](https://doi.org/10.1016/j.jbiotec.2017.06.1198)
- Robeson MS, O'Rourke DR, Kaehler BD, Ziemski M, Dillon MR, Foster JT, Bokulich NA. RESCRIPt: Reproducible sequence taxonomy reference database management. *PLoS Comput Biol.* 2021;17(11):e1009581. [doi:10.1371/journal.pcbi.1009581](https://doi.org/10.1371/journal.pcbi.1009581)
- Bokulich NA, Kaehler BD, Rideout JR, Dillon M, Bolyen E, Knight R, Huttley GA, Caporaso JG. Optimizing taxonomic classification of marker-gene amplicon sequences with QIIME 2's q2-feature-classifier plugin. *Microbiome.* 2018;6:90. [doi:10.1186/s40168-018-0470-z](https://doi.org/10.1186/s40168-018-0470-z)
- McDonald D, Jiang Y, Balaban M, Cantrell K, Zhu Q, Gonzalez A, Morton JT, Nicolaou G, Parks DH, Karst SM, Albertsen M, Hugenholtz P, DeSantis T, Song SJ, Bartko A, Havulinna AS, Jousilahti P, Cheng S, Inouye M, Niiranen T, Jain M, Salomaa V, Knight R, Lahti L. Greengenes2 unifies microbial data in a single reference tree. *Nat Biotechnol.* 2024;42(5):715–718. [doi:10.1038/s41587-023-01845-1](https://doi.org/10.1038/s41587-023-01845-1)
