---
slug: sanger-sequencing-today
title: "Where Sanger sequencing still earns its place"
description: "Capillary sequencing remains a fast, inspectable way to confirm a single variant, check a construct or close a small gap. Its limits are throughput and sensitivity, not relevance."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/sanger-sequencing-today-cover.jpg
---

:::info
Sanger sequencing reads one template at a time, returns a trace of roughly 700–1000 bases, and produces a result that can be inspected peak by peak. Against any next-generation platform its throughput is negligible, yet it remains in routine use for confirmation, construct checking and small amplicons. This article describes what the method measures, the tasks where it remains a sensible choice, and where it stops being one.
:::

## What the method measures

Sanger sequencing extends a primer until a chain-terminating nucleotide is incorporated, and the length of the resulting fragments reports the position of each base (Sanger et al., 1977). Modern instruments label terminators with different fluorophores and separate the products by capillary electrophoresis (Smith et al., 1986).

![Chain-termination chemistry: fluorescent ddNTPs terminate primer extension, and the labelled fragments are separated by capillary electrophoresis](./imgs/sanger-chain-termination-method.png)

*Figure 1 — The chain-termination method: a primer is extended until a fluorescent dideoxynucleotide is incorporated, the labelled fragments are separated by capillary gel electrophoresis, and laser detection produces the chromatogram. Diagram: [Estevezj](https://commons.wikimedia.org/wiki/File:Sanger-sequencing.svg), Wikimedia Commons, CC BY-SA 3.0 (PNG render, resized).*

Two properties follow from the chemistry. Each reaction reads a single template, so a read corresponds to one PCR product or plasmid; and the signal comes from a population of molecules, so a mixed template produces mixed peaks rather than a single clean call. The output is an electropherogram, whose peak height and spacing carry as much information as the called bases.

## The jobs it still does best

The clearest use is orthogonal confirmation of a variant found by sequencing. A Sanger read across the site shows the base directly, without the alignment and filtering steps that produced the original call, which is why clinical and diagnostic workflows often retain it as a second method (Crossley et al., 2020).

Construct checking is another: a read across a cloning junction, a CRISPR target site or a synthesised insert confirms that the intended sequence is present and in frame. Small amplicons — a full-length 16S clone, a marker gene, a diagnostic locus — fit comfortably within one read. Gap closure and short-range assembly validation are also practical, because a primer can be placed near the region of interest.

## Reading a chromatogram

A good trace has evenly spaced peaks, a flat baseline and clear single peaks at each position. Mixed peaks at one position usually indicate heterozygosity or a mixed template; mixed peaks from that point onward usually indicate an insertion or deletion, because the two alleles are out of register. Dye blobs, baseline noise and primer peaks at the start are technical artefacts, and quality typically declines after several hundred bases.

![A readable trace (top) beside a trace that has failed (bottom)](./imgs/sanger-chromatogram-good-and-failed-trace.jpg)

*Figure 2 — A readable trace (top: evenly spaced, single peaks at each position) beside one that failed (bottom: baseline noise with no interpretable signal). Chromatogram screenshot: [Tom David](https://commons.wikimedia.org/wiki/File:Chromatogram.jpg), Wikimedia Commons, Public domain.*

Bidirectional reads are worth the extra reaction when a variant sits near the end of a read or when a deletion needs to be sized. The called sequence should be trimmed to the region where the trace is interpretable, and the trace itself kept alongside the call, because a correct-looking sequence can hide a low-level second allele.

## Where it stops being the right tool

Throughput is the obvious limit: one reaction per template does not scale to hundreds of samples. Cost per base is high despite low cost per reaction. The less obvious limit is sensitivity. Sanger detects a minor allele reliably only when it represents a substantial fraction of the template, often quoted at 15–20%, so a somatic variant at 5% can be invisible while the same variant is recoverable from read counts (Kircher & Kelso, 2010).

Large genes with many exons, quantitative allele frequencies, and samples with complex mixtures are therefore poor fits. For those, short-read sequencing at depth provides both scale and a digital read count, and the Sanger trace is better used to confirm a shortlist than to discover variants.

## Validation in an NGS world

An orthogonal method is only useful if its failure modes differ from the original assay. A Sanger read can fail to confirm a true NGS call when the variant lies under a primer, when the region is duplicated and the primer amplifies a paralogue, or when the variant fraction is below detection. Those are limits of confirmation, not evidence that the original call was wrong.

The practical arrangement is sequential: discovery by sequencing at depth, review of the alignment, then confirmation of the variants that will be reported. Recording primer sequences and the trace makes that confirmation reproducible.

| Task | Why Sanger fits | What to watch |
|---|---|---|
| Variant confirmation | Direct inspection of the base at the site | Primer overlap and variant fraction |
| Construct and edit checks | One read covers the junction | Mixed clones, frameshifts |
| Small amplicon identification | 700–1000 bases per read | Mixed templates, double peaks |
| Gap closure | Primer can be placed near the gap | Repeats and compressions |

*Table 1 — Tasks where a Sanger read remains practical, with the caveat attached to each.*

## On the platform

Sanger traces are reviewed in dedicated trace-viewing software rather than in a Nextflow workflow. The calls they confirm usually come from a sequencing pipeline, and for germline DNA that is `nf-core/sarek` ([nf-co.re/sarek](https://nf-co.re/sarek)), which records the variant, its filters and the reference used. Keeping the Sanger trace and the pipeline output linked to the same sample identifier is what makes the confirmation auditable on Omicslab.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Sanger, F., Nicklen, S. & Coulson, A. R. (1977). DNA sequencing with chain-terminating inhibitors. *Proceedings of the National Academy of Sciences*, 74, 5463–5467. [doi:10.1073/pnas.74.12.5463](https://doi.org/10.1073/pnas.74.12.5463)
- Smith, L. M. et al. (1986). Fluorescence detection in automated DNA sequence analysis. *Nature*, 321, 674–679. [doi:10.1038/321674a0](https://doi.org/10.1038/321674a0)
- Crossley, B. M. et al. (2020). Guidelines for Sanger sequencing and molecular assay monitoring. *Journal of Veterinary Diagnostic Investigation*, 32, 767–775. [doi:10.1177/1040638720905833](https://doi.org/10.1177/1040638720905833)
- Kircher, M. & Kelso, J. (2010). High-throughput DNA sequencing — concepts and limitations. *BioEssays*, 32, 524–536. [doi:10.1002/bies.200900181](https://doi.org/10.1002/bies.200900181)

- Cover image: [Checking the Genetic Analyzer](https://commons.wikimedia.org/wiki/File:Checking_the_Genetic_Analyzer_(5954411374).jpg) — U.S. Fish and Wildlife Service, Wikimedia Commons, Public domain
