---
slug: ancient-dna
title: "Ancient DNA: contamination and authentication"
description: "Ancient DNA is degraded, present in small amounts, and easily outnumbered by modern DNA from handlers and laboratories. This post describes where contamination enters, which authentication signals are used, and what the results support."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/ancient-dna-cover.jpg
---

:::info
Ancient DNA was recognised as a feasible research material in the 1980s, but the early literature was troubled by reports of sequences that later work could not reproduce, and that were consistent with contamination by modern DNA. The field responded by formalising rules for handling, controls and replication, and by learning what genuine ancient sequences look like once high-throughput sequencing became available. Both layers — preventing contamination, and testing whether recovered sequence behaves like ancient DNA — remain standard practice, and this post describes what each involves.
:::

## Why ancient DNA is different from fresh DNA

DNA degrades after the death of an organism, and the sequence recovered from bones, teeth, sediment or museum specimens reflects decades to millennia of chemical damage. Two changes dominate: fragmentation into short molecules, often below 70 base pairs, and deamination of cytosine to uracil, which appears as characteristic C-to-T mismatches that increase in frequency towards the ends of fragments. Both patterns arise because the ends of DNA molecules are where exonuclease cleavage and depurination are most likely, and they define the signal that authentication methods look for. The two are usually measured on the same reads: in the libraries prepared from the fourteenth-century burials studied by Spyrou and colleagues, the length distribution of reads mapping to a *Yersinia pestis* reference had a mean of 47.4 bp and a median of 45 bp, while the C-to-T frequency rose steeply at the first bases of those reads; reads falling in windows around SNPs treated as putatively contaminant were longer (mean 67.3 bp) and carried roughly three times less terminal damage (Spyrou et al., 2022).

![Histogram of mapped read lengths for ancient Y. pestis libraries with a mean of 47.4 bp and a median of 45 bp, beside two panels plotting 5-prime C-to-T substitution frequency against position across the read for all reads and for reads in putative contaminant SNP regions](./imgs/adna-fragment-length-damage-spink2022.jpg)

*Figure 1 — The two authentication signals measured on the same data, before metagenomic filtering. The histogram is the length distribution of reads mapping to the CO92 *Y. pestis* reference for the combined BSK001/003 libraries (grey: mean 47.4 bp, median 45 bp), overlaid with the distribution restricted to 117 windows of 150 bp around putatively contaminant SNPs (blue: mean 67.3 bp, median 74 bp); the sharp peak at 76 bp is the maximum read length of the single-end run that makes up most of the data. At right, the same split for C-to-T frequency against position across the read: terminal 5′ frequency is several-fold higher for the dataset as a whole than for the contaminant-SNP windows. From Spyrou MA, Musralina L, Gnecchi Ruscone GA, Kocher A, Borbone PG, Khartanovich VI, et al., "The source of the Black Death in fourteenth-century central Eurasia", *Nature* 606(7915) (2022), Extended Data Figure 4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41586-022-04800-3](https://doi.org/10.1038/s41586-022-04800-3), [PMC9217749](https://pmc.ncbi.nlm.nih.gov/articles/PMC9217749/); figure file used unchanged.*

The same processes reduce the amount of retrievable information. Endogenous DNA — the fraction of extracted molecules that comes from the target organism — can be below 1% of total DNA in bone, with the remainder from microbial colonisers and ambient contamination. Sequencing therefore spends most of its depth on material that is not the target, and the methods that made large ancient genomes possible, from silica-based extraction of short fragments to single-stranded library preparation and UDG-treated enzyme cocktails, are largely engineering solutions to this problem.

## Where contamination enters

Contamination is not one process but several, and they differ in seriousness. Every laboratory carries sequences from previous work: laboratory-adapted microbes, PCR products, and index-hopping artefacts from multiplexed runs. Handling adds DNA from curators, excavators and laboratory staff. For microbial targets, modern environmental sequences enter at every step, and the excavation itself introduces microbes that colonise the specimen before it reaches a laboratory.

For human and hominin remains, the dominant concern is modern human DNA, because it is chemically indistinguishable from endogenous sequence before damage is considered and because its presence is continuous — every person in the room contributes. The magnitude is not fixed: contamination fractions reported for the same specimen can vary between extracts, and between bone sampled from different locations on the same skeleton. This is why estimates are reported per sample and per library rather than assumed.

| Control | What it limits | What it cannot do |
|---|---|---|
| Physical separation of pre-PCR and post-PCR areas | Amplicon carryover between experiments | Not affect contamination introduced during sampling |
| Negative controls (extraction and library blanks) | Detection of lab-level contamination | Prove a specific extract is uncontaminated |
| Replicate extraction from separate powder | Detection of sample-level inconsistency | Remove contamination present in both extracts |
| Authentication of damage patterns | Distinguish ancient from modern molecules | Recover signal lost when contamination dominates |

*Table 1 — Controls are layered because contamination enters at more than one point in the chain.*

## Authentication and its limits

The standard authentication signals are the damage profile (frequency of C-to-T and G-to-A changes along the fragment ends), the length distribution of fragments, and agreement between independently prepared libraries. mapDamage and related tools estimate these from the mapped reads. For genomes from human populations, researchers additionally evaluate sex and ancestry consistency, and use the ratio of reads on the X and Y chromosomes, or the pattern of admixture segments, to identify libraries carrying substantial modern contamination. The profile is a property of the library as much as of the specimen: in the same study, seven captured libraries of one *Y. pestis* dataset ranged over several-fold in their first-base C-to-T frequency, and the two libraries prepared as single-stranded without UDG treatment sat at the top of the range for their skeleton, while the double-stranded, partial-UDG libraries from the same skeleton fell close to the baseline within the first ten positions (Spyrou et al., 2022).

![Seven panels plotting C-to-T substitution frequency against position along the read for individual ancient Y. pestis libraries, most showing a spike at the first positions that decays to near zero, with a legend of library preparation methods](./imgs/adna-library-damage-profiles-spink2022.jpg)

*Figure 2 — The damage profile read library by library: frequency of C-to-T substitutions against position along the read for seven captured libraries (BSK001.A0101–A0103, BSK003.A0101–A0103, BSK007.A0101) aligned to the CO92 *Y. pestis* reference. Each library peaks at the first bases and decays towards the middle of the read, but the height of that peak differs several-fold between libraries, and the legend shows why — strandedness (double- or single-stranded library preparation), UDG treatment and read configuration vary between them. A profile estimated this way is therefore a description of a library, not of the bone it came from. From Spyrou MA, Musralina L, Gnecchi Ruscone GA, Kocher A, Borbone PG, Khartanovich VI, et al., "The source of the Black Death in fourteenth-century central Eurasia", *Nature* 606(7915) (2022), Extended Data Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41586-022-04800-3](https://doi.org/10.1038/s41586-022-04800-3), [PMC9217749](https://pmc.ncbi.nlm.nih.gov/articles/PMC9217749/); figure file used unchanged.*

These tests have limits worth stating plainly. A damaged profile is evidence for the age of the molecules tested, not a certificate for everything in the library, and mixed libraries can produce an intermediate profile that passes a loose threshold. Negative controls can be clean in one batch and not the next. The field's response has been to report these numbers rather than to claim the absence of contamination: published ancient genomes typically state the estimated contamination fraction, the method used to estimate it, and which libraries were retained.

## What results support

An authenticated ancient genome supports population-genetic statements about the individual and, through sampling across sites and periods, about populations: ancestry components, admixture timing, changes in allele frequencies. It does not, by itself, establish phenotypes or behaviour, and single specimens rarely settle questions that are really about populations. For older material — Middle Pleistocene samples, tropical environments — success rates remain variable, and negative results are common even in experienced laboratories. In this reading of the literature, the most useful reports are those that describe the number of specimens attempted, the failure rate and the contamination estimates alongside the successes.

:::info
**Have your own data?** Omicslab runs environmental genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Cooper A, Poinar HN. Ancient DNA: do it right or not at all. *Science.* 2000;289(5482):1139. [doi:10.1126/science.289.5482.1139b](https://doi.org/10.1126/science.289.5482.1139b)
- Hofreiter M, Serre D, Poinar HN, Kuch M, Pääbo S. Ancient DNA. *Nat Rev Genet.* 2001;2(5):353–359. [doi:10.1038/35072071](https://doi.org/10.1038/35072071)
- Dabney J, Knapp M, Glocke I, Gansauge MT, Weihmann A, Nickel B, et al. Complete mitochondrial genome sequence of a Middle Pleistocene cave bear reconstructed from ultrashort DNA fragments. *Proc Natl Acad Sci USA.* 2013;110(39):15758–15763. [doi:10.1073/pnas.1314445110](https://doi.org/10.1073/pnas.1314445110)
- Jónsson H, Ginolhac A, Schubert M, Johnson PLF, Orlando L. mapDamage2.0: fast approximate Bayesian estimates of ancient DNA damage parameters. *Bioinformatics.* 2013;29(13):1682–1684. [doi:10.1093/bioinformatics/btt193](https://doi.org/10.1093/bioinformatics/btt193)
- Orlando L, Allaby R, Skoglund P, Der Sarkissian C, Stockhammer PW, Ávila-Arcos MC, et al. Ancient DNA analysis. *Nat Rev Methods Primers.* 2021;1:14. [doi:10.1038/s43586-020-00011-0](https://doi.org/10.1038/s43586-020-00011-0)
- Spyrou MA, Musralina L, Gnecchi Ruscone GA, Kocher A, Borbone PG, Khartanovich VI, et al. The source of the Black Death in fourteenth-century central Eurasia. *Nature.* 2022;606(7915):718–724. [doi:10.1038/s41586-022-04800-3](https://doi.org/10.1038/s41586-022-04800-3)
