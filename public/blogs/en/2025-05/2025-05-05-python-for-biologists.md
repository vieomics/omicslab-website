---
slug: python-for-biologists
title: "Python for biologists: the parts that matter"
description: "Most bioinformatics work in Python uses a small subset of the language well — files, dictionaries, the scientific stack and pinned environments. This post describes that subset and where new scripts tend to go wrong."
tags: [genomics, reproducibility, article]
authors: [vieomics]
image: ./imgs/python-for-biologists-cover.jpg
---

:::info
Python appears in most bioinformatics groups, but the fraction of the language used daily is small: reading files, keeping samples in dictionaries, calling libraries such as NumPy, pandas and Biopython, and writing scripts that run unattended. Learning the whole language is not the practical first step. In our experience, the scripts that fail later are usually the ones that skipped file handling, version pinning or exit codes — not the ones missing an advanced language feature.
:::

## Start with the subset that carries the work

A working vocabulary for bioinformatics scripts fits on one page: lists and dictionaries, string methods and slicing, loops, `with open(...)`, functions, and a few exceptions. Dictionaries are the structure that matters most, because they map sample names to values, counts or paths directly. String handling matters almost as much, since record headers, gene names and file names are parsed rather than typed. Comprehensions and unpacking save lines, but a loop that a colleague can read without pause is usually the better choice for shared code.

## Files are mostly text, and records repeat

Most inputs — FASTA, FASTQ ([the FASTQ format](/en/blogs/fastq-format)), GTF, VCF, BLAST output — are line-oriented text. The pattern that carries most of this work is iteration: read one record, process it, release it, and never load a large file into memory whole. A FASTA parser is a handful of lines that accumulate header lines and sequence lines; writing it once is instructive, and after that it is worth reaching for a maintained parser instead. One detail that causes silent trouble is line endings and blank trailing lines in files written on different systems, which are worth testing for once rather than assuming away.

## Reach for the scientific stack before writing logic

Rewriting a calculation that a library already provides is a common source of errors. NumPy handles vectorised arithmetic and random numbers; pandas handles tables of counts and their joins; Biopython provides parsers and wrappers for common formats and tools. In our tests the practical rule has been simple: if a step is statistical, tabular or a standard file format, look for the library first. The libraries are also tested more widely than a single group's script can be, which is a reason in itself.

## Scripts that run twice should behave like programs

A file that works when pasted into an interpreter step by step is not yet a script. A program takes arguments, checks them, and reports failure with a non-zero exit status, so that schedulers and wrappers notice. Parsing arguments with `argparse`, printing a short usage message, and exiting with a code other than zero on a missing file are small habits, and they matter more than style when a script joins a pipeline. Writing outputs to standard output and keeping progress notes on standard error also keeps results pipeable.

## Pin the interpreter, not only the packages

A script that runs on Python 3.10 may behave differently on 3.12, and the difference is rarely the interpreter alone — library versions matter as much. Recording the interpreter version, the dependency list and how the environment was built belongs with the script, as it does with any other analysis record. In the Python documentation the language reference and library reference describe behaviour per version, which is worth checking when a result must be defended later.

| Skill | Typical use | Common mistake |
|---|---|---|
| Dictionaries | Map sample or gene names to values | Rebuild a mapping file by hand instead |
| File iteration | Parse FASTA, GTF, VCF line by line | Load a large file into memory whole |
| Scientific stack | Counts, statistics, sequence parsing | Reimplement what a library provides |
| Script habits | Arguments, exit codes, stderr | A file that only works pasted interactively |
| Environment | Pinned interpreter and dependencies | An unpinned `python` on the cluster |

*Table 1 — The Python subset that carries most bioinformatics work, and the mistake each item tends to prevent.*

:::info
**Building a team workflow?** Omicslab runs and documents pipelines for private projects. [Contact us](/contact) to discuss scope.
:::

## Practice

The script is short on purpose: a generator reads the FASTQ one record at a time, a function computes GC, and the output is a TSV you can open in any tool. The generated reads have two GC classes, so the table has a pattern to check.

![Workflow: FASTQ records through a generator to a GC table](./imgs/python-workflow.svg)

*Figure — The generator is the whole idea: records are yielded, not stored.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/python-for-biologists
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/reads.fastq
python bin/gc.py data/reads.fastq > results/gc.tsv
```

Expected first rows:

```text
read    length  gc
read_0  100     0.320
read_1  100     0.670
read_2  100     0.280
```

Even reads sit near 0.30 and odd reads near 0.60 because the generator uses two GC biases. If your own file produces a flat column, the bias is not in the data — check the generator before the script.

Full example: [python-for-biologists](https://github.com/vieomics/solutions/tree/main/python-for-biologists).

## References

- Python Software Foundation. The Python Language Reference and Library Reference (Python 3 documentation). [docs.python.org/3](https://docs.python.org/3/)
- Harris CR, Millman KJ, van der Walt SJ, et al. Array programming with NumPy. *Nature.* 2020;585(7825):357–362. [doi:10.1038/s41586-020-2649-2](https://doi.org/10.1038/s41586-020-2649-2)
- Cock PJA, Antao T, Chang JT, et al. Biopython: freely available Python tools for computational molecular biology and bioinformatics. *Bioinformatics.* 2009;25(11):1422–1423. [doi:10.1093/bioinformatics/btp163](https://doi.org/10.1093/bioinformatics/btp163)
- Sandve GK, Nekrutenko A, Taylor J, Hovig E. Ten simple rules for reproducible computational research. *PLoS Comput Biol.* 2013;9(10):e1003285. [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
