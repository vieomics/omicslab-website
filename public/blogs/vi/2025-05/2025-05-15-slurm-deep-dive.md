---
slug: slurm-deep-dive
title: "Slurm từ phía người dùng: từ một job FastQC đến một cluster dùng chung"
description: "Một lần FastQC là một câu lệnh; một trăm lần cho nhiều người trên các máy khác kích thước là một bài toán lập lịch. Bài viết bắt đầu từ job FastQC 2 CPU, 4 GB, chạy bốn mẫu cùng lúc trên workstation, rồi cho thấy Slurm thêm gì: hợp đồng tài nguyên, hàng đợi, array, QoS và fair share."
tags: [nextflow, HPC, article]
authors: [vieomics]
image: ./imgs/slurm-deep-dive-cover.jpg
---

:::info
Chạy FastQC trên một tệp là một câu lệnh. Chạy nó trên một nghìn tệp, cho nhiều người, trên các máy khác kích thước, là một bài toán lập lịch. Slurm là lớp biến "chạy công cụ này" thành "đặt trước ngần này tài nguyên, chờ dung lượng, và ghi nhận những gì đã dùng". Ví dụ dưới đây bắt đầu từ một job nhỏ rồi mở rộng dần cho đến khi scheduler trở nên cần thiết.
:::

## Một mẫu, một câu lệnh

Một lần chạy FastQC rất nhỏ. Nó đọc một tệp FASTQ và ghi ra một báo cáo HTML cùng một tệp zip:

```bash
fastqc -o qc sample_R1.fastq.gz
```

Trong phần còn lại của bài, job được yêu cầu **2 CPU và 4 GB bộ nhớ**. Con số này nhiều hơn mức một tệp FastQC cần — công cụ xử lý một tệp trên mỗi luồng, và một tệp dùng một nhân — nhưng khoảng dư là có chủ ý: nó chừa chỗ cho giải nén, cho Java runtime và cho một tệp lớn hơn dự kiến, đồng thời làm phép tính bên dưới đơn giản.

MultiQC còn nhỏ hơn: nó đọc đầu ra FastQC và tạo một báo cáo tổng hợp, với **1 CPU và 2 GB** là mức yêu cầu thoải mái.

## Bốn mẫu cùng lúc trên một máy

Bốn mẫu không cần cluster. Một workstation 8 CPU và 16 GB có thể chạy bốn job FastQC đồng thời, mỗi job 2 CPU và 4 GB:

```bash
printf '%s\n' samples/*.fastq.gz | xargs -n1 -P4 fastqc -o qc
```

`-P4` giữ bốn tiến trình chạy cùng lúc. Trên máy này phép tính vừa khít: 4 × 2 CPU = 8 CPU, 4 × 4 GB = 16 GB. Không có gì phải xếp hàng, vì không có gì được chia sẻ. Người ngồi trước bàn phím chính là scheduler.

## Chỗ mà workstation dừng lại

Cách làm trên vỡ ở năm điểm có thể đoán trước.

**Nhiều mẫu hơn số nhân.** Với 2 CPU mỗi job, 100 mẫu cần 200 CPU để chạy cùng lúc. Workstation có 8, nên các mẫu chạy thành từng đợt, và phải có người quyết định thứ tự và theo dõi mẫu nào đã xong.

**Nhiều hơn một người dùng.** Bốn người cùng gửi job lên máy 8 CPU sẽ tranh nhau số nhân đó. Không có hàng đợi, hệ điều hành quyết định, và nó quyết định kém: mọi tiến trình được chia một lát, mọi job chậm đi, và job lớn nhất kết thúc sau cùng.

**Các máy khác kích thước.** Một job cần 4 GB, job khác cần 64 GB. Trên một workstation, job lớn hoặc chờ các job nhỏ trả bộ nhớ, hoặc buộc chúng phải swap.

**Job dài và lỗi.** Một lượt chạy vượt giới hạn bộ nhớ sẽ bị kernel kill, thường sau nhiều giờ. Một lượt chạy treo giữ một nhân vô thời hạn. Khởi động lại bằng tay không mở rộng được.

**Ghi nhận.** Sau một tuần, câu hỏi là mẫu nào đã chạy, mỗi mẫu mất bao lâu, dùng bao nhiêu bộ nhớ, và job nào hỏng lúc 3 giờ sáng. Một vòng lặp shell không trả lời được.

Đây là lúc scheduler có chỗ đứng. Slurm không làm FastQC nhanh hơn; nó quyết định ai chạy cái gì, ở đâu, khi nào, và với bao nhiêu tài nguyên.

![Sơ đồ so sánh bốn job FastQC trên laptop với cùng các job đó được lập lịch trên cluster Slurm](./imgs/slurm-laptop-vs-cluster.png)

*Hình 1 — Cùng bốn job FastQC trên workstation và trên cluster Slurm. Trên workstation, tệp FASTQ, bốn tiến trình FastQC, kết quả và MultiQC đều nằm trên một máy, và người vận hành quyết định thứ tự. Trên cluster, login node chỉ gửi script; scheduler cấp bốn array task cho các compute node, các node này đọc tệp FASTQ từ lưu trữ dùng chung và ghi kết quả QC trở lại đó; MultiQC bắt đầu sau khi array kết thúc. Cùng tổng yêu cầu tài nguyên, khác nhau ở việc ai sở hữu hàng đợi. Sơ đồ: Omicslab.*

## Cùng job FastQC đó, dưới dạng job Slurm

Câu lệnh đơn lẻ trở thành một batch script có phần header tài nguyên. Header mới là phần quan trọng: nó nêu những gì job cần trước khi job bắt đầu, thay vì phát hiện dần trong lúc chạy.

```bash
#!/bin/bash
#SBATCH --job-name=fastqc
#SBATCH --array=1-4
#SBATCH --cpus-per-task=2
#SBATCH --mem=4G
#SBATCH --time=00:30:00
#SBATCH --output=logs/fastqc_%A_%a.out

sample=$(sed -n "${SLURM_ARRAY_TASK_ID}p" samples.txt)
fastqc -o qc "$sample"
```

`--array=1-4` gửi bốn task từ một script. Mỗi task có `SLURM_ARRAY_TASK_ID` riêng, nên nó lấy một dòng khác nhau từ `samples.txt`; `%A_%a` trong tên tệp đầu ra tách job ID và task ID. Mỗi task yêu cầu 2 CPU và 4 GB, nên cả bốn yêu cầu 8 CPU và 16 GB — cùng phép tính như trên workstation, chỉ khác là scheduler biết tổng trước.

Nếu partition có một node còn trống 8 CPU, cả bốn chạy cùng lúc. Nếu không, chúng chờ, và hàng đợi cho biết lý do. Đó là khác biệt so với `xargs`: máy không còn bị quá tải một cách tình cờ.

![Sơ đồ: lưu trữ dùng chung ở trên, bốn worker bên dưới mỗi worker chạy một array task trên mẫu riêng và ghi kết quả QC trở lại NAS](./imgs/slurm-storage-workers.png)

*Hình 2 — Cùng array đó trên cluster. Bốn task chạy trên bốn worker; mỗi worker mount cùng các đường dẫn home, NAS và cloud, đọc tệp FASTQ của mình từ lưu trữ dùng chung và ghi `qc/sample_N/` trở lại cùng NAS. Login node chỉ gửi script và không giữ dữ liệu. MultiQC bắt đầu sau khi array hoàn tất và đọc bốn thư mục `qc/` từ NAS. Sơ đồ: Omicslab.*

MultiQC chạy sau khi array kết thúc, bằng một dependency thay vì một lệnh sleep:

```bash
jid=$(sbatch --parsable fastqc.sbatch)
sbatch --dependency=afterok:$jid --cpus-per-task=1 --mem=2G \
  --wrap "multiqc qc -o qc"
```

## Yêu cầu tài nguyên là một hợp đồng

`sbatch` đặt trước những gì được yêu cầu, không phải những gì job dùng. `--cpus-per-task` đặt số CPU mỗi task, `--mem` đặt bộ nhớ mỗi node theo mặc định (mỗi task khi dùng array), `--gres=gpu:1` xin một GPU, và `--time` đặt giới hạn thời gian thực.

Một job đặt trước 64 GB mà chỉ dùng 8 GB vẫn giữ nguyên 64 GB cho đến khi kết thúc, làm chậm chính nó và mọi job phía sau. Một job đặt trước quá ít sẽ bị kill, thường sau nhiều giờ. `seff <jobid>` sau khi job xong báo hiệu suất CPU và bộ nhớ, cách trực tiếp nhất để sửa yêu cầu cho lần sau. Với ví dụ FastQC, một job liên tục cho hiệu suất bộ nhớ 10% nên yêu cầu ít hơn ở lần kế tiếp.

## Partition là các hàng đợi riêng

Partition là một nhóm node với luật riêng: loại node, giới hạn thời gian, danh sách truy cập và thường có cả độ ưu tiên. `sinfo` hiện các partition có sẵn, trạng thái và giới hạn thời gian. Hai partition có thể dùng chung phần cứng nhưng phục vụ mục đích khác nhau, ví dụ việc ngắn tương tác và việc dài theo lô. Chọn partition theo hàng đợi ngắn nhất là lỗi phổ biến; giới hạn và loại node quan trọng hơn số job đang thấy tại một thời điểm.

## Giới hạn QoS và độ ưu tiên

Quality of service đặt các giới hạn như số job tối đa mỗi người dùng, số CPU tối đa hoặc giới hạn thời gian ngắn hơn, và có thể thay đổi hệ số ưu tiên. Nhiều nơi có một QoS ngắn cho job thử và một QoS thường cho production. Vượt giới hạn QoS khiến job nằm chờ với lý do như `QOSMaxJobsPerUser`, ngay cả khi node còn trống. QoS là một phần của yêu cầu, không phải nhãn tùy chọn, và cần được ghi vào profile của pipeline.

## Fair share nói về tài khoản

Fair share so sánh mức sử dụng gần đây của một tài khoản với phần được chia. Dùng nhiều làm giảm độ ưu tiên của các job sau; một thời gian không dùng cho phép mức sử dụng giảm dần và độ ưu tiên hồi lại. Đơn vị thường là tài khoản hoặc dự án, không phải cá nhân, nên một array lớn của một người có thể làm chậm job của người khác trong cùng tài khoản. `sshare` hiện phần chia, mức dùng và hệ số fair share; `sacct` hiện những gì thực sự đã tiêu thụ.

## Đọc hàng đợi

`squeue -u $USER` cho biết trạng thái và lý do. `squeue --start` cho ước lượng khi scheduler có thể đưa ra, và `sprio -l` tách độ ưu tiên thành tuổi, fair share, kích thước job, partition và QoS. Các lý do thường gặp là `Priority`, `Resources`, `PartitionTimeLimit` và các giới hạn QoS. Một job liên tục bị kill ở giới hạn thời gian không phải lỗi scheduler; đó là yêu cầu không khớp với khối lượng công việc.

| Thuật ngữ | Ý nghĩa | Tác động thực tế |
|---|---|---|
| Partition | Một hàng đợi với node và giới hạn xác định | Quyết định phần cứng và giới hạn thời gian áp dụng |
| QoS | Bộ giới hạn và điều chỉnh độ ưu tiên | Có thể giữ job chờ ngay cả khi node rảnh |
| Fair share | Độ ưu tiên dựa trên mức dùng gần đây của tài khoản | Dùng nhiều gần đây làm giảm ưu tiên job kế tiếp |
| Array | Một lần gửi, nhiều task | Chạy cùng công cụ trên nhiều mẫu mà không cần một script mỗi mẫu |
| TRES | Tài nguyên theo dõi được như CPU, bộ nhớ, GPU | Thứ scheduler hạch toán và giới hạn |

*Bảng 1 — Các thuật ngữ Slurm giải thích phần lớn job đang chờ, và mỗi thuật ngữ thay đổi điều gì.*

## Thói quen rút ngắn thời gian chờ

Thử bằng một job nhỏ trên QoS ngắn trước khi gửi một array lớn. Dùng job array cho các mẫu thay vì một job mỗi mẫu, và checkpoint các công cụ chạy dài để lần khởi động lại không bắt đầu từ số không. Ghi đầu ra vào filesystem scratch rồi chép kết quả cuối về. Tránh chạy lệnh nặng trên login node, và làm job idempotent nếu bật requeue. Đây là thói quen phía người dùng; chúng không thay đổi scheduler, nhưng thay đổi mức độ cần đến nó.

## Trên nền tảng

nf-core công bố các profile cấu hình theo cơ sở, gồm cả thiết lập Slurm, trong [bộ sưu tập config](https://nf-co.re/configs). Các profile này cho thấy executor, hàng đợi, bộ nhớ và giới hạn thời gian được biểu diễn thế nào cho một cơ sở. Omicslab chạy pipeline trên dung lượng CPU và GPU được quản lý, nên cùng một workflow Nextflow có thể chuyển giữa cluster Slurm cục bộ và nền tảng với phần tài nguyên vẫn được ghi rõ.

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành các lượt chạy CPU và GPU với phiên bản được ghim và manifest. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Andrews S. FastQC: a quality control tool for high throughput sequence data. 2010. [bioinformatics.babraham.ac.uk/projects/fastqc](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/)
- Ewels P, Magnusson M, Lundin S, Käller M. MultiQC: summarize analysis results for multiple tools and samples in a single report. *Bioinformatics.* 2016;32(19):3047–3048. [doi:10.1093/bioinformatics/btw354](https://doi.org/10.1093/bioinformatics/btw354)
- Yoo AB, Jette MA, Grondona M. SLURM: Simple Linux Utility for Resource Management. In: *Job Scheduling Strategies for Parallel Processing.* Lecture Notes in Computer Science, vol 2862. 2003:44–60. [doi:10.1007/10968987_3](https://doi.org/10.1007/10968987_3)
- SchedMD. Slurm Workload Manager documentation. [slurm.schedmd.com/documentation.html](https://slurm.schedmd.com/documentation.html)
- SchedMD. `sbatch` manual page. [slurm.schedmd.com/sbatch.html](https://slurm.schedmd.com/sbatch.html)
- SchedMD. Resource limits and fair share. [slurm.schedmd.com/resource_limits.html](https://slurm.schedmd.com/resource_limits.html)
