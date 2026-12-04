---
slug: variant-annotation-vep-snpeff
title: "Variant annotation with VEP and SnpEff: consequences, defaults and the limits of prediction"
description: "How variant annotation turns a VCF into consequences and gene identifiers, where VEP and SnpEff differ by default, and why a predicted effect is not a measurement."
authors: [vieomics]
tags: [variant-calling, genome-assembly, article]
image: ./imgs/variant-annotation-vep-snpeff-cover.jpg
---

:::info
A variant call file records where a sample differs from a reference sequence; it does not say what those differences mean. Annotation maps each variant onto transcripts, assigns a predicted consequence and attaches identifiers that other databases can resolve. VEP and SnpEff perform this step with different defaults, and those defaults matter when two laboratories compare their lists.
:::

## From coordinates to consequences

Annotation depends on a gene model: a GTF or GFF3 file describing exons, transcripts and coding sequences. Each variant is compared with every transcript in that model and assigned a term from a controlled vocabulary — `missense_variant`, `stop_gained`, `splice_donor_variant`, and so on.

![Point mutation types: a single base change can be synonymous, missense (conservative or non-conservative) or nonsense](./imgs/point-mutation-consequences.svg)

*Figure 1 — The controlled vocabulary in action: the same kind of single-base change can be silent (synonymous), change one amino acid (missense, conservative or not) or create a stop codon (nonsense). These are sequence-level labels, not measured effects on the protein. Source: Wikimedia Commons, [File:Point mutations-en.svg](https://commons.wikimedia.org/wiki/File:Point_mutations-en.svg); original drawing by Jonsta247, SVG conversion by Mikey641, CC BY-SA 4.0.*

A variant usually has more than one consequence, one per transcript. Selecting the "most severe" is a policy choice, not a property of the data, and pipelines differ in how they rank terms.

![One pre-mRNA can be spliced into different mRNAs, producing different protein isoforms](./imgs/alternative-splicing-isoforms.jpg)

*Figure 2 — Why one variant can carry several consequences: the same pre-mRNA can be spliced into different mRNAs and proteins, so the consequence of a variant is assessed per transcript, and different tools can report different terms for the same site. Source: Wikimedia Commons, [File:Splicing overview.jpg](https://commons.wikimedia.org/wiki/File:Splicing_overview.jpg); author Agathman, CC BY-SA 3.0.*

## VEP and SnpEff: same task, different defaults

| | VEP | SnpEff |
|---|---|---|
| Reference data | Ensembl cache, versioned | Database built from GTF/GFF |
| Default transcripts | One per gene, usually canonical | All transcripts reported |
| Vocabulary | Sequence Ontology terms | Native terms, mapped to SO |
| Offline use | Cache download required | Database built locally |

*Table 1 — Default behaviour of the two tools for the same annotation task.*

The practical difference is which transcripts appear in the output and how consequences are ordered. A variant flagged as missense in one tool can appear as synonymous or intronic in the other if the tools chose different transcripts. Neither is wrong; the transcript set has to be stated.

## Predicted effects are not measurements

A missense prediction states that the codon changes, not that the protein does. Tools such as SIFT and PolyPhen add another layer of prediction, each with its own error rates, and their scores are correlated with each other but not simply with measured effect sizes.

Annotation also depends on the reference assembly and gene model version. Annotating with a different release from the one used for calling introduces mismatches that are easy to miss, so both versions should be recorded.

## On the platform

`nf-core/sarek` includes an annotation step that runs VEP and SnpEff on the called VCF, so consequences are produced in the same workflow as the calls. The pipeline, its parameters and its containers are described at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and the annotation tool is selected with `--tools` (`vep`, `snpeff`, or both).

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

`nf-variants` is the Omicslab production pipeline that combines calling with ACMG/AMP annotation and classification, across normal, tumour, tumour-only and FFPE samples. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- McLaren et al. (2016), *Genome Biology* — [doi:10.1186/s13059-016-0974-4](https://doi.org/10.1186/s13059-016-0974-4)
- Cingolani et al. (2012), *Fly* — [doi:10.4161/fly.19695](https://doi.org/10.4161/fly.19695)
- Danecek et al. (2011), *Bioinformatics* — [doi:10.1093/bioinformatics/btr330](https://doi.org/10.1093/bioinformatics/btr330)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
