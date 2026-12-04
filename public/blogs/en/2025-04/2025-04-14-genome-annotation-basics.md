---
slug: genome-annotation-basics
title: "From contigs to annotated genes: what annotation produces and what it assumes"
description: "Annotation turns an assembly into gene coordinates, protein sequences and proposed functions. This post follows the steps, the evidence behind each call, and the parts that remain inference."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/genome-annotation-basics-cover.jpg
---

:::info
An assembled genome is a sequence; an annotated genome is a set of statements about that sequence. Annotation predicts where genes begin and end, translates them, and attaches names taken from other organisms. Each of those steps is inference from a model or a database, and the confidence behind a gene call is usually lower than the tidy format of the output suggests.
:::

## Two inputs and one coordinate system

Annotation takes the assembly in FASTA and a small set of parameters for the organism: genetic code, expected coding density, and models for rRNA and tRNA. In bacteria the assembly is often a few dozen contigs and the gene model needs no introns; in eukaryotes it is thousands of contigs and exon structure dominates the problem.

The output is GFF3, which records each feature as a contig, a start, an end and a strand, with attributes such as `ID` and `Parent`. One gene appears as several features — gene, mRNA, CDS — and the `Parent` links are what keep them together. Tools read those links with different strictness, so a GFF3 that looks complete can lose exon structure on the way into a viewer.

## Calling coding sequences

Bacterial gene finding is comparatively constrained. Prodigal trains a Markov model on the input sequence, scores candidate start sites and reports one coding sequence per locus. Coding density in a typical bacterium is high — often 85–90% of the chromosome — so most of the sequence is accounted for before any database is consulted.

![A six-frame translation of one DNA stretch](./imgs/six-frame-translation-orf.jpg)

*Figure — What a gene caller starts from: both strands of one DNA stretch read in three frames each, giving six sets of candidate open reading frames bounded by start and stop codons; the highlighted rows are the longest, which the predictor would score and narrow to one call per locus. Own-work diagram by Thatsonginc, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Open_reading_frame.jpg), public domain.*

Eukaryotic prediction is less forgiving. Exons are short, introns long, and one locus may yield several transcripts. Predictors combine ab initio models with evidence from RNA sequencing and protein alignments, and changing the evidence usually changes the gene set more than changing the algorithm does.

![Schematic of a eukaryotic gene with exons, introns and UTRs](./imgs/gene-structure-exon-intron.svg)

*Figure — The structure eukaryotic prediction has to reconstruct: exons carrying the coding sequence (CDS), interrupted by introns, with untranslated regions (UTR) at both ends. Traced by Stannered after a diagram by Daycd, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gene_structure.svg), licence CC BY-SA 3.0.*

## Attaching a function

A predicted protein is searched against reference sets — NCBI's non-redundant proteins, Pfam and TIGRFAM domain models, Swiss-Prot, KEGG — and the best hit transfers its name, EC number and GO terms. The transfer assumes that sequence similarity implies function. That assumption is useful and frequently approximate.

In bacterial genomes a sizeable fraction of genes carries no reliable assignment and is reported as hypothetical or uncharacterised, often a quarter to a third depending on the database and the stringency applied. We treat that as a result rather than a gap, and we do not promote the nearest named homologue into a function without inspecting the alignment.

## Where the inference is weakest

Pseudogenes and frameshifts are the usual trouble. A single-base indel in a homopolymer can split one gene into two or truncate it, and predictors report both fragments without complaint. Genes at contig ends are partial by construction, and rRNA operons — repeated, highly similar, and often collapsed during assembly — are frequently under-annotated or merged.

Overlapping genes and very short open reading frames sit at the edge of what the models support. Mobile elements contribute genuine genes, such as transposases and resolvases, alongside fragments that no longer encode a protein.

## Files and checks

| File | Content | Check we apply |
|---|---|---|
| `.gff3` | feature coordinates and attributes | every CDS has a parent mRNA and a gene |
| `.faa` | translated proteins | internal stops, unexpected length |
| `.ffn` | nucleotide sequences of genes | coordinates match the assembly |
| `.tsv` | one row per feature | locus tags are unique and stable |

*Table 1 — Output of a bacterial annotation, and the check we apply to each file.*

Locus tags are worth a sentence of their own. They are the only stable handle between runs, and regenerating an annotation with a different tool or database version usually changes them, which breaks any table keyed on the old identifiers.

## Practice

The contig is synthetic but bacterial in shape: five ORFs with start and stop codons, separated by random sequence. Prokka then predicts and annotates them, and the report shows both what it found and what it could not name.

![Workflow: contigs through Prokka to GFF and protein FASTA](./imgs/prokka-workflow.svg)

*Figure — Prediction and annotation are separate steps; the second one depends on a database.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/annotation-prokka
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/contigs.fa
prokka data/contigs.fa --outdir results/prokka --prefix demo --kingdom Bacteria
```

Expected summary in `results/prokka/demo.txt`:

```text
contigs: 1
bases: 4290
CDS: 5
```

All five planted ORFs are found. Their product names are mostly "hypothetical protein" because the sequences are random — GenBank has nothing to match. That is the honest reading of an annotation: a CDS call is a prediction, a product name is a database lookup.

Full example: [annotation-prokka](https://github.com/vieomics/solutions/tree/main/annotation-prokka).

## On the platform

Assembly and annotation can run as one workflow with [nf-core/bacass](https://nf-co.re/bacass). It annotates with Prokka by default and can be switched to Bakta, DFAST or LIFTOFF, while QUAST and BUSCO run on the same assembly, so the gene count and the assembly metrics are reported together. On Omicslab it runs as an Analysis job, and the tool and database versions are recorded in the MultiQC report.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs assembly and annotation on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Hyatt D, Chen GL, LoCascio PF, Land ML, Larimer FW, Hauser LJ. Prodigal: prokaryotic gene recognition and translation initiation site identification. *BMC Bioinformatics.* 2010;11:119. [doi:10.1186/1471-2105-11-119](https://doi.org/10.1186/1471-2105-11-119)
- Seemann T. Prokka: rapid prokaryotic genome annotation. *Bioinformatics.* 2014;30(14):2068–2069. [doi:10.1093/bioinformatics/btu153](https://doi.org/10.1093/bioinformatics/btu153)
- Schwengers O, Jelonek L, Dieckmann MA, Beyvers S, Blom J, Goesmann A. Bakta: rapid and standardized annotation of bacterial genomes via alignment-free sequence identification. *Microbial Genomics.* 2021;7(11):000685. [doi:10.1099/mgen.0.000685](https://doi.org/10.1099/mgen.0.000685)
- Tatusova T, DiCuccio M, Badretdin A, et al. NCBI prokaryotic genome annotation pipeline. *Nucleic Acids Research.* 2016;44(14):6614–6624. [doi:10.1093/nar/gkw569](https://doi.org/10.1093/nar/gkw569)
- `nf-core/bacass` — [nf-co.re/bacass](https://nf-co.re/bacass)
