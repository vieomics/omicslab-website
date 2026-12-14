---
slug: bwa-mem3-short-read-aligner
title: "bwa-mem3: nhanh hơn bwa-mem2 3,7–5,7 lần, giữ nguyên kết quả gióng hàng, và có sẵn --meth"
description: "bwa-mem3 là fork của bwa-mem2 do Fulcrum Genomics duy trì. Trên cùng một máy chủ 16 vCPU, v0.18.0 gióng hàng 5 triệu cặp đoạn đọc WGS trong 15,4 giây (8,95 giây với --fast) so với 88,3 giây của bwa-mem2. Bài viết xem lại ba điểm: mức tương thích bản ghi, đánh đổi của --fast, và --meth thay thế bwameth — kèm một bản tiền ấn phẩm đã dùng bwa-mem3 với WES thật."
tags: [sequencing, genomics, HPC, article]
authors: [vieomics]
image: ./imgs/bwa-mem3-flowcell-cover.png
citations:
  - https://github.com/fg-labs/bwa-mem3
  - https://bwa-mem3.readthedocs.io/en/latest/whats-different/modes.html
  - https://bwa-mem3.readthedocs.io/en/latest/whats-different/equivalence.html
  - https://bwa-mem3.readthedocs.io/en/latest/methylation/overview.html
  - https://bwa-mem3.readthedocs.io/en/latest/getting-started/quick-meth.html
  - https://github.com/fg-labs/bwa-mem3-bench
  - https://doi.org/10.1109/IPDPS.2019.00041
  - https://doi.org/10.64898/2026.09.17.752421
  - https://doi.org/10.1093/bioinformatics/btag856
  - https://doi.org/10.5281/zenodo.23735739
  - https://github.com/nf-core/methylseq
  - https://docs.nvidia.com/clara/parabricks/latest/index.html
  - https://arxiv.org/abs/1303.3997
---

:::info
bwa-mem3 thực chất là một bản rẽ nhánh (fork) của bwa-mem2, không phải một thuật toán mới. Công cụ giữ nguyên giao diện dòng lệnh và xuất ra kết quả gióng hàng tương đương bwa-mem2 ở chế độ mặc định trên các bộ dữ liệu đã kiểm chứng, nhưng chạy nhanh hơn 3,7–5,7 lần tùy cấu hình máy — và tới 9,9 lần khi bật `--fast` trên máy đo chuẩn. Ở riêng bước gióng hàng, mức thời gian này nằm cùng bậc với Parabricks chạy trên GPU.

Bên cạnh đó, cờ `--meth` bổ sung phân tích methyl hóa (bisulfite, EM-seq, TAPS) ngay trong cùng một tệp thực thi. Tuy vậy, bằng chứng ứng dụng thực tế hiện còn khá mỏng: mới chỉ có một bản tiền ấn phẩm sử dụng bwa-mem3 cho WES và chưa ghi nhận được nghiên cứu nào qua bình duyệt.

Vậy câu hỏi đặt ra là: khi đã có một lựa chọn CPU/tệp thực thi gọn nhẹ với tốc độ tiệm cận hướng GPU, liệu còn cần đến Parabricks nữa hay không?
:::

## 1. Nhanh hơn, nhưng vẫn giữ nguyên kết quả gióng hàng

bwa-mem3 do Fulcrum Genomics duy trì, là bản rẽ nhánh (fork) của bwa-mem2 — mà bản thân bwa-mem2 là phiên bản tăng tốc của BWA-MEM. Công cụ giữ nguyên thuật toán lẫn giao diện dòng lệnh của bwa-mem2, đồng thời sửa một số lỗi và tối ưu hạ tầng. Bởi vậy, câu hỏi đặt ra không phải "nó có phải BWA-MEM không", mà là "nó giống đến mức nào và nhanh hơn bao nhiêu".

### 1.1 Ba chế độ, ba mức tương thích

bwa-mem3 có ba chế độ chạy, khác nhau ở việc bản ghi gióng hàng có trùng khớp với bản gốc (upstream) hay không:

| Chế độ | Bản ghi gióng hàng | Thẻ (tag) và phần đầu tệp (header) | Dùng khi |
|---|---|---|---|
| `plain` (mặc định) | Trùng bwa-mem2 v2.2.1 trên các tập kiểm chứng | Thêm `MQ:i`, `HN:i`; phần đầu tệp khác | Chuyển đổi, kiểm chứng |
| `--compat=bwa-mem2` hoặc `--compat=bwa-mem` | Trùng từng byte với một bản gốc cụ thể | Dòng `@PG` vẫn ghi bwa-mem3 | So sánh sạch với bộ tham chiếu |
| `--fast` | Không tương thích bản ghi | Thẻ và phần đầu tệp của bwa-mem3 | Quy trình mới, chỉ dùng đoạn đọc độ tin cậy cao |

Ở chế độ mặc định, dự án báo cáo toàn bộ luồng bản ghi gióng hàng (sau khi bỏ thẻ `MQ:i` và `HN:i`) trùng từng byte với bwa-mem2 v2.2.1 trên `wgs-5M`, `wes-5M` và `hic-1M`: tổng cộng 22,5 triệu bản ghi, gồm 436 nghìn bản ghi bổ sung (supplementary), đo trên x86 AVX2 và kiểm tra chéo cho thấy bản ARM NEON trùng từng byte với bản x86. Phần đầu tệp không nằm trong cam kết này, và phạm vi mới dừng ở các tập đã đo chứ chưa bao phủ toàn bộ hệ gen trên mọi mẫu.

`--compat` đi xa hơn: tái tạo bản ghi trùng từng byte với một bản gốc — bwa-mem2 v2.2.1 hoặc bwa 0.7.19 — ngoại trừ dòng `@PG`. Hai đích này không thay thế cho nhau, vì bwa và bwa-mem2 vốn khác nhau ở hai bản ghi đã biết. Muốn so sánh không lệch dòng nào thì phải chọn đúng đích, đồng thời khớp số luồng `-t` hoặc ghim cùng giá trị `-K`, do ranh giới lô dữ liệu ảnh hưởng đến `mem_pestat` và cách ghép cặp.

`--fast` thì ngược lại: chủ động đổi kết quả gióng hàng để lấy tốc độ. Trên dữ liệu giải trình tự toàn bộ hệ gen (WGS), khoảng 3% vị trí bị đặt lại; trên bộ gen đích (panel) khuếch đại độ sâu cao, tỷ lệ này lên tới khoảng 6%. Khoảng 85% đoạn đọc bị đổi vốn có MAPQ bằng 0, còn nhóm lõi MAPQ 60 gần như đứng yên (0,011% trên WGS, tối đa 0,45% trên panel). Đó là lý do độ chính xác trên bộ dữ liệu chuẩn mô phỏng gần như không đổi dù bản ghi có thay đổi.

> **Cách diễn đạt chuẩn xác:** từ "trùng khớp" chỉ có nghĩa khi nêu rõ chế độ và bản gốc. Mặc định là trùng bwa-mem2; muốn trùng bwa-mem phải truyền `--compat=bwa-mem`; còn `--fast` thì không trùng bản nào.

Kiểm chứng nhanh bằng một lệnh so sánh:

```bash
bwa-mem2 mem -t 16 -K 160000000 ref.fa R1.fq.gz R2.fq.gz > mem2.sam
bwa-mem3 mem --compat=bwa-mem2 -t 16 -K 160000000 ref.fa R1.fq.gz R2.fq.gz > mem3.sam
diff <(grep -v '^@PG' mem2.sam) <(grep -v '^@PG' mem3.sam)
```

### 1.2 Nhanh đến mức nào

Bộ đo chuẩn của dự án chạy 4,99 triệu cặp đoạn đọc WGS trên hg38 với 16 luồng, trên một máy cố định cho từng kiến trúc, chạy xen kẽ và lấy trung vị của 5 lần. Trên máy chủ m8a (AMD EPYC Turin, AVX-512):

| Công cụ gióng hàng | Thời gian (giây) | So với bwa-mem3 |
|---|---:|---:|
| bwa 0.7.19 | 198,33 | 12,85× |
| bwa-mem2 v2.2.1 | 88,30 | 5,72× |
| **bwa-mem3 v0.18.0** | **15,44** | 1,00× |
| **bwa-mem3 `--fast`** | **8,95** | 1,73× nhanh hơn bản thường |

![Tốc độ gióng hàng trên 4,99 triệu cặp đoạn đọc WGS](./imgs/bwa-mem3-speed.png)

*Hình 1 — 4,99 triệu cặp đoạn đọc WGS, 16 luồng, hg38. Cột thấp hơn là nhanh hơn.*

Mức 5,7 lần là kịch bản tốt nhất trong bảng. Trên các dòng máy khác, tỷ lệ thấp hơn: 3,67× trên c6a (AVX2), 4,96× trên c7a (AVX-512), 4,55× trên m7i; riêng c8g (Graviton4, NEON) mất 34,36 giây. Vì vậy nên hiểu tốc độ cải thiện ở khoảng 3,7–5,7 lần, không phải một con số cố định.

Ngoại suy cho một hệ gen độ phủ 30×: 8,95 giây cho 1,5 Gbp tương đương khoảng 9 phút cho 90 Gbp nếu thời gian tăng tuyến tính và chỉ tính riêng khâu gióng hàng; chế độ mặc định tương ứng khoảng 15,4 phút. Đây là phép ước tính, không phải số đo trực tiếp; tốc độ đọc ghi đĩa, thời gian nạp chỉ mục và số luồng thực tế sẽ làm kết quả xê dịch.

Bộ nhớ và dung lượng đĩa cũng cần tính vào. Chỉ mục hg38 chiếm khoảng 11 GB; từ v0.13.0, bảng đo dùng thêm một chỉ mục dày hơn (bước nhảy 2 thay vì 8), tốn thêm khoảng 12 GB nhưng không làm đổi bản ghi. Chạy WGS 5 triệu cặp đoạn đọc tiêu thụ 18,8–19,0 GB bộ nhớ thường trú (RSS), thấp hơn mức 21,2 GB của bwa-mem2.

:::note
**Hai lưu ý về phương pháp đo:** từ v0.16.0, bwa-mem3 ghi thẳng ra BAM (`--bam=0`), trong khi bwa, bwa-mem2 và minibwa xuất SAM rồi chuyển qua `samtools view -u`; do đó chênh lệch tổng thời gian bao gồm cả chi phí định dạng và đọc ghi, không chỉ riêng thuật toán. Ngoài ra, số liệu phụ thuộc chặt vào phiên bản: bài báo minibwa năm 2026 đo bwa-mem3 v0.2.1 vốn chậm hơn v0.18.0 khoảng 3,5 lần trên cùng máy chủ, nên thứ hạng trong các phép đo cũ không còn phản ánh hiện tại.
:::

### 1.3 `--fast`: đánh đổi ở đâu

`--fast` bật một gói tối ưu gồm: giảm độ sâu cứu cặp (`-m 10`), tắt vòng gieo hạt thứ ba (`-y 0`), bỏ mở rộng hạt ngắn (`--min-ext-len 30`), thêm `--smem-dedup`, giới hạn `--max-extend-chains 20`, bật `--adaptive-band` và `--extend-mate-concordant`. Mỗi chỉnh sửa đều nhắm vào phần việc ít giá trị nhất tại vùng lặp hoặc vùng độ tin cậy thấp.

Trên dữ liệu mô phỏng đã biết đáp án chuẩn, độ chính xác gần như không thay đổi:

| Chỉ số (WGS mô phỏng) | Mặc định | `--fast` |
|---|---:|---:|
| Đặt đúng vị trí | 95,17% | 95,15% |
| MAPQ ≥ 20 | 92,19% | 92,29% |
| Đặt sai ở MAPQ ≥ 20 | 0,019% | 0,026% |

Trên dữ liệu methyl hóa mô phỏng, tỷ lệ đặt đúng là 94,74% so với 94,72%. Chênh lệch nằm ở hàng thập phân, nhỏ nhưng không bằng không.

Thứ `--fast` thực sự đánh đổi là bản ghi, không phải độ chính xác trung bình. Nó sắp lại các đoạn đọc gần như ngang điểm giữa nhiều vùng lặp, nơi việc chọn bản sao nào vốn gần như ngẫu nhiên. Do đó chế độ này hợp với quy trình chỉ lọc đoạn đọc MAPQ cao — chẳng hạn gọi biến thể điểm/chèn-xóa dòng mầm — nhưng không hợp với phân tích cộng dồn theo vùng lặp.

### 1.4 "Gần Parabricks" nghĩa là gì

Nếu chỉ xét riêng bước gióng hàng, một máy chủ 16 vCPU chạy `--fast` cho thời gian cùng bậc với quy trình chạy GPU:

| Tiêu chí | bwa-mem3 `--fast` | Parabricks FQ2BAM 30× |
|---|---|---|
| Thời gian | ~9 phút (ngoại suy) | 5,65–6,97 phút trên 2–4× RTX PRO 6000 |
| Phạm vi | Chỉ `mem`, tệp BAM chưa sắp xếp | Gióng hàng + sắp xếp + đánh dấu trùng lặp + hiệu chỉnh chất lượng nền (BQSR) |
| Phần cứng | 16 vCPU | 2–4 GPU trung tâm dữ liệu |

Đây là cùng bậc thời gian, không phải "nhanh hơn GPU". FQ2BAM gộp nhiều công đoạn mà bwa-mem3 không đảm nhiệm; nếu cộng thêm sắp xếp và đánh dấu trùng lặp trên CPU, khoảng cách sẽ nới rộng. Giá trị thực tế của bwa-mem3 không nằm ở việc vượt mặt GPU, mà ở chỗ kéo bước gióng hàng xuống còn vài phút ngay trên hạ tầng CPU sẵn có, không cần GPU và không phải đập đi xây lại quy trình.

Trả lời ngắn cho câu hỏi đầu bài: nếu chỉ cần gióng hàng và đã có sẵn CPU, bwa-mem3 khiến việc đầu tư Parabricks khó biện minh hơn; còn nếu cần trọn gói từ FASTQ tới BAM trên GPU, Parabricks vẫn gánh phần việc mà bwa-mem3 không làm.

### 1.5 Khi nào không nên dùng `--fast`

- **Biến thể số bản sao (CNV), biến thể cấu trúc (SV), yếu tố di động, methyl hóa vùng lặp:** kết quả phụ thuộc vào việc bản sao lặp nào được báo cáo, mà `--fast` có thể đổi lựa chọn này.
- **Hiệu chuẩn MAPQ trong vùng lặp:** `--fast` làm đổi MAPQ và `XS`, nên mọi ngưỡng lọc MAPQ phải kiểm tra lại.
- **Quy trình đang khóa bộ bản ghi chuẩn:** dùng `plain` hoặc `--compat`, không dùng `--fast`.
- **Dữ liệu sạch không làm mất vùng lặp:** chất lượng nền cao giúp nhóm đoạn đọc tự tin lớn hơn, nhưng không rút ngắn được các đoạn lặp trên hệ gen.

Hướng đi thực dụng: chạy `plain` trước, đối chiếu với bwa-mem2 qua `--compat`, rồi mới bật `--fast` và kiểm chứng trên bộ dữ liệu chuẩn riêng.

## 2. Phân tích methyl hóa trong cùng một tệp thực thi

### 2.1 `--meth` thay thế những gì

Quy trình bwameth.py truyền thống trải qua nhiều chặng: tạo hệ gen tham chiếu đã chuyển C→T, chuyển đổi đoạn đọc, chạy bwa hoặc bwa-mem2, rồi hậu xử lý để khôi phục ký tự gốc và gắn thẻ. bwa-mem3 gom toàn bộ vào hai câu lệnh:

```bash
bwa-mem3 index --meth ref.fa
bwa-mem3 mem --meth -t 16 ref.fa R1.fq.gz R2.fq.gz | samtools sort -o out.bam -
```

Đầu ra giữ phần đầu tệp theo hệ gen tham chiếu gốc và đính bộ thẻ Bismark `XR`/`XG`/`XM`, nên các công cụ gọi methyl hóa đọc thẳng được. Ở chế độ chấm điểm `genomic` hoặc `neutral`, cùng một tệp BAM còn dùng tiếp được cho gọi biến thể vì các vị trí chuyển đổi hóa học không bị tính nhầm là sai khác trình tự.

### 2.2 Cơ chế hoạt động: gieo hạt 3 ký tự, chấm điểm 4 ký tự

`index --meth` sinh ra hai chỉ mục: chỉ mục 4 ký tự thông thường trên hệ gen gốc để mở rộng và chấm điểm, cùng một chỉ mục gieo hạt trên hệ gen đã chuyển đổi (nhân đôi các đoạn `f`/`r`) chỉ dùng để tìm hạt. Khi gióng hàng, đoạn đọc được chiếu sang không gian 3 ký tự (R1 C→T, R2 G→A) để dò hạt, sau đó quay về hệ gen gốc 4 ký tự để mở rộng và chấm điểm. Điểm này khác bwameth.py, vốn chấm điểm hoàn toàn trong không gian 3 ký tự.

Nhờ không xuất tệp `.0123`, cách làm này tiết kiệm khoảng 19 GB ổ đĩa trên hg38. Tùy chọn `--meth-only` cho phép chỉ giữ chỉ mục gieo hạt tối thiểu nếu bài toán chỉ cần methyl hóa.

![Luồng --meth: hai chỉ mục, gieo hạt 3 ký tự, chấm điểm 4 ký tự](./imgs/bwa-mem3-meth-flow.png)

*Hình 2 — `--meth` tách bước tìm hạt khỏi bước chấm điểm: dò hạt trong không gian 3 ký tự, chấm điểm trên hệ gen gốc 4 ký tự.*

### 2.3 Ba hóa học, một nhóm cờ

| Hóa học | Cờ | Chế độ chấm điểm mặc định | Ghi chú |
|---|---|---|---|
| Bisulfite / EM-seq | `--meth` | `genomic` | Nhận biết biến thể; chuyển đổi hóa học không bị tính là sai khác |
| TAPS | `--meth=taps` | `neutral` | Chấp nhận chuyển đổi nhưng không cộng điểm thưởng |
| Illumina 5-base | `--meth=5base` | `neutral` | Bản ghi trùng khớp với TAPS |

Cả ba đều chỉ hỗ trợ thư viện định hướng (R1 C→T, R2 G→A). Thư viện PBAT và các loại không định hướng chưa được hỗ trợ; tên bộ kit hay nhãn đơn bào không đủ để khẳng định chiều thư viện. Mã định danh phân tử duy nhất (UMI) nằm trong chuỗi đọc cần được cắt trước, nếu không các vị trí UMI dễ bị cắt mềm hoặc gọi sai trạng thái methyl hóa.

### 2.4 Độ chính xác và tốc độ

Về định vị đoạn đọc, chế độ `--meth-scoring collapsed` được thiết kế để bám sát bwameth.py nhưng không trùng từng byte: khoảng 1% bản ghi khác `POS`/`CIGAR`/`MAPQ`, trong đó tỷ lệ đổi `POS` thực sự chỉ vài phần mười phần trăm. Chế độ mặc định `genomic` không bám theo bwameth; nó giữ các thay đổi C/T và G/A ngược chiều chuyển đổi như sai khác thật, nhờ vậy MAPQ được hiệu chuẩn tốt hơn: trên EM-seq mô phỏng, số đoạn đọc đạt MAPQ ≥ 20 tăng thêm 1,3 điểm phần trăm và lỗi đặt sai ở MAPQ 60 giảm khoảng 20 lần.

Tốc độ đo trên bộ Twist EM-seq gồm 5,18 triệu cặp đoạn đọc, 16 luồng, máy chủ m7i:

| Công cụ | Thời gian (giây) | So với bwameth |
|---|---:|---:|
| bwameth | 227,72 | 1,00× |
| **bwa-mem3** | **37,39** | 6,09× |
| **bwa-mem3 `--fast`** | **22,51** | 10,12× |

Bộ nhớ đỉnh đạt 34,7 GB so với 43,8 GB của bwameth. Trên dữ liệu mô phỏng, bwa-mem3 đặt đúng 94,74% so với 94,66% của bwameth; tỷ lệ đặt sai ở MAPQ ≥ 20 là 0,009% so với 0,023%.

Một chi tiết cần lưu ý khi đọc BAM: với `--meth`, thẻ `NM` không cộng các vị trí chuyển đổi hóa học vào số sai khác. Công cụ nào tự tính lại `NM` từ hệ gen tham chiếu sẽ cho con số khác; đây là thiết kế có chủ đích của mô hình chấm điểm chứ không phải lỗi. Dùng `--md full` nếu vẫn muốn liệt kê đầy đủ các vị trí khác hệ gen gốc, bao gồm cả chuyển đổi hóa học.

![Tốc độ gióng hàng methyl hóa](./imgs/bwa-mem3-meth-speed.png)

*Hình 3 — Twist EM-seq, 5,18 triệu cặp đoạn đọc, 16 luồng, m7i. Cột thấp hơn là nhanh hơn.*

### 2.5 Công cụ hạ nguồn và giới hạn

Đầu ra của `--meth` đã chạy thông với MethylDackel, `bismark_methylation_extractor`, methylKit, methtuple, DMRfinder và epialleleR. Quy trình nf-core/methylseq cũng đã hỗ trợ `--aligner bwamem3`: bisulfite/EM-seq chuyển tiếp sang MethylDackel, TAPS đi qua rastair, còn 5-base đi theo nhánh Bismark.

Các giới hạn thực tế:

- **Bộ nhớ RAM:** chỉ mục methyl hóa lớn hơn chỉ mục thường; bài đo dùng máy chủ 64 GB cho hg38, nên cấu hình 32 GB có thể không đủ.
- **Định hướng thư viện:** chỉ hỗ trợ thư viện định hướng; PBAT và thư viện không định hướng cần công cụ khác.
- **Tương thích bwameth:** nếu quy trình đang khóa cứng một phiên bản bwameth, bắt buộc phải kiểm định lại vì `collapsed` không trùng từng byte.
- **`--chimera-qc`:** chỉ là bước kiểm tra phỏng đoán sau gióng hàng, không tự nhận diện chiều thư viện và không bổ sung hỗ trợ PBAT.

## 3. Dữ liệu thực tế: đã có ai dùng bwa-mem3?

### 3.1 Một bản tiền ấn phẩm độc lập

Rückert và cộng sự (bioRxiv 2026, `10.64898/2026.09.17.752421`) dùng bwa-mem3 v0.6.0 kèm cờ `-Y` để gióng hàng dữ liệu giải trình tự vùng mã hóa (WES) của 81 người hiến dương tính HCMV. Nghiên cứu so sánh tế bào NK nhớ NKG2C+ (N=81) với tế bào NK thông thường (N=15), lấy bạch cầu đơn nhân làm đối chứng để loại biến thể dòng mầm. Đoạn đọc được gióng hàng vào GRCh38 no-alt trong quy trình Nextflow `imprint`, sau đó gọi biến thể soma bằng Mutect2, Strelka2 và DeepSomatic.

Đây là trường hợp đầu tiên được ghi nhận về một phân tích sinh học thực thụ dùng bwa-mem3 thay vì chỉ đo tốc độ. Hai điểm cần giữ dè dặt: bài vẫn là tiền ấn phẩm chưa qua bình duyệt, và bản v0.6.0 cũ hơn khá xa so với v0.18.0. Nghiên cứu cũng không so sánh các công cụ gióng hàng; bwa-mem3 chỉ đóng vai trò công cụ xử lý.

### 3.2 Báo cáo từ chính nhóm phát triển

Tại một hội nghị năm 2026, nhóm Fulcrum công bố kết quả trên dữ liệu thật gồm Twist EM-seq (15,6 triệu cặp) và Broad TAPS WGS của mẫu HG001/HG002 (50 triệu cặp mỗi mẫu), chạy bằng bwa-mem3 v0.15.0 cùng fgumi 0.8.0. Kết quả báo cáo cho thấy tốc độ nhanh hơn bwameth 4,2 lần và nhanh hơn bwa 6,4 lần; dữ liệu TAPS giảm 34 lần số ca đặt sai nhưng vẫn bị gắn độ tin cậy cao; 97,6% vị trí CpG rõ ràng trùng khớp với giải trình tự bisulfite toàn hệ gen (WGBS).

Dù là dữ liệu thật, kết quả này do chính nhóm tác giả chạy và công bố chứ không phải kiểm chứng độc lập, nên cần xem là bằng chứng kỹ thuật thay vì bằng chứng lâm sàng.

### 3.3 Phép đo so sánh, không phải người dùng thực tế

Bài báo minibwa của Li và Homer (Bioinformatics 2026, `10.1093/bioinformatics/btag856`) đưa bwa-mem3 v0.2.1 vào làm đối tượng so sánh trên dữ liệu WGS, Hi-C, SBX và BS-seq thật. Đây là phép đo có kiểm soát chứ không phải bằng chứng vận hành sản xuất. Vì bài đo bản v0.2.1 trong khi v0.18.0 nhanh hơn khoảng 3,5 lần trên cùng máy chủ, thứ hạng giữa các công cụ trong bài không còn phản ánh hiện trạng.

### 3.4 Các quy trình đã tích hợp

nf-core/methylseq hỗ trợ `--aligner bwamem3`. TheBoutrosLab/pipeline-align-DNA hỗ trợ BWA-MEM3 và đã kiểm định trên bộ SMC-HET. rust-hic, genome-flow, viRusneRd5/CMVResistanceFinder và osmotool cũng đã dùng hoặc tích hợp bwa-mem3. Đây là tín hiệu tích cực về mức độ đón nhận, chưa phải kiểm định độc lập, và phiên bản đóng gói ở từng quy trình cũng không đồng nhất.

### 3.5 Tiểu kết phần này

Tính đến tháng 12/2026, chưa ghi nhận được bài báo bình duyệt nào chọn bwa-mem3 làm công cụ gióng hàng chính cho một phân tích sinh học cốt lõi. Bằng chứng hiện tại mới gồm một bản tiền ấn phẩm độc lập, một tóm tắt hội nghị của nhóm phát triển và một vài quy trình tích hợp. Nếu đưa vào vận hành thực tế, cần kiểm chứng trên dữ liệu riêng.

Về trích dẫn: bwa-mem3 chưa có bài báo riêng. Trang hướng dẫn trích dẫn của dự án yêu cầu trích bài bwa-mem2 (Vasimuddin và cộng sự, IPDPS 2019) và bài BWA-MEM gốc (Li, 2013) cho phần thuật toán.

## Kết luận

bwa-mem3 không phải thuật toán mới mà là bản rẽ nhánh tối ưu của bwa-mem2 với ba ưu điểm rõ ràng: giữ nguyên bản ghi gióng hàng ở chế độ mặc định, chạy nhanh hơn 3,7–5,7 lần tùy cấu hình máy (9,9 lần khi bật `--fast` trên máy đo chuẩn), và gộp luôn phân tích methyl hóa vào cùng một tệp thực thi.

Ba giới hạn đi kèm cũng rõ ràng không kém: chưa có bài báo bình duyệt nào được ghi nhận dùng nó làm công cụ gióng hàng chính; `--fast` đánh đổi bản ghi nên phải kiểm chứng lại nếu bài toán phụ thuộc vùng lặp; còn `--meth` đòi hỏi RAM lớn và chỉ nhận thư viện định hướng.

Lộ trình hợp lý là chạy `plain` trước, so chiếu với bwa-mem2 bằng `--compat`, sau đó mới bật `--fast`. Với methyl hóa, nên giữ chế độ `genomic` mặc định và chỉ chuyển sang `collapsed` khi cần bám sát vị trí đặt đoạn đọc của bwameth.

## Tài liệu tham khảo

- Fulcrum Genomics (2026). *bwa-mem3* (v0.18.0): accelerated short-read alignment derived from bwa-mem2. GitHub. [github.com/fg-labs/bwa-mem3](https://github.com/fg-labs/bwa-mem3)
- bwa-mem3 documentation (2026). Alignment modes, equivalence with bwa-mem2, methylation overview, and the methylation quick start. [bwa-mem3.readthedocs.io](https://bwa-mem3.readthedocs.io/)
- Fulcrum Genomics (2026). *bwa-mem3-bench*: benchmark suite for bwa-mem3 v0.18.0. GitHub. [github.com/fg-labs/bwa-mem3-bench](https://github.com/fg-labs/bwa-mem3-bench)
- Vasimuddin, M., Misra, S., Li, H. & Aluru, S. (2019). Efficient architecture-aware acceleration of BWA-MEM for multicore systems. In *2019 IEEE International Parallel and Distributed Processing Symposium (IPDPS)*, pp. 314–324. [doi:10.1109/IPDPS.2019.00041](https://doi.org/10.1109/IPDPS.2019.00041)
- Li, H. (2013). Aligning sequence reads, clone sequences and assembly contigs with BWA-MEM. *arXiv*, 1303.3997. [arxiv.org/abs/1303.3997](https://arxiv.org/abs/1303.3997)
- Rückert, T., Günther, M., Knight, O. et al. (2026). Somatic genetic variation shapes clonal selection of memory NK cells. *bioRxiv* (preprint). [doi:10.64898/2026.09.17.752421](https://doi.org/10.64898/2026.09.17.752421)
- Li, H. & Homer, N. (2026). Fast genomic read alignment with minibwa. *Bioinformatics*, btag856. [doi:10.1093/bioinformatics/btag856](https://doi.org/10.1093/bioinformatics/btag856)
- Homer, N. (2026). fgumi and bwa-mem3: open-source tools for UMI-aware methylation sequencing. *Conference abstract*, Zenodo. [doi:10.5281/zenodo.23735739](https://doi.org/10.5281/zenodo.23735739)
- nf-core. *methylseq*: methylation (bisulfite-sequencing) analysis pipeline. GitHub. [github.com/nf-core/methylseq](https://github.com/nf-core/methylseq)
- NVIDIA. *NVIDIA Parabricks* documentation. [docs.nvidia.com/clara/parabricks](https://docs.nvidia.com/clara/parabricks/latest/index.html)

- Ảnh bìa: [DNA nanoball sequencing flow cell](https://commons.wikimedia.org/wiki/File:DNA_Nanoball_sequencing_flow_cell.jpg) — Suspencewl, Wikimedia Commons, CC0
