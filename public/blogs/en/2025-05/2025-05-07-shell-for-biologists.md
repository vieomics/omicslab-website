---
slug: shell-for-biologists
title: "Shell skills for bioinformatics work"
description: "The shell outlives every framework because sequencing data is files, and HPC clusters speak batch scripts. This post covers the shell habits that matter for bioinformatics: streams, small text tools, scripts that fail loudly, and knowing when the shell is the wrong tool."
tags: [bioinformatics, shell, article]
authors: [vieomics]
image: ./imgs/shell-for-biologists-cover.jpg
---

:::info
Whatever workflow manager a group adopts, the shell remains underneath it: commands are invoked by shells, scheduler jobs are shell scripts, and every tool's manual assumes a command line. For bioinformatics specifically, the data — FASTQ, GTF, VCF, tabular reports — is text in large files, exactly what the classic Unix tools were shaped for. In our experience, a modest set of shell habits covers most of the daily work, and the recurring failures come from scripts that continue after an error rather than from missing advanced knowledge.
:::

## Streams and small tools, not one big program

A design idea worth internalising is the pipe: each tool reads a stream, transforms it, and writes a stream. `grep` selects lines, `cut` and `awk` take fields, `sort` orders, `wc -l` counts, `head` and `tail` inspect. A chain of three or four of these can count reads, split a table by condition, or summarise a log file faster than it takes to open it in an editor. None of the tools is sophisticated, and that is the point — small parts that can be checked individually compose into commands that are also easier to explain in a methods section.

## Work on tabular text without loading it

Many recurring questions about sequencing data are questions about columns: how many fields a VCF line has, which samples appear in a GTF, the total size of a set of FASTQ files. `awk -F'\t' '{print NF}' file.vcf | sort | uniq -c` answers the first in one line over files far larger than memory. `zgrep`, `zcat` and process substitution extend the same pattern to compressed files. The caution worth learning early is that these tools do not validate a format — a quoted field containing a tab, or a header line in the middle of the stream, will pass through silently, so a spot check with `head` and `wc` is worth doing before trusting a count.

## Scripts that fail loudly

An interactive session and a script differ in one important respect: a script runs without you, so errors must stop it. `set -euo pipefail` at the top of a script makes unset variables and failing commands exit with an error instead of continuing. Quoting variables (`"$file"`) prevents spaces in file names from splitting into several arguments — file names with spaces do arrive from collaborators. Exiting with a non-zero code lets a scheduler or workflow engine notice a failed step; a script that prints an error and exits 0 is recorded as successful, the most misleading outcome a pipeline can produce in our experience.

## Loops over samples and naming discipline

Most bioinformatics work is the same operation over many samples, which is the shell's `for` loop territory: `for f in data/*.fastq.gz; do ... done`. `basename` and parameter expansion turn file names into sample names, and this is where naming discipline pays: a samplesheet that matches file names exactly, no duplicated identifiers, no trailing spaces, removes a class of silent mismatch that is hard to trace later. Checking that the loop produced the expected number of outputs (`ls out/* | wc -l`) is a cheap guard.

## Know when the shell is the wrong tool

The shell is good at files and streams and poor at data structures, statistics and anything longer than a screenful of logic. When a script starts accumulating temporary files, column arithmetic or state, moving that logic into Python or R usually reduces errors. Sandve's rules put this under "avoid manual data processing": a fifty-line awk program with chained sed edits is close enough to manual for the same caution to apply.| Habit | What it gives | What goes wrong without it |
|---|---|---|
| Pipes of small tools | Composable, checkable steps | One opaque command nobody can verify |
| `set -euo pipefail` | Failing steps stop the script | Errors recorded as success |
| Quoted variables | Spaces in file names survive | One file silently becomes several arguments |
| Naming discipline | Samplesheet matches file names | Silent sample mismatch downstream |
| Knowing the limits | Logic moves to Python/R | A fifty-line awk script nobody dares change |

*Table 1 — Shell habits for bioinformatics work, and the failure mode each one prevents.*

:::info
**Reproduce it.** The runnable example is in the solutions repository: [shell-basics](https://github.com/vieomics/solutions/tree/main/shell-basics). It summarises a TSV with a `while read` loop and one `awk` call — `pixi install`, then `pixi run all`.
:::

:::info
**Building a team workflow?** Omicslab runs and documents pipelines for private projects. [Contact us](/contact) to discuss scope.
:::

## References

- Free Software Foundation. GNU Bash Reference Manual. [gnu.org/software/bash/manual](https://www.gnu.org/software/bash/manual/)
- IEEE and The Open Group. IEEE Std 1003.1 — POSIX Shell Command Language. [pubs.opengroup.org/onlinepubs/9699919799](https://pubs.opengroup.org/onlinepubs/9699919799/utilities/sh.html)
- The Turing Way Community. The Turing Way: A handbook for reproducible, ethical and collaborative research. 2022. [doi:10.5281/zenodo.3233853](https://doi.org/10.5281/zenodo.3233853)
- Sandve GK, Nekrutenko A, Taylor J, Hovig E. Ten simple rules for reproducible computational research. *PLoS Comput Biol.* 2013;9(10):e1003285. [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
