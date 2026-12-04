---
slug: nanopore-gpu-dorado-basecalling
title: "Oxford Nanopore on Omicslab: GPU instances and a Dorado basecalling run"
description: "Omicslab now runs GPU instances on GreenNode. Basecalling ONT raw data is the step a CPU instance cannot match — a 36 GB 16S dataset took one A40 or a cheaper 2080 Ti, for about 15,000–20,000 VND."
series: Oxford Nanopore on Omicslab
seriesOrder: 1
authors: [vieomics]
tags: [sequencing, HPC, platform, article, custom-solutions]
image: ./imgs/nanopore-gpu-dorado-basecalling-cover.jpg
---


:::info
Omicslab now supports GPU instances on GreenNode, selectable in the same launch screen as CPU jobs and priced by region and instance type. Basecalling ONT raw signal is the step where a CPU instance cannot compare: a 36 GB 16S dataset costs about 15,000 VND on a 2080 Ti or 20,000 VND on a faster A40, with the ONT report as the result.
:::

## 1. GPU instances on the Omicslab platform

GPU is an instance family in the launch screen you already use. Pick the family, then the GPU model, then the exact instance type; the price estimate follows the type and the region, so the same job can be run where a card is available and at the cost shown before launch.

| GPU | VRAM per GPU | Zones | Typical fit |
|---|---|---|---|
| RTX 2080 Ti | 11 GB | HCM-1A | Entry-level and legacy workloads |
| A40 | 48 GB | HCM-1A | Inference and general GPU work |
| RTX 4090 | 24 GB | HCM-1A, HCM-1B | Cost-effective AI/ML |
| L40S | 48 GB | HCM-1B | LLM inference and fine-tuning |
| DGX H100 | 80 GB | HCM-1B | Large-scale training and HPC |
| DGX H200 | 141 GB | HCM-1B | The largest models |
| RTX 5090 | 32 GB | HCM-1B | Newest-generation 32 GB |

*Table 1 — GPU models offered at the time of writing.*

![The Omicslab launch screen with the GPU instance family selected: GPU model picker, instance table, time limit and root disk](./imgs/omicslab-gpu-launch.png)

*Figure 1 — GPU instances in the launch screen: the instance table shows vCPU, RAM, GPU memory and LAN bandwidth, and the estimate is for the time limit you set.*

## 2. Run the basecalling for ONT on the platform

Basecalling needs no custom code. Register the ready-made workflow `epi2me-labs/wf-basecalling` from its Git repository, point `input` at the pod5 folder in the workspace bucket, `outdir` back to the bucket, set `output_fmt` to `fastq` and `basecaller_cfg` to the HAC model for R10.4.1.

The 2080 Ti is the best price: about **15,000 VND** for the 36 GB dataset. The A40 is faster at about **20,000 VND**. For a 16S run of six samples, either is inexpensive — choose by turnaround, not by price.

For a non-technical user, that setup is the hard part: installing an NVIDIA driver and CUDA, then getting a workflow and the right model to run. On Omicslab it is drag and drop — pick the instance, fill the form, launch. No driver to install and no code to write, because the GPU image comes with the driver and CUDA already on it. Teams that need to automate the same runs at industrial scale can use the SDK and keep the same workflow.

![The Run Analysis parameters for wf-basecalling: input pointing at the pod5 folder in the workspace bucket, outdir in the bucket, output_fmt fastq and basecaller_cfg set to the HAC R10.4.1 model](./imgs/omicslab-run-parameters.png)

*Figure 2 — The parameters for the run. Data comes from the workspace bucket and goes back to it; only the tool parameters are typed.*

![The wf-basecalling report for a 36 GB 16S dataset: read quality peaks around Q15–Q16](./imgs/wf-basecalling-report-zymo16s.png)

*Figure 3 — The ONT report from the run: read quality around Q15–Q16, the range expected for R10.4.1 HAC basecalling.*

The run returns reads as FASTQ and BAM, plus the `wf-basecalling-report.html` shown above.

## Practice

Launch one GPU basecalling job on a small subset before committing a full run: a few hundred megabytes of POD5 is enough to validate the configuration, and the cost is a small fraction of the 15,000–20,000 VND that the full 36 GB 16S dataset cost.

**Inputs**

- Data: a small POD5 (or FAST5) subset copied into the workspace bucket — one run folder or a slice of a larger one
- Workflow: `epi2me-labs/wf-basecalling`, registered from its Git repository if it is not already listed
- Parameters: `input` = the pod5 folder; `outdir` = a folder back in the bucket; `output_fmt` = `fastq`; `basecaller_cfg` = the HAC model for R10.4.1
- Compute: GPU family — RTX 2080 Ti (11 GB, cheapest) or A40 (faster); the estimate follows the instance type, the region and the time limit you set

Steps (screenshots in Figures 1 and 2):

1. Drag the POD5 subset into the workspace bucket.
2. Register `epi2me-labs/wf-basecalling` from its Git repository.
3. Fill the four parameters above — everything else stays at its default.
4. In the launch screen, pick the GPU family, then the instance type; set the time limit.
5. Review the price estimate and press Run.

Expected output:

```text
<outdir>/
├── basecalls/                  reads as FASTQ (and BAM)
└── wf-basecalling-report.html  ONT report: quality, read counts, pass fraction
```

What to look for:

- The report's read-quality distribution around **Q15–Q16**, the expected range for R10.4.1 HAC basecalling (Figure 3).
- Read counts and length distribution consistent with the subset you supplied.
- Actual cost against the pre-run estimate; with a small subset the job should finish well inside the time limit.
- Read quality well below Q15 usually reflects the library or the sample rather than the basecaller — check the report's other panels before rerunning with a different config.

For the full parameter reference, use the workflow's repository ([github.com/epi2me-labs/wf-basecalling](https://github.com/epi2me-labs/wf-basecalling)) and the platform docs cited above ([Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview)).

## 3. Making research with ONT — reliable and cheap

Basecalling is the one step that really needs a GPU, and you no longer have to buy one. Cards age, drivers break, and an older GPU can crash in the middle of a run; renting an instance for a single job is cheaper and reproducible, and the same workflow runs again next year.

If you already have ONT data, or are about to buy a device: buy the sequencer, produce pod5, and run basecalling and downstream analysis on Omicslab. A 36 GB 16S run is under 20,000 VND — small next to library preparation, and no reason to build a GPU workstation.

Working on your own data from your own device also keeps you inside ONT's research licence; offering the software to others as a paid service is a separate arrangement.

**Need a custom workflow?** Omicslab builds and customises ONT pipelines at an affordable price. [Contact us](/contact) for a consultation.

## References

1. Dorado — [repository and licence](https://github.com/nanoporetech/dorado), [documentation](https://software-docs.nanoporetech.com/dorado/latest/).
2. `wf-basecalling` — [github.com/epi2me-labs/wf-basecalling](https://github.com/epi2me-labs/wf-basecalling).
3. Platform docs — [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview), [Quickstart](https://docs.omicslab.io/en/quickstart).
