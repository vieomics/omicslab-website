---
slug: nanopore-gpu-dorado-basecalling
title: "Oxford Nanopore trên Omicslab: GPU và một lượt basecalling bằng Dorado"
description: "Omicslab hiện chạy được instance GPU trên GreenNode. Basecalling dữ liệu thô của ONT là bước instance CPU không so được — bộ dữ liệu 16S 36 GB tốn khoảng 15.000–20.000 VND trên 2080 Ti hoặc A40."
series: Oxford Nanopore trên Omicslab
seriesOrder: 1
authors: [vieomics]
tags: [sequencing, HPC, platform, article, custom-solutions]
image: ./imgs/nanopore-gpu-dorado-basecalling-cover.jpg
---


:::info
Omicslab hiện hỗ trợ instance GPU trên GreenNode, chọn được ngay trong màn hình khởi chạy vốn dùng cho job CPU và giá thay đổi theo region và loại máy. Basecalling tín hiệu thô của ONT là bước mà instance CPU không so được: bộ dữ liệu 16S 36 GB tốn khoảng 15.000 VND trên 2080 Ti, hoặc 20.000 VND trên A40 nhanh hơn, và kết quả là báo cáo của ONT.
:::

## 1. GPU trên nền tảng Omicslab

GPU là một họ instance trong màn hình khởi chạy bạn vẫn dùng. Chọn họ instance, rồi mô hình GPU, rồi loại máy chính xác; ước tính chi phí đi theo loại máy và region, nên cùng một job có thể chạy ở nơi còn card và với mức giá thấy trước khi khởi chạy.

| GPU | VRAM mỗi GPU | Zone | Phù hợp với |
|---|---|---|---|
| RTX 2080 Ti | 11 GB | HCM-1A | Tác vụ mức đầu vào và hệ cũ |
| A40 | 48 GB | HCM-1A | Inference và tác vụ GPU tổng quát |
| RTX 4090 | 24 GB | HCM-1A, HCM-1B | AI/ML với chi phí hợp lý |
| L40S | 48 GB | HCM-1B | Inference và fine-tuning LLM |
| DGX H100 | 80 GB | HCM-1B | Huấn luyện quy mô lớn và HPC |
| DGX H200 | 141 GB | HCM-1B | Các mô hình lớn nhất |
| RTX 5090 | 32 GB | HCM-1B | Tác vụ 32 GB thế hệ mới |

*Bảng 1 — Các mô hình GPU đang được cung cấp tại thời điểm viết bài.*

![Màn hình khởi chạy với họ instance GPU: bảng chọn mô hình GPU, bảng instance, giới hạn thời gian và đĩa gốc](./imgs/omicslab-gpu-launch.png)

*Hình 1 — Instance GPU trong màn hình khởi chạy: bảng instance hiện vCPU, RAM, bộ nhớ GPU và băng thông LAN, còn ước tính ứng với giới hạn thời gian bạn đặt.*

## 2. Chạy basecalling cho ONT trên nền tảng

Basecalling không cần viết code. Đăng ký workflow có sẵn `epi2me-labs/wf-basecalling` từ kho Git, trỏ `input` tới thư mục pod5 trong bucket của workspace, `outdir` về lại bucket, đặt `output_fmt` là `fastq` và `basecaller_cfg` là mô hình HAC cho R10.4.1.

2080 Ti là lựa chọn rẻ nhất: khoảng **15.000 VND** cho bộ dữ liệu 36 GB. A40 nhanh hơn với khoảng **20.000 VND**. Với một lượt 16S sáu mẫu, cả hai đều rẻ — nên chọn theo thời gian chờ, không phải theo giá.

Với người không chuyên, phần khó lại là khâu cài đặt: cài driver NVIDIA và CUDA, rồi làm cho workflow chạy đúng với mô hình phù hợp. Trên Omicslab việc đó thành kéo–thả — chọn instance, điền biểu mẫu, khởi chạy. Không phải cài driver và không phải viết code, vì ảnh GPU đã có sẵn driver và CUDA. Nhóm cần tự động hoá những lượt chạy đó ở quy mô công nghiệp có thể dùng SDK và giữ nguyên workflow.

![Tham số của wf-basecalling trong biểu mẫu chạy phân tích: input trỏ tới thư mục pod5 trong bucket, outdir trong bucket, output_fmt là fastq và basecaller_cfg là mô hình HAC R10.4.1](./imgs/omicslab-run-parameters.png)

*Hình 2 — Các tham số của lượt chạy. Dữ liệu vào từ bucket của workspace và ghi kết quả về đó; chỉ các tham số công cụ được nhập tay.*

![Báo cáo wf-basecalling cho bộ dữ liệu 16S 36 GB: chất lượng read đạt đỉnh quanh Q15–Q16](./imgs/wf-basecalling-report-zymo16s.png)

*Hình 3 — Báo cáo của ONT từ lượt chạy: chất lượng read quanh Q15–Q16, đúng khoảng dự kiến với basecalling HAC trên R10.4.1.*

Lượt chạy trả về read dạng FASTQ và BAM, kèm tệp `wf-basecalling-report.html` như hình trên.

## Thực hành

Khởi chạy một job basecalling GPU trên một tập nhỏ trước khi chạy trọn bộ: vài trăm MB POD5 đủ để kiểm tra cấu hình, và chi phí chỉ là một phần nhỏ của 15.000–20.000 VND mà trọn bộ 16S 36 GB đã tốn.

**Đầu vào**

- Dữ liệu: một tập con POD5 (hoặc FAST5) nhỏ được đưa vào bucket của workspace — một thư mục run hoặc một phần của run lớn hơn
- Workflow: `epi2me-labs/wf-basecalling`, đăng ký từ kho Git nếu chưa có trong danh sách
- Tham số: `input` = thư mục pod5; `outdir` = thư mục trong bucket; `output_fmt` = `fastq`; `basecaller_cfg` = mô hình HAC cho R10.4.1
- Compute: họ GPU — RTX 2080 Ti (11 GB, rẻ nhất) hoặc A40 (nhanh hơn); ước tính đi theo loại instance, region và giới hạn thời gian bạn đặt

Các bước (hình trong Hình 1 và Hình 2):

1. Kéo tập con POD5 vào bucket của workspace.
2. Đăng ký `epi2me-labs/wf-basecalling` từ kho Git của nó.
3. Điền bốn tham số trên — phần còn lại giữ mặc định.
4. Trong màn hình khởi chạy, chọn họ GPU, rồi loại instance; đặt giới hạn thời gian.
5. Xem ước tính chi phí và bấm Run.

Đầu ra dự kiến:

```text
<outdir>/
├── basecalls/                  read dạng FASTQ (và BAM)
└── wf-basecalling-report.html  báo cáo ONT: chất lượng, số read, tỉ lệ pass
```

Những điểm cần nhìn:

- Phân phối chất lượng read quanh **Q15–Q16**, đúng khoảng dự kiến cho basecalling HAC trên R10.4.1 (Hình 3).
- Số read và phân phối độ dài nhất quán với tập con bạn đã cung cấp.
- Chi phí thực tế so với ước tính trước khi chạy; với tập nhỏ, job nên kết thúc trước giới hạn thời gian với khoảng cách lớn.
- Chất lượng read thấp hơn Q15 nhiều thường do thư viện hoặc mẫu, không phải basecaller — xem các panel khác của báo cáo trước khi đổi cấu hình để chạy lại.

Tham chiếu đầy đủ về tham số nằm ở kho của workflow ([github.com/epi2me-labs/wf-basecalling](https://github.com/epi2me-labs/wf-basecalling)) và tài liệu nền tảng đã dẫn ở trên ([Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview)).

## 3. Làm nghiên cứu với ONT — ổn định và rẻ

Basecalling là bước duy nhất thật sự cần GPU, và bạn không cần mua một card nữa. Card cũ đi, driver hỏng, GPU đời cũ có thể chết giữa lượt chạy; thuê instance cho một job thì rẻ hơn và tái lập được, và cùng workflow đó vẫn chạy được sang năm.

Nếu bạn đã có dữ liệu ONT, hoặc sắp mua máy: mua máy giải trình tự, tạo pod5, rồi chạy basecalling và phân tích tiếp theo trên Omicslab. Một lượt 16S 36 GB dưới 20.000 VND — nhỏ so với chi phí chuẩn bị thư viện, và không đáng để dựng một máy trạm GPU.

Chạy dữ liệu của mình trên thiết bị của mình cũng giữ bạn trong phạm vi giấy phép nghiên cứu của ONT; cung cấp phần mềm cho người khác như dịch vụ thu phí là một thoả thuận riêng.

**Cần workflow riêng?** Omicslab xây dựng và tuỳ chỉnh pipeline ONT với chi phí hợp lý. [Liên hệ](/contact) để được tư vấn.

## Tài liệu tham khảo

1. Dorado — [kho mã và giấy phép](https://github.com/nanoporetech/dorado), [tài liệu](https://software-docs.nanoporetech.com/dorado/latest/).
2. `wf-basecalling` — [github.com/epi2me-labs/wf-basecalling](https://github.com/epi2me-labs/wf-basecalling).
3. Tài liệu nền tảng — [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview), [Quickstart](https://docs.omicslab.io/en/quickstart).
