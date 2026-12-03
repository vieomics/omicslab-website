---
slug: protein-databases-uniprot
title: "UniProt and InterPro: finding what a protein is"
description: "UniProt records and InterPro signatures turn a sequence into a described protein. This post covers what each resource contains, where the annotation comes from, and why a domain hit is an inference rather than a measurement."
tags: [protein-annotation, uniprot, interpro, article]
authors: [vieomics]
image: ./imgs/protein-databases-uniprot-cover.jpg
---

:::info
A newly sequenced protein arrives as a string of amino acids and little else. UniProt supplies the curated record — name, function, taxonomy, variants and cross-references — and InterPro supplies the domain architecture that often explains what the protein does. Both are built from homology and manual review rather than direct measurement, so the useful question is not only what an entry says but how the entry came to say it.
:::

## What UniProt contains

UniProtKB is split into two sections with different provenance. Swiss-Prot holds manually reviewed entries, with annotation attached to literature and evidence codes; TrEMBL holds automatically annotated translations of nucleotide records. At the time of writing the reviewed section contains roughly 570,000 entries and the unreviewed one more than 250 million, so a search almost always returns something and the interesting work is deciding what that something is worth.

Around UniProtKB sit the UniParc archive of unique sequences and the UniRef clusters at 100, 90 and 50 percent identity. Records carry names, isoforms, post-translational modifications, natural variants, taxonomy and cross-references to PDB, AlphaFold DB, Pfam and the Gene Ontology.

Identifiers deserve attention. Accessions are intended to be stable while entry names change, entries can be demerged, and old accessions are retained as secondary identifiers. A pipeline that stores only the entry name will eventually fail to resolve it.

## InterPro and its member databases

InterPro does not predict domains from first principles. It integrates signatures from more than a dozen member databases — Pfam, PANTHER, PROSITE, PRINTS, SMART, CDD and others — and groups them into families, domains, repeats and homologous superfamilies. InterProScan runs those signatures against a query and returns matches with positions, scores and database provenance.

A match is a statement about a signature, not about function. The domain architecture is usually more informative than any single hit: two proteins can share a catalytic domain and differ entirely in what regulates them.

## From signature to function

The usual evidence is an E-value, a bit score and coverage of the profile. A partial domain at the end of a contig is a common artefact of assembly, and a full-length match at high identity is a stronger basis for transferring a name. Neither establishes activity.

Automatic annotation transfers labels along similarity, and errors propagate with it: a misannotated entry becomes the template for its homologues. "Hypothetical protein" usually means uncharacterised, not functionless, and a substantial fraction of proteins in any new genome has no confident domain assignment at all.

## Reading the evidence

UniProt marks annotation as manual or automatic, and attaches evidence codes from the Evidence and Conclusion Ontology. Reviewed does not mean infallible: the cited papers should be checked when a claim matters.

Two entries in the same family may disagree because they were curated at different times or from different strains. Annotation also drifts between releases as families are merged and signatures retired, so a result that cannot be reproduced six months later is often a versioning problem rather than a biological one.

## Keeping it reproducible

Record the UniProt release, the InterPro and InterProScan versions, the member database versions and the thresholds applied. Store accessions rather than names, and keep the mapping used, because domain boundaries move between releases. When a protein has no reviewed entry, say so, and treat the TrEMBL annotation as a hypothesis.

## On the platform

`nf-core/proteinfold` runs AlphaFold2, ColabFold and ESMFold from a FASTA input, which allows a sequence with no experimental structure to be modelled in the same workflow that retrieves its annotation. UniProt entries increasingly link to AlphaFold DB models, so the two views can be compared directly. The pipeline is documented at [nf-co.re/proteinfold](https://nf-co.re/proteinfold).

| Resource | Content | Curation | Main caveat |
|---|---|---|---|
| UniProtKB/Swiss-Prot | Reviewed protein entries | Manual, literature-linked | Small relative to known sequences |
| UniProtKB/TrEMBL | Automatic translations | Automatic | Annotation propagated by similarity |
| UniRef90 | Clustered sequences at 90% identity | Automatic clustering | Representative may lack review |
| InterPro | Integrated domain signatures | Member databases plus integration | A match is not a function |

*Table 1 — The four resources most often confused when a protein is described.*

:::info
**Have your own data?** Omicslab runs annotation and model-based analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- UniProt Consortium (2025). UniProt: the Universal Protein Knowledgebase in 2025. *Nucleic Acids Research*, 53(D1), D609–D617. [doi:10.1093/nar/gkae1010](https://doi.org/10.1093/nar/gkae1010)
- Paysan-Lafosse T, Blum M, Chuguransky S, et al. (2023). InterPro in 2022. *Nucleic Acids Research*, 51(D1), D418–D427. [doi:10.1093/nar/gkac993](https://doi.org/10.1093/nar/gkac993)
- Blum M, Chang HY, Chuguransky S, et al. (2021). The InterPro protein families and domains database: 20 years on. *Nucleic Acids Research*, 49(D1), D344–D354. [doi:10.1093/nar/gkaa977](https://doi.org/10.1093/nar/gkaa977)
- Gene Ontology Consortium (2023). The Gene Ontology knowledgebase in 2023. *Genetics*, 224(1), iyad031. [doi:10.1093/genetics/iyad031](https://doi.org/10.1093/genetics/iyad031)

- Cover image: [P04971 homology model of thrombin-like enzyme batroxobin](https://commons.wikimedia.org/wiki/File:P04971_homology_model_thrombin-like_enzyme_batroxobin.png) — Fvasconcellos, Wikimedia Commons, Public domain
